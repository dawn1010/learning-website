---
title: "探探店 - 短信登录功能"
date: 2026-07-19
tags: ["探探店项目"]
summary: "1. 修改.yaml文件中mysql与redis信息配置 1. /images/feishu/KTdobW5CtouybaxWplDcq5bR.png 1. /images/feishu/LwSJbVqs4oKE4Vx4oIvc3Cgj.p"
draft: false
---

# 项目导入

1. 修改.yaml文件中mysql与redis信息配置
1. 
![](/images/feishu/KTdobW5CtouybaxWplDcq5bR.png)

1. 
![](/images/feishu/LwSJbVqs4oKE4Vx4oIvc3Cgj.png)

# 基于Session实现登录

![](/images/feishu/UjSkb1nGUoCmhwxozfbcX0Vd.png)



## 短信验证码发送

**发送验证码：**

用户在提交手机号后，会校验手机号是否合法，如果不合法，则要求用户重新输入手机号

如果手机号合法，后台此时生成对应的验证码，同时将验证码进行保存，然后再通过短信的方式将验证码发送给用户



- 未实现方法可以在方法名上alt+enter，快捷在接口中创建，并在接口名上alt+enter，可以快速实现。
utils包下定义了各种格式的正则表达式

```pascal

@Slf4j
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements IUserService {

    @Override
    public Result sendCode(String phone, HttpSession session) {
        //1.校验手机号
        if(RegexUtils.*isPhoneInvalid*(phone)){
            //2.不符合返回错误信息
            return Result.*fail*("手机号格式错误");
        }
        //3.符合，生成验证码
        String code = RandomUtil.*randomNumbers*(6);

        //4.保存验证码到session
        session.setAttribute("code",code);
        //5.发送验证码.假装实现了
        *log*.debug("验证码发送成功，验证码： {}",code);

        return Result.*ok*();
    }
}
```

## 登陆注册

**短信验证码登录、注册：**

用户将验证码和手机号进行输入，后台从session中拿到当前验证码，然后和用户输入的验证码进行校验，如果不一致，则无法通过校验，如果一致，则后台根据手机号查询用户，如果用户不存在，则为用户创建账号信息，保存到数据库，无论是否存在，都会将用户信息保存到session中，方便后续获得当前登录信息

```pascal

@Override
public Result login(LoginFormDTO loginForm, HttpSession session) {
    //1.校验手机号
    String phone = loginForm.getPhone();
    if(RegexUtils.*isPhoneInvalid*(phone)){
        return Result.*fail*("手机号格式错误");
    }
    //2.校验验证码
    Object cacheCode = session.getAttribute("code");
    String code = loginForm.getCode();
    if(cacheCode == null || !cacheCode.toString().equals(code)){
        //3.不一致报错
        return Result.*fail*("验证码错误");
    }

    //4.一致，根据手机号查询用户 select * from tb_user where phone = ?
    User user = query().eq("phone",phone).one();

    //5. 判断用户是否存在
    if(user == null){
        //6.不存在，创建新用户并保存,确保登陆成功
        user = creatUserWithPhone(phone);
    }

    //7.转换为 UserDTO 保存到 session
    session.setAttribute("user", BeanUtil.*copyProperties*(user, UserDTO.class));
 

    return Result.ok();
}

private User creatUserWithPhone(String phone){
    //1. 创建用户
    User user = new User();
    user.setPhone(phone);
    user.setNickName(*USER_NICK_NAME_PREFIX *+ RandomUtil.*randomString*(10));


    //2. 保存用户
    save(user);
    return user;
}
```



## 登录拦截

**校验登录状态:**

用户在请求时候，会从cookie中携带者JsessionId到后台，后台通过JsessionId从session中拿到用户信息，如果没有session信息，则进行拦截，如果有session信息，则将用户信息保存到threadLocal中，并且放行

