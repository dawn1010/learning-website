---
title: "登录认证与 JWT 令牌"
date: 2026-07-19
tags: ["JavaWeb"]
summary: "三层架构 /images/feishu/CfKjbU5uWos9xQxmMwccvSgA.png LoginController.java yaml @RestController public class LoginController "
draft: false
---

## 简单思路

三层架构

![](/images/feishu/CfKjbU5uWos9xQxmMwccvSgA.png)

## 简单实现

---

LoginController.java



```yaml
@RestController
public class LoginController {

    @Autowired
    private EmpService empService;

    @PostMapping("/login")
    public Result login(@RequestBody Emp emp) {
        Emp e = empService.login(emp);
        return e != null ? Result.success() : Result.error("用户名或密码错误");
    }
}
```



---



EmpService.java



```yaml
@Service
public class EmpService {

    @Autowired
    private EmpMapper empMapper;

    public Emp login(Emp emp) {
        return empMapper.getByUsernameAndPassword(emp);
    }
}
```



---



EmpMapper.java



```yaml
@Mapper
public interface EmpMapper {

    @Select("select * from emp where username = #{username} and password = #{password}")
    Emp getByUsernameAndPassword(Emp emp);
}
```



---



说明：



· LoginController 接收前端传来的 Emp 对象（包含用户名和密码），调用 empService.login(emp) 进行验证。

· EmpService 调用 EmpMapper 中的方法查询数据库。

· EmpMapper 使用 @Select 注解执行 SQL 查询，根据用户名和密码查找员工信息。

· 如果查询结果不为空，返回成功；否则返回错误信息“用户名或密码错误”。



# 登录校验

![](/images/feishu/MlHxbTgCno3foAxvDrWcZflr.png)



## 会话技术

- 会话：用户打开浏览器，访问web服务器的资源，会话建立，直到有一方断开连接，会话结束。在一次会话中可以包含多次请求和响应。
- 会话跟踪：一种维护浏览器状态的方法，服务器需要识别多次请求是否来自于同一浏览器，以便在同一次会话的多次请求间共享数据。
- 会话跟踪方案：
  - 客户端会话跟踪技术：Cookie
  - 服务端会话跟踪技术：Session
  - 令牌技术


### Cookie

![](/images/feishu/N19Pbw3oroSkbCx3gw6cvh6s.png)

 

###  Session

![](/images/feishu/MHHubgqQuom7STxEjTKcl0rR.png)



## 令牌技术！

![](/images/feishu/MkwFblOi4ov1eUx8LZmcDWPI.png)



### JWT

#### 简介

- **全称**: JSON Web Token (https://jwt.io/)
- 定义了一种简洁的、自包含的格式，用于在通信双方以JSON数据格式安全的传输信息。由于数字签名的存在，这些信息是可靠的。
- **组成**:
  - **第一部分**: Header(头), 记录令牌类型、签名算法等。例如: `{"alg":"HS256","type":"JWT"}`
  - **第二部分**: Payload(有效载荷), 携带一些自定义信息、默认值等信息。例如: `{"id":1,"username":"Tom"}`
  - **第三部分**: Signature(签名), 防止Token被篡改、确保安全性。将header、payload, 并加入指定密钥, 通过指定签名算法计算而来。


Base64: 是一种基于64个可打印字符（A-Z a-z 0-9 + /）来表示二进制数据的编码方式。



---

- **场景**: 登录认证。
  1. 登录成功后，生成令牌
  1. 后续每个请求，都要携带JWT令牌，系统在每次请求处理之前，先校验令牌，通过后，再处理
#### 思路  

- 令牌生成：登录成功后，生成JWT令牌，并返回给前端。
- 令牌校验：在请求到达服务端后，对令牌进行统一拦截、校验。


#### JWT-生成



```plaintext
<dependency>
<groupId>io.jsonwebtoken</groupId>
<artifactId>jjwt</artifactId>
<version>0.9.1</version>
</dependency>
```

---

```pascal
@Test
public void genJwt(){
    Map<String, Object> claims = new HashMap<>();
    claims.put( "id" , 1);
    claims.put( "username" , "Tom" );
    String jwt = Jwts.builder()
    .setClaims(claims) // 自定义内容(载荷)
    .signWith(SignatureAlgorithm.HS256, "itheima") // 签名算法
    .setExpiration(new Date(System.currentTimeMillis() + 12*3600*1000)) // 有效期
    .compact();
    System.out.println(jwt);
}
```

---

#### JWT-校验



```yaml
@Test
public void parseJwt(){
    Claims claims = Jwts.parser()
    .setSigningKey( "itheima" ) // 指定签名秘钥
    .parseClaimsJws( "eyJhbGciOiJIUzI1NiJ9.eyJpZCI6MSwiZXhwIjoxNjU5OTk1NTE3LCJ1c2VybmFtZSI6IlRvbSJ9.EUTfeqPkGslekdKBezcWCe7a7xbclWb1MXllccTMwo" ) // 解析令牌
    .getBody();
    System.out.println(claims);
}
```

- 注意事项
  - JWT校验时使用的签名秘钥，必须和生成JWT令牌时使用的秘钥是配套的。
  - 如果JWT令牌解析校验时报错，则说明JWT令牌被篡改或失效了，令牌非法。


##  过滤器(Filter)

- 概述
概念：Filter 过滤器，是JavaWeb三大组件(Servlet、Filter、Listener)之一。

过滤器可以把对资源的请求拦截下来，从而实现一些特殊的功能。

过滤器一般完成一些通用的操作，比如：登录校验、统一编码处理、敏感字符处理等,



### 步骤 · Filter快速入门

1. 定义Filter：定义一个类，实现 Filter 接口，并重写其所有方法。
1. 配置Filter：Filter类上加 @WebFilter 注解，配置拦截资源的路径。引导类上加 `@ServletComponentScan` 开启 Servlet组件支持。
init与destroy已经默认实现。

```yaml

@WebFilter(urlPatterns = "/*")
public class DemoFilter implements Filter {
    public void init(FilterConfig filterConfig) throws ServletException { //初始化方法，Web服务器启动时，创建Filter时调用，只调用一次
        Filter.super.init(filterConfig);
    }

    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) { //拦截到请求时，调用该方法，调用多次
        System.out.println("拦截方法执行，拦截到了请求 ...");
        chain.doFilter(request, response);
    }

    public void destroy() { //销毁方法，服务器关闭时调用，只调用一次
        Filter.super.destroy();
    }
}
```

```pascal
@ServletComponentScan
@SpringBootApplication
public class TliasWebManagementApplication {
    public static void main(String[] args) {
        SpringApplication.run(TliasWebManagementApplication.class, args);
    }
}
```



### Filter执行流程

- 放行后访问对应资源，资源访问完成后，还会回到Filter中
- 如果回到Filter中，执行放行后的逻辑
```xml
chain.doFilter(request,response);
```



### Filter拦截路径



- Filter可以根据需求，配置不同的拦截资源路径：  


| 拦截路径<br> | urlPatterns值<br> | 含义<br> |
| --- | --- | --- |
| 拦截具体路径<br> | /login<br> | 只有访问 /login 路径时，才会被拦截<br> |
| 目录拦截<br> | /emps/*<br> | 访问 /emps 下的所有资源，都会被拦截<br> |
| 拦截所有<br> | /*<br> | 访问所有资源，都会被拦截<br> |



```xml
@WebFilter(urlPatterns = "/*")  
public class DemoFilter implements Filter {
```



### 过滤器链

介绍：一个web应用中，可以配置多个过滤器，这多个过滤器就形成了一个过滤器链。

顺序：注解配置的Filter，优先级是按照过滤器类名（字符串）的自然排序。



### 登录校验Filter



- 流程步骤
  1. 获取请求url。
  1. 判断请求url中是否包含login，如果包含，说明是登录操作，放行.
  1. 获取请求头中的令牌（token）。
  1. 判断令牌是否存在，如果不存在，返回错误结果（未登录)
  1. 解析token，如果解析失败，返回错误结果（未登录）
  1. 放行。
![](/images/feishu/V0rSbj4IAoZE8ZxD2cucVO02.png)

```yaml
public class LoginCheckFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) throws IOException, ServletException {
        // 强制转换为 HTTP 相关对象
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse resp = (HttpServletResponse) response;

        // 1. 获取请求的 URL
        String url = req.getRequestURL().toString();
        log.info("请求的URL: {}", url);

        // 2. 判断请求 URL 是否包含 "login"，如果是登录请求，直接放行
        if (url.contains("login")) {
            log.info("登录操作，放行...");
            chain.doFilter(request, response);
            return;
        }

        // 3. 从请求头中获取 token（令牌）
        String jwt = req.getHeader("token");

        // 4. 判断令牌是否存在，如果不存在，返回未授权信息
        if (!StringUtils.hasLength(jwt)) {
            log.info("请求头中没有token，返回未登录信息");
            Result error = Result.error("NOT_LOGIN");
            // 将 Result 对象转换为 JSON 字符串（使用 fastjson）
            String notLoginJson = JSONObject.toJSONString(error);
            resp.getWriter().write(notLoginJson);
            return;
        }

        // 5. 尝试解析 token，如果解析失败，返回未登录信息
        try {
            JwtUtils.parseJWT(jwt); // 解析 JWT 令牌
        } catch (Exception e) {
            e.printStackTrace();
            log.info("解析令牌失败，返回未登录错误信息");
            Result error = Result.error("NOT_LOGIN");
            // 将错误结果转为 JSON 并返回
            String notLoginJson = JSONObject.toJSONString(error);
            resp.getWriter().write(notLoginJson);
            return;
        }

        // 6. 令牌合法，放行请求
        log.info("令牌合法，放行");
        chain.doFilter(request, response);
    }
}
```



## 拦截器(Interceptor)

- 概念：是一种动态拦截方法调用的机制，类似于过滤器。Spring框架中提供的，用来动态拦截控制器方法的执行。
- 作用：拦截请求，在指定的方法调用前后，根据业务需要执行预先设定的代码。
###  Interceptor 快速入门



1. 定义拦截器，实现 HandlerInterceptor 接口，并重写其所有方法。
```yaml
@Component
public class LoginCheckInterceptor implements HandlerInterceptor {

    @Override//目标资源方法执行前执行，放回true：放行，返回false：不放行
    public boolean preHandle(HttpServletRequest req, HttpServletResponse resp, Object handler) throws Exception {
        System.out.println("preHandle ...");
        return true;
    }

    @Override //目标资源方法执行后执行
    public void postHandle(HttpServletRequest req, HttpServletResponse resp, Object handler, ModelAndView modelAndView) {
        System.out.println("postHandle ...");
    }

    @Override//视图渲染完毕后执行，最后执行
    public void afterCompletion(HttpServletRequest req, HttpServletResponse resp, Object handler, Exception ex) {
        System.out.println("afterCompletion ...");
    }
}
```

1. 注册拦截器
拦截器配置类代码：

```yaml
@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    // 注入自定义的拦截器
    @Autowired
    private LoginCheckInterceptor loginCheckInterceptor;
    
    /**
     * 添加拦截器配置
     * @param registry 拦截器注册器
     */
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // 注册拦截器，并设置拦截路径为所有请求（/**）
        registry.addInterceptor(loginCheckInterceptor)
                .addPathPatterns("/**");  // 拦截所有请求路径
    }
}
```



代码说明：

1. @Configuration：标记这是一个配置类，Spring 容器会扫描并加载它
1. 实现 WebMvcConfigurer 接口：Spring MVC 的配置接口，用于自定义 MVC 配置
1. @Autowired 注入拦截器：将之前定义的 LoginCheckInterceptor 注入进来
1. addInterceptors 方法：重写该方法来注册自定义拦截器
· registry.addInterceptor()：注册拦截器实例

· .addPathPatterns("/**")：设置拦截路径，/** **表示拦截所有请求

1. 拦截器工作逻辑：
· preHandle 返回 true：放行请求

· preHandle 返回 false：阻止请求继续执行

这样配置后，所有进入应用的请求都会被 LoginCheckInterceptor 拦截处理。



### 拦截路径

拦截器可以根据需求，配置不同的拦截路径：



```yaml
@Override
public void addInterceptors(InterceptorRegistry registry) {
    registry.addInterceptor(loginCheckInterceptor)
            .addPathPatterns("/**")        // 需要拦截哪些资源
            .excludePathPatterns("/login"); // 不需要拦截哪些资源
}
```

| 拦截路径<br> | 含义<br> | 举例<br> |
| --- | --- | --- |
| `/*`<br> | 一级路径<br> | 能匹配 `/depts`、`/emps`、`/login`，不能匹配 `/depts/1`<br> |
| `/**`<br> | 任意级路径<br> | 能匹配 `/depts`、`/depts/1`、`/depts/1/2`<br> |
| `/depts/*`<br> | `/depts` 下的一级路径<br> | 能匹配 `/depts/1`，不能匹配 `/depts/1/2`、`/depts`<br> |
| `/depts/**`<br> | `/depts` 下的任意级路径<br> | 能匹配 `/depts`、`/depts/1`、`/depts/1/2`，不能匹配 `/emps/1`<br> |



### 执行流程

![](/images/feishu/RXjcbCGKxocV2fxwDQccGuqh.png)

- Filter与 Interceptor
接口规范不同：过滤器需要实现Filter接口，而拦截器需要实现Handlerinterceptor接口。

拦截范围不同：过滤器Filter会拦截所有的资源，而interceptor只会拦截Spring环境中的资源。



### 登录校验Interceptor

- 步骤
  1. 获取请求url。
  1. 判断请求url中是否包含login，如果包含，说明是登录操作，放行.
  1. 获取请求头中的令牌（token)。
  1. 判断令牌是否存在，如果不存在，返回错误结果（未登录）。
  1. 解析token，如果解析失败，返回错误结果（未登录）。
  1. 放行。
![](/images/feishu/OYX5bbalKoPDjFxnxc5c79Ed.png)

# 异常处理

出现异常，该如何处理？

方案一：在Controller的方法中进行try.catch处理 代码臃肿，不推荐

方案一：全局异常处理器  简单，优雅，推荐

## 全局异常处理器

![](/images/feishu/RoVTb04yCoWwYixWR0EcDMwt.png)

```yaml
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(Exception.class)
    public Result ex(Exception ex) {
        ex.printStackTrace();
        return Result.error("对不起,操作失败,请联系管理员");
    }
}
```

```java
@RestControllerAdvice = @ControllerAdvice + @ResponseBody
```