```yaml
public class LoginInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
       //1.获取session
        HttpSession session = request.getSession();
        //2.获取session中的用户
        Object user = session.getAttribute("user");
        //3.判断用户是否存在
        if(user == null){
              //4.不存在，拦截，返回401状态码
              response.setStatus(401);
              return false;
        }
        //5.存在，保存用户信息到Threadlocal
        UserHolder.saveUser((UserDTO)user);
        //6.放行
        return true;
    }
}
```

- `ThreadLocal` 是 Java 提供的线程局部变量，它为每个线程创建一个独立的变量副本，实现线程间的数据隔离。简单来说，每个线程访问 ThreadLocal 时，只能看到自己的数据，互不干扰。


## **隐藏用户敏感信息**

通过浏览器观察到此时用户的全部信息都在,将用户的敏感信息进行隐藏，采用的核心思路是将有用户敏感信息的User对象转化成没有敏感信息的UserDto对象

**在登录方法处修改**



```yaml
//7.保存用户信息到session中
session.setAttribute("user", BeanUtils.copyProperties(user,UserDTO.class));
```



**在拦截器处：**



```yaml
//5.存在，保存用户信息到Threadlocal
UserHolder.saveUser((UserDTO) user);
```



**在UserHolder处：将user对象换成UserDTO**



```yaml
public class UserHolder {
    private static final ThreadLocal<UserDTO> tl = new ThreadLocal<>();

    public static void saveUser(UserDTO user){
        tl.set(user);
    }

    public static UserDTO getUser(){
        return tl.get();
    }

    public static void removeUser(){
        tl.remove();
    }
}
```



# 基于Redis实现集群的session共享问题               

session共享问题：多台Tomcat并不共享session存储空间，当请求切换到不同tomcat服务时导致数据丢失的问题。

session的替代方案应该满足：

## 两种Redis结构对比



1.  String结构（JSON字符串）
以JSON字符串来保存，比较直观：

| KEY<br> | VALUE<br> |
| --- | --- |
| heima:user:1<br> | {"name":"Jack", "age":21}<br> |
| heima:user:2<br> | {"name":"Rose", "age":18}<br> |

1.  Hash结构
将对象中的每个字段独立存储，可以针对单个字段做CRUD，并且内存占用更少：

| KEY<br> | field<br> | value<br> |
| --- | --- | --- |
| heima:user:1<br> | <br> | <br> |
| <br> | name<br> | Jack<br> |
| <br> | age<br> | 12<br> |
| heima:user:2<br> | <br> | <br> |
| <br> | name<br> | Rose<br> |
| <br> | age<br> | 181<br> |

1、key要具有唯一性

2、key要方便携带



![](/images/feishu/TQrDbF77yog3r3xPPwlcGoEA.png)



![](/images/feishu/RlVrbYeINog0QNxNn1Icp4bH.png)



## **基于Redis实现短信登录**



**UserServiceImpl代码**



```yaml
@Override
public Result login(LoginFormDTO loginForm, HttpSession session) {
    // 1.校验手机号
    String phone = loginForm.getPhone();
    if (RegexUtils.isPhoneInvalid(phone)) {
        // 2.如果不符合，返回错误信息
        return Result.fail("手机号格式错误！");
    }
    // 3.从redis获取验证码并校验
    String cacheCode = stringRedisTemplate.opsForValue().get(LOGIN_CODE_KEY + phone);
    String code = loginForm.getCode();
    if (cacheCode == null || !cacheCode.equals(code)) {
        // 不一致，报错
        return Result.fail("验证码错误");
    }

    // 4.一致，根据手机号查询用户 select * from tb_user where phone = ?
    User user = query().eq("phone", phone).one();

    // 5.判断用户是否存在
    if (user == null) {
        // 6.不存在，创建新用户并保存
        user = createUserWithPhone(phone);
    }

    // 7.保存用户信息到 redis中
    // 7.1.随机生成token，作为登录令牌
    String token = UUID.randomUUID().toString(true);
    // 7.2.将User对象转为HashMap存储
    UserDTO userDTO = BeanUtil.copyProperties(user, UserDTO.class);
    Map<String, Object> userMap = BeanUtil.beanToMap(userDTO, new HashMap<>(),
            CopyOptions.create()
                    .setIgnoreNullValue(true)
                    .setFieldValueEditor((fieldName, fieldValue) -> fieldValue.toString()));
    // 7.3.存储
    String tokenKey = LOGIN_USER_KEY + token;
    stringRedisTemplate.opsForHash().putAll(tokenKey, userMap);
    // 7.4.设置token有效期
    stringRedisTemplate.expire(tokenKey, LOGIN_USER_TTL, TimeUnit.MINUTES);

    // 8.返回token
    return Result.ok(token);
}
```



## **解决状态登录刷新问题**



旧方案中，可以使用对应路径的拦截，同时刷新登录token令牌的存活时间，但是当前用户访问了一些不需要拦截的路径，拦截器不会生效，令牌刷新不会执行



**优化方案**

添加一个拦截器，在第一个拦截器中拦截所有的路径，把第二个拦截器做的事情放入到第一个拦截器中，同时刷新令牌，因为第一个拦截器有了threadLocal的数据，所以此时第二个拦截器只需要判断拦截器中的user对象是否存在即可，完成整体刷新功能。

两个拦截器要合并成一个，实现：

1. RefreshTokenInterceptor（拦截所有路径）
  - 从请求头获取 Token
  - 从 Redis 查询用户
  - 保存到 ThreadLocal（这样后续拦截器就不用再查了）
  - 刷新 Token 有效期
1. LoginInterceptor（拦截需要登录的路径）
  - 因为第一个拦截器已经把用户存到 ThreadLocal 了
  - 所以它只需要判断 ThreadLocal 里有没有 user
  - 不再依赖 Session
![](/images/feishu/PfUibjv41oSAFSxQ7CwcW8BO.png)

**RefreshTokenInterceptor**



```yaml
public class RefreshTokenInterceptor implements HandlerInterceptor {

    private StringRedisTemplate stringRedisTemplate;

    public RefreshTokenInterceptor(StringRedisTemplate stringRedisTemplate) {
        this.stringRedisTemplate = stringRedisTemplate;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // 1.获取请求头中的token
        String token = request.getHeader("authorization");
        if (StrUtil.isBlank(token)) {
            return true;
        }
        // 2.基于TOKEN获取redis中的用户
        String key  = LOGIN_USER_KEY + token;
        Map<Object, Object> userMap = stringRedisTemplate.opsForHash().entries(key);
        // 3.判断用户是否存在
        if (userMap.isEmpty()) {
            return true;
        }
        // 5.将查询到的hash数据转为UserDTO
        UserDTO userDTO = BeanUtil.fillBeanWithMap(userMap, new UserDTO(), false);
        // 6.存在，保存用户信息到 ThreadLocal
        UserHolder.saveUser(userDTO);
        // 7.刷新token有效期
        stringRedisTemplate.expire(key, LOGIN_USER_TTL, TimeUnit.MINUTES);
        // 8.放行
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) throws Exception {
        // 移除用户
        UserHolder.removeUser();
    }
}
    
```



**LoginInterceptor**



```yaml
public class LoginInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // 1.判断是否需要拦截（ThreadLocal中是否有用户）
        if (UserHolder.getUser() == null) {
            // 没有，需要拦截，设置状态码
            response.setStatus(401);
            // 拦截
            return false;
        }
        // 有用户，则放行
        return true;
    }
}
```



拦截器

```pascal
@Configuration
public class MvcConfig implements WebMvcConfigurer {
    @Resource
    private StringRedisTemplate stringRedisTemplate;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // token刷新的拦截器
        registry.addInterceptor(new RefreshTokenInterceptor(stringRedisTemplate))
                .addPathPatterns("/**")
                .order(0);//第一个执行

        // 登录拦截器
        registry.addInterceptor(new LoginInterceptor())
                .excludePathPatterns(
                        "/shop/**",
                        "/voucher/**",
                        "/shop-type/**",
                        "/upload/**",
                        "/blog/hot",
                        "/user/code",
                        "/user/login"
                ).order(1);//第二个执行
    }
}
```

