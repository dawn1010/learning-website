---
title: "MyBatis 持久层框架入门"
date: 2026-07-19
tags: ["JavaWeb"]
summary: "Mysatis是一款优秀的持久层框架，用于简化JDBC的开发. MyBatis本是Apeche的一个开源项目iBatis,2010年这个项目由apache迁移到了google code，并且改部为MyBatis。2013年1月迁移到Gith"
draft: false
---

- Mysatis是一款优秀的持久层框架，用于简化JDBC的开发.
- MyBatis本是Apeche的一个开源项目iBatis,2010年这个项目由apache迁移到了google code，并且改部为MyBatis。2013年1月迁移到Github.
官网：https://mybatis.org/mybatis-3/zh/index.htm



**使用 Mybatis 查询所有用户数据**



1. **准备工作**：创建 Spring Boot 工程、数据库表 `user`、实体类 `User`。
1. **引入依赖与配置**：引入 MyBatis 相关依赖，配置数据库连接信息。
1. **编写 SQL 语句**：使用注解或 XML 方式编写查询语句。


-  配置数据库连接
在 `application.properties` 中添加：



```elm
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=jdbc:mysql://localhost:3306/mybatis
spring.datasource.username=root
spring.datasource.password=1234
```

- 编写实体类 User


```yaml
public class User {
    private Integer id;
    private String name;
    private String phone;
    private Integer age;
    private Integer gender;

    // 此处省略 getter 和 setter 方法...
    // (建议使用Lombok @Data 简化代码)
}
```

- 编写 Mapper 接口


```yaml
@Mapper
public interface UserMapper {
    
    @Select("select * from user")
    public List<User> list();
}
```



**配置SQL提示**

使idea识别sql语句

默认在mybatis中编写SQL语句是不识别的。可以做如下配置：

![](/images/feishu/Wgmwbpc92oOPxRxzWgAcJSlw.png)

产生原因：ldea和数据库没有建立连接，不识别表信息

解决方式：在Idea中配置MySQL数据库连接



 

# JDBC介绍

•JDBC:(java DataBase Connectivity)，就是使用Java语言操作关系型数据库的一套AP1。

```plaintext

<dependency>
<groupId>mysql</groupId>
<artifactId>mysql-connector-java</artifactId>
<scope>runtime</scope>
</dependency>
```

- 本质
sun公司官方定义的一套操作所有关系型数据库的规范，即接口，

各个数据库厂商去实现这套接口，提供数据库驱动jar包.

我们可以使用这套接口(JDBC）编程，真正执行的代码是驱动ar包中的实现类



标准的JDBC查询操作流程，包含四个主要步骤：

1. 注册驱动
1. 获取数据库连接
1. 创建Statement并执行SQL查询，处理结果集
1. 释放资源
```yaml
//1.注册驱动
Class.forName("com.mysql.cj.jdbc.Driver");

//2.获取连接
String url = "jdbc:mysql://localhost:3306/mybatis";
String username = "root";
String password = "1234";
Connection conn = DriverManager.getConnection(url, username, password);

//3.获取执行SQL的对象Statement,执行SQL
String sql = "select * from user";
Statement statement = conn.createStatement();
ResultSet resultSet = statement.executeQuery(sql);
List<User> userList = new ArrayList<>();
while (resultSet.next()) {
    int id = resultSet.getInt("id");
    String name = resultSet.getString("name");
    short age = resultSet.getShort("age");
    short gender = resultSet.getShort("gender");
    String phone = resultSet.getString("phone");
    User user = new User(id, name, age, gender, phone);
    userList.add(user);
}

//4.释放资源
statement.close();
connection.close();
```

硬编码 繁琐 资源浪费性能降低



# 数据库连接池

数据库连接池是个容器，负责分配、管理数据库连接（Connection)

它允许应用程序重复使用一个现有的数据库连接，而不是再重新建立一个

释放空闲时间超过最大空闲时间的连接，来避免因为没有释放连接而引起的数据库连接遗漏



- 优势
资源重用

提升系统响应速度

避免数据库连接遗漏

** **

**标准接口：****DataSource**

- 官方（sun）提供的数据库连接池接口，由第三方组织实现此接口。
- **功能：获取连接**
```yaml
Connection getConnection() throws SQLException;
```



常见产品：

· C3P0

· DBCP

· Druid（德鲁伊）

· Hikari（SpringBoot默认）



**Druid（德鲁伊）**

· Druid连接池是阿里巴巴开源的数据库连接池项目

· 功能强大，性能优秀，是Java语言最好的数据库连接池之一

· 是阿里巴巴出品



- **切换Druid数据库连接池**
- 官方地址
https://github.com/alibaba/druid/tree/master/druid-spring-boot-starter

- Maven依赖配置
方式一：直接使用druid依赖

```plaintext
<dependency>
    <groupId>com.alibaba</groupId>
    <artifactId>druid</artifactId>
    <version>1.2.8</version>
</dependency>
```

方式二：使用druid-spring-boot-starter

```plaintext
<dependency>
    <groupId>com.alibaba</groupId>
    <artifactId>druid-spring-boot-starter</artifactId>
    <version>1.2.20</version>
</dependency>
```



application.properties配置

```elm
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=jdbc:mysql://localhost:3306/mybatis
spring.datasource.username=root
spring.datasource.password=1234
```



# Lombok - Java开发效率工具



- 简介
Lombok是一个实用的Java类库，能通过注解的形式自动生成构造器、getter/setter、equals、hashcode、toString等方法，并可以自动化生成日志变量，简化java开发、提高效率。



- 常用注解及作用
| 注解<br> | 作用<br> |
| --- | --- |
| `@Getter/@Setter`<br> | 为所有的属性提供get/set方法<br> |
| `@ToString`<br> | 会给类自动生成易阅读的toString方法<br> |
| `@EqualsAndHashCode`<br> | 根据类所拥有的非静态字段自动重写equals方法和hashCode方法<br> |
| `@Data`<br> | 提供了更综合的生成代码功能（`@Getter` + `@Setter` + `@ToString` + `@EqualsAndHashCode`）<br> |
| `@NoArgsConstructor`<br> | 为实体类生成无参的构造方法<br> |
| `@AllArgsConstructor`<br> | 为实体类生成除static修饰的字段之外带有各参数的构造器方法<br> |



- 依赖
```xml
<dependency>
<groupid>org.projectlombok</groupid>
<artifactld>lombok</artifactld>
</dependency>
```

注意事项

Lombok会在编译时，自动生成对应的java代码。我们使用lombok时，还需要安装一个llombok的插件(idea自带)。



# 基础操作

## 日志输出

- 可以在application.properties中，打开mybatis的日志，并指定输出到控制台。
```yaml
//指定mybatis输出日志的位置，输出控制台
mybatis.configuration.log-impl=org.apache.ibatis.logging,stdout.StdOutlmpl
```

- 预编译SQL
      优势

      性能更高

      更安全(防止SQL注入）

## SQL注入

SQL注入是通过操作输入的数据来修改事先定义好的SQL语句，以达到执行代码对服务器进行攻击的方法。



### 参数占位符



#{...}



· 执行SQL时，会将#{...}替换为？，生成预编译SQL，会自动设置参数值。

· 使用时机：参数传递，都使用#{...}



${...}



· 拼接SQL。直接将参数拼接在SQL语句中，存在SQL注入问题。

· 使用时机：如果对表名、列表进行动态设置时使用。

## 删除

MyBatis接口方法



```yaml
@Delete("delete from emp where id = #{id}")
public void delete(Integer id);
```



注意事项

如果mapper接口方法形参只有一个普通类型的参数，#{…}里面的属性名可以随便写，如：#{id}、#{value}。



## 新增

SQL语句：



```vim
insert into emp(username, name, gender, image, job, entrydate, dept_id, create_time, update_time)
values('songyuanqiao', '宋远桥', 1, '1.jpg', 2, '2012-10-09', 2, '2022-10-01 10:00:00', '2022-10-01 10:00:00');
```



接口方法：



```yaml
@Insert("insert into emp(username, name, gender, image, job, entrydate, dept_id, create_time, update_time) " +
    "VALUES(#{username}, #{name}, #{gender}, #{image}, #{job}, #{entrydate}, #{deptId}, #{createTime}, #{updateTime})")
public void insert(Emp emp);
```



- 主键返回
· 描述：在数据添加成功后，需要获取插入数据库的主键。

  如：添加套餐数据时，还需要维护套餐表关系表数据。



实现：



```yaml
@Options(keyProperty = "id", useGeneratedKeys = true)
@Insert("insert into emp(username, name, gender, image, job, entrydate, dept_id, create_time, update_time) " +
    "values(#{username}, #{name}, #{gender}, #{image}, #{job}, #{entrydate}, #{deptId}, #{createTime}, #{updateTime})")
public void insert(Emp emp);
```



## 更新



SQL语句（根据ID更新员工信息）



```vim
update emp set username = 'songdaxia', name = '宋大侠', gender = 1, image = '1.jpg', job = 2, entrydate = '2012-01-01', dept_id = 2, update_time = '2022-10-01 12:12:12' where id = 19;
```



接口方法



```yaml
@Update("update emp set username=#{username}, name=#{name}, gender=#{gender}, image=#{image}, job=#{job}, entrydate=#{entrydate}, dept_id=#{deptId}, update_time=#{updateTime} where id=#{id}")
public void update(Emp emp);
```



## 查询（根据ID查询）



· SQL语句

```vim
select * from emp where id = 19;
```

· 接口方法

```yaml
@Select("select * from emp where id = #{id}")
public Emp getById(Integer id);
```



- 数据封装
实体类属性名和数据库表查询返回的字段名一致，mybatis会自动封装。

如果实体类属性名和数据库表查询返回的字段名不一致，不能自动封装。



- 解决：
1. 起别名
在SQL语句中，对不一样的列名起别名，别名和实体类属性名一样。



```yaml
@Select("select id, username, password, name, gender, image, job, entrydate, dept_id deptId, create_time createTime, update_time updateTime from emp where id = #{id}")
public Emp getById(Integer id);
```



1. 手动结果映射


通过 @Results 及 @Result 进行手动结果映射。



```yaml
@Select("select * from emp where id = #{id}")
@Results({
    @Result(column = "dept_id", property = "deptId"),
    @Result(column = "create_time", property = "createTime"),
    @Result(column = "update_time", property = "updateTime")
})
public Emp getById(Integer id);
```



1. 开启驼峰命名


如果字段名与属性名符合驼峰命名规则，mybatis会自动通过驼峰命名规则映射。



```elm
# 开启驼峰命名自动映射，即从数据库字段名 a_column 映射到 java 属性名 aColumn。
mybatis.configuration.map-underscore-to-camel-case=true
```



- 如果#{…}变为？后无法实现功能，如%#{…}%，可以用concat拼接


# xml映射文件

- 规范
· XML映射文件的名称与Mapper接口名称一致，并且将XML映射文件和Mapper接口放置在相同包下（同包同名）。

· XML映射文件的namespace属性为Mapper接口全限定名一致。

· XML映射文件中sql语句的id与Mapper接口中的方法名一致，并保持返回类型一致。



---



Mapper接口



```yaml
@Mapper
public interface EmpMapper {
    public List<Emp> list(String name, Short gender, LocalDate begin, LocalDate end);
}
```



XML映射文件



```plaintext
<mapper namespace="com.itheima.mapper.EmpMapper">
    <select id="list" resultType="com.itheima.pojo.Emp">
        select * from emp where name like concat('%', #{name}, '%') and gender = #{gender}
        and entrydate between #{begin} and #{end} order by update_time desc
    </select>
</mapper>
```



# 动态SQL

随着用户的输入或外部亲件的变储而变化的5Q4语句，我们称为动态SQL

- <if>：用于判断条件是否成立。使用test属性进行条件判断，如果条件为true，则拼接SQL。
形式：`<if test="name != null">...</if>`

- <where>:where元素只会在子元素有内容的情况下才插入where子句。而且会自动去除子句的开头的AND或OR。
- <set>：动态地在行首插入SET关键字，并会删掉额外的逗号。（用在update语句中）
- <foreach>
· SQL语句

```vim
delete from emp where id in (1,2,3);
```

· 接口方法

```yaml
//批量删除
public void deleteByIds(List<Integer> ids);
```

· XML映射文件

```plaintext
<delete id="deleteByIds">
  delete from emp where id in
  <foreach collection="ids" item="id" separator="," open="(" close=")">
    #{id}
  </foreach>
</delete>
```



  - 属性
· collection：集合名称

· item：集合遍历出来的元素/项

· separator：每一次遍历使用的分隔符

· open：遍历开始前拼接的片段

· close：遍历结束后拼接的片段



- <sql>:定义可重用的SQL片段
- <include>：通过属性refid，指定包含的5q[片段。


# 案例

- 环境搭建
  1. 准备数据库表(dept、emp)
  1. 创建springboot工程，引入对应的起步依赖（web、mybatis、mysql驱动、Lombok）
  1. 配置文件application.properties中引入mybatis的配置信息，准备对应的实体类导入
  1. 准备对应的Mapper、Service(接口、实现类)、Controller基础结构
## 开发规范 - Restful



REST（Representational State Transfer），表述性状态转换，它是一种软件架构风格



- REST风格示例
| HTTP方法<br> | URL<br> | 描述<br> |
| --- | --- | --- |
| GET<br> | http://localhost:8080/users/1<br> | 查询id为1的用户<br> |
| POST<br> | http://localhost:8080/users<br> | 新增用户<br> |
| PUT<br> | http://localhost:8080/users<br> | 修改用户<br> |
| DELETE<br> | http://localhost:8080/users/1<br> | 删除id为1的用户<br> |



- 核心思想
  - **URL定位资源**
  - **HTTP动词描述操作**


- 注意事项
  - REST是风格，是约定方式，约定不是规定，可以打破
  - 描述模块的功能通常使用复数，也就是加s的格式来描述，表示此类资源，而非单个资源。如：users、emps、books...


- 开发流程
查看页面原型明确需求  阅读接口文档  思路分析  接口开发  接口测试  前后端联调



## 部门管理

-  日志小技巧
```yaml
@Slf4j
@RestController
public class DeptController {
    // 使用log对象打印日志
    // log.info("...");
    // log.debug("...");
    // log.error("...");
}
```



## 开发思路



### 1. 查询部门



@GetMapping

**DeptController**

1. 接收请求
1. 调用service查询部门
1. 响应


**DeptService**

1. 调用mapper接口查询


**DeptMapper**

1. select * from dept;


---



### 2. 删除部门



@DeleteMpping

**请求路径**：/depts/{id}

**请求方式**：DELETE

**参数注解**：@PathVariable



**DeptController**

1. 接收请求参数id
1. 调用service删除部门
1. 响应


**DeptService**

1. 调用mapper接口执行删除操作


**DeptMapper**

1. delete from dept where id = ?;


---

### 3. 新增部门



**请求方式**：@PostMapping

**控制器注解**：@RestController

**参数注解**：@RequestBody



**DeptController**

1. 接收请求数据
1. 调用service新增部门
1. 响应


**DeptService**

1. 补充基础属性（如创建时间、更新时间等）
1. 调用mapper接口执行新增操作


**DeptMapper**

1. insert into dept values(?,?,?);


- 注意事项
一个完整的请求路径，应该是类上的@RequestMapping的value属性+方法上的@RequestMapping的value属性。



## 员工管理

### 分页查询思路

#### 请求参数

- **page**：当前页码
- **pageSize**：每页显示条数


#### EmpController

1. 接收分页参数 page、pageSize
1. 调用 service 进行分页查询，获取 PageBean
1. 响应结果


---



#### EmpService

1. 调用 mapper 接口查询总记录数 total
1. 调用 mapper 接口获取数据列表 rows
1. 封装 PageBean 对象，返回


---



#### EmpMapper

1. select count(*) from emp;  -- 查询总记录数
1. select * from emp limit ?, ?;  -- 分页查询数据列表


@RequestParam 的属性defaultvalue可以来设置参数的默认值。



#### 使用 PageHelper



1.  添加依赖（pom.xml）
```plaintext
<!-- PageHelper分页插件 -->
<dependency>
    <groupId>com.github.pagehelper</groupId>
    <artifactId>pagehelper-spring-boot-starter</artifactId>
    <version>1.4.2</version>
</dependency>
```

1. Mapper接口（EmpMapper）


```yaml
@Select("select * from emp")
public List<Emp> list();
```



1. Service实现类（EmpServiceImpl）


```yaml
@Override
public PageBean page(Integer page, Integer pageSize) {
    // 设置分页参数
    PageHelper.startPage(page, pageSize);

    // 执行查询（会自动进行分页）
    List<Emp> empList = empMapper.list();

    // 将List转换为Page对象
    Page<Emp> p = (Page<Emp>) empList;

    // 方式一：手动计算总记录数（不推荐）
    // int totalCount = count();

    // 方式二：从Page对象中获取分页信息（推荐）
    // 构造分页结果返回
    return new PageBean(p.getTotal(), p.getResult());
}
```



---



关键点说明



· PageHelper.startPage(page, pageSize)：设置分页参数，会对紧接着的第一个查询进行分页处理

· 返回的List实际上是Page对象：可以强制转换获取分页信息（总记录数、当前页数据等）

· PageBean：自定义的分页结果封装类，包含 total（总记录数）和 rows（当前页数据列表）



### 条件分页查询 - 思路



#### 请求参数

- **分页参数**：page（当前页码）、pageSize（每页条数）
- **条件参数**：name（姓名）、gender（性别）、entrydate（入职日期范围）


---



#### EmpController

1. 接收参数（分页参数 + 查询条件参数）
1. 调用service进行分页条件查询，获取PageBean
1. 响应结果


---



#### EmpService

1. 使用PageHelper完成分页条件查询
  - 设置分页参数：`PageHelper.startPage(page, pageSize)`
  - 执行条件查询
1. 封装PageBean对象（total + rows），返回


---



#### EmpMapper



```vim
select * from emp 
where name like concat('%', #{name}, '%') 
  and gender = #{gender} 
  and entrydate between #{begin} and #{end} 
order by update_time desc;
```



#### 执行流程



1. PageHelper 在查询前自动拦截
1. 在执行SQL语句前，自动追加 limit ? , ? 实现分页
1. 同时自动执行 count(*) 查询总记录数
1. 最终将分页结果封装返回


---



注意事项

#### 

· entrydate是String类型：接收的日期参数需与数据库日期格式匹配

· 模糊查询：使用 concat('%', #{name}, '%') 拼接

· 排序：通常按更新时间倒序排列



###  批量删除



请求方式

- **请求路径**：`/emps/{ids}`
- **请求方式**：DELETE
- **参数注解**：`@PathVariable`


---



EmpController



```yaml
@DeleteMapping("/{ids}")
public Result delete(@PathVariable List<Integer> ids) {
    // 1. 接收路径参数id数组
    // 2. 调用service进行批量删除
    // 3. 响应
    empService.delete(ids);
    return Result.success();
}
```



EmpService



```yaml
public void delete(List<Integer> ids) {
    // 1. 调用mapper接口进行批量删除操作
    // 2. 返回结果
    empMapper.deleteByIds(ids);
}
```



---



EmpMapper



```vim
delete from emp where id in 
<foreach collection="ids" item="id" open="(" separator="," close=")">
    #{id}
</foreach>
```



或者使用动态SQL：



```plaintext
<delete id="deleteByIds">
    delete from emp where id in
    <foreach collection="ids" item="id" open="(" separator="," close=")">
        #{id}
    </foreach>
</delete>
```



---



关键点说明



· @PathVariable：用于接收URL路径中的动态参数

· 前端传递：/emps/1,2,3 或 /emps?ids=1,2,3（根据接口设计）

· 批量删除SQL：delete from emp where id in (?,?,?)

· 参数处理：可以使用List<Integer>直接接收多个id



### 新增员工

### 修改员工

查询回显 -> 修改

## 文件上传

### 表单代码



```html
<form action="/upload" method="post" enctype="multipart/form-data">
    姓名：<input type="text" name="username"><br>
    年龄：<input type="text" name="age"><br>
    头像：<input type="file" name="image"><br>
    <input type="submit" value="提交">
</form>
```



前端页面三要素

| 要素<br> | 说明<br> |
| --- | --- |
| method="post"<br> | 上传文件必须使用 POST 请求方式<br> |
| enctype="multipart/form-data"<br> | 设置表单编码类型为文件上传格式<br> |
| type="file"<br> | 文件上传输入框<br> |



服务端接收文件

- MultipartFile


### 本地存储

在服务端，接收到上传上来的文件之后，将文件存储在本地服务器磁盘中。

#### UploadController 代码实现

  

```yaml
@RestController
public class UploadController {

    @PostMapping("/upload")
    public Result upload(MultipartFile image) throws IOException {
        
        // 1. 获取原始文件名
        String originalFilename = image.getOriginalFilename();
        
        // 2. 构建新的文件名（防止文件名重复）
        //    使用UUID生成唯一文件名，并保留原始文件扩展名
        String newFileName = UUID.randomUUID().toString() 
                            + originalFilename.substring(originalFilename.lastIndexOf("."));
        
        // 3. 将文件保存到服务器指定目录
        image.transferTo(new File("E:/images/" + newFileName));
        
        // 4. 返回成功结果
        return Result.success();
    }
}
```



- 默认大小限制
在 SpringBoot 中，文件上传默认单个文件允许最大大小为 **1MB**。



配置文件上传大小限制（application.properties）

```elm
# 配置单个文件最大上传大小
spring.servlet.multipart.max-file-size=10MB

# 配置单个请求最大上传大小（一次请求可以上传多个文件）
spring.servlet.multipart.max-request-size=100MB
```



### 阿里云OSS



**第三方服务-通用思路**

准备工作 -> 参照官方SDK编写入门程序 - >集成使用

SDK: Software DevelopmentKit的缩写，软件开发工具包，包括辅助软件开发的依赖（jar包）、代码示例等，都可以叫做SDK.



 

**阿里云OSS-使用步骤**

注册阿里云（实名认证) -> 充值  -> 开通对象存储服务(OSS)  -> 创建bucket  -> 获取AccessKey(密钥) -> 参照官方SDK编写入门程序 -> 案例集成OSS



Bucket：存储空间是用户用于存储对象（Object，就是文件）的容器，所有的对象都必须隶属于某个存储空间。



#### 集成

- 步骤
1. **引入阿里云OSS上传文件工具类**（由官方的示例代码改造而来）
1. **上传图片接口开发**


---



UploadController 代码实现

```yaml
@RestController
public class UploadController {
    
    @Autowired
    private AliOSSUtils aliOSSUtils;  // 注入阿里云OSS工具类
    
    @PostMapping("/upload")
    public Result upload(MultipartFile image) throws IOException {
        
        // 调用阿里云OSS工具类，将上传上来的文件存入阿里云
        String url = aliOSSUtils.upload(image);
        
        // 将图片上传完成后的url返回，用于浏览器回显展示
        return Result.success(url);
    }
}
```

## 配置文件

### 参数配置化



使用 @Value 注解注入配置

```yaml
@Component
public class AliOSSutils {
    
    @Value("${aliyun.oss.endpoint}")
    private String endpoint;
    
    @Value("${aliyun.oss.accessKeyId}")
    private String accessKeyId;
    
    @Value("${aliyun.oss.accessKeySecret}")
    private String accessKeySecret;
    
    @Value("${aliyun.oss.bucketName}")
    private String bucketName;
}
```



@Value 注解说明

| 注解<br> | 作用<br> | 用法示例<br> |
| --- | --- | --- |
| @Value("${配置文件中的key}")<br> | 从配置文件中读取属性值并注入<br> | @Value("${aliyun.oss.endpoint}")<br> |



---



配置文件示例（application.properties）



```elm
# 阿里云OSS配置
aliyun.oss.endpoint=oss-cn-hangzhou.aliyuncs.com
aliyun.oss.accessKeyId=你的AccessKeyId
aliyun.oss.accessKeySecret=你的AccessKeySecret
aliyun.oss.bucketName=你的Bucket名称
```



配置文件示例（application.yml）



```objective-c
aliyun:
  oss:
    endpoint: oss-cn-hangzhou.aliyuncs.com
    accessKeyId: 你的AccessKeyId
    accessKeySecret: 你的AccessKeySecret
    bucketName: 你的Bucket名称
```



注意事项



· @Component：将工具类注册为Spring Bean，才能使用@Value注入配置

· 配置项必须存在：配置文件中的key必须与@Value中的key一致

· 启动加载：Spring容器启动时会自动读取配置文件并注入属性值



### yml配置文件

#### **SpringBoot 配置格式**

- 三种配置方式
SpringBoot 提供了多种属性配置方式：

1. application.properties
```elm
server.port=8080
server.address=127.0.0.1
```

1. application.yml
```objective-c
server:
  port: 8080
  address: 127.0.0.1
```

1. application.yaml
```objective-c
server:
  port: 8080
  address: 127.0.0.1
```



---



常见配置文件格式对比

| 格式<br> | 示例<br> | 特点<br> |
| --- | --- | --- |
| **XML**<br> | `xml <server> `<br><br>`<port>8080</port> <address>127.0.0.1</address> </server> `<br> | 标签对形式，较为冗长<br> |
| **properties**<br> | `properties server.port=8080 server.address=127.0.0.1 `<br> | 键值对形式，简单直观<br> |
| **yml/yaml**<br> | `yaml server: port: 8080 address: 127.0.0.1 `<br> | 层级结构，简洁优雅<br> |



---



注意事项

· 配置优先级：properties、yml、yaml 三种格式可以共存，但存在加载优先级

· 格式要求：yml/yaml 对缩进格式要求严格，必须使用空格缩进

· 中文注释：配置文件中的中文需注意文件编码格式（推荐UTF-8）

· 修改配置后：需重启应用才能生效（部分配置支持热加载）

  

#### YAML 基本语法



语法规则

| 规则<br> | 说明<br> |
| --- | --- |
| **大小写敏感**<br> | YAML 对大小写敏感，`port` 和 `Port` 是不同的<br> |
| **键值分隔符**<br> | 数值前边必须有空格作为分隔符（如 `port: 8080`）<br> |
| **缩进表示层级**<br> | 使用缩进表示层级关系，缩进时**不允许使用Tab键**，只能用空格<br> |
| **缩进对齐**<br> | 缩进的空格数目不重要，只要相同层级的元素左右对齐即可<br> |
| **注释**<br> | `#` 表示注释，从这个字符一直到行尾，都会被解析器忽略<br> |



---



示例代码

```objective-c
# 配置服务器相关信息
server:
  port: 8080
  address: 127.0.0.1
```

#### YAML 数据格式



1. 对象/Map集合
```objective-c
user:
  name: zhangsan
  age: 18
  password: 123456
```

行内写法

```objective-c
user: {name: zhangsan, age: 18, password: 123456}
```



---

1. 数组/List/Set集合
```objective-c
hobby:
  - java
  - game
  - sport
```

行内写法

```objective-c
hobby: [java, game, sport]
```



---



1. 复杂组合示例
```objective-c
# 对象中包含数组
user:
  name: zhangsan
  age: 18
  hobby:
    - java
    - game
    - sport

# 数组中包含对象
users:
  - name: zhangsan
    age: 18
  - name: lisi
    age: 20
```



---



格式说明

| 数据类型<br> | 表示方式<br> | 示例<br> |
| --- | --- | --- |
| **对象/Map**<br> | 键值对，缩进表示层级<br> | `yaml user: name: zhangsan age: 18 `<br> |
| **数组/List/Set**<br> | 短横线 + 空格<br> | `yaml hobby: - java - game `<br> |
| **行内对象**<br> | `{}`<br> | `user: {name: zhangsan, age: 18}`<br> |
| **行内数组**<br> | `[]`<br> | `hobby: [java, game]`<br> |



### @ConfigurationProperties 使用详解



1.  配置属性类
```yaml
@Data
@Component
@ConfigurationProperties(prefix = "aliyun.oss")
public class AliOSSProperties {
    private String endpoint;
    private String accessKeyId;
    private String accessKeySecret;
    private String bucketName;
}
```



配置文件（application.yml）



```objective-c
aliyun:
  oss:
    endpoint: https://oss-cn-hangzhou.aliyuncs.com
    accessKeyId: your-access-key-id
    accessKeySecret: your-access-key-secret
    bucketName: web-framework
```



---



1. 在工具类中使用


```yaml
@Component
public class AliOSSUtils {
    
    @Autowired
    private AliOSSProperties aliOSSProperties;
    
    // 使用注入的属性进行操作
}
```



---



1. 需要添加的依赖


```plaintext
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-configuration-processor</artifactId>
    <optional>true</optional>
</dependency>
```



此依赖用于在编译时生成配置属性的元数据，方便在配置文件中使用提示



---



1. @ConfigurationProperties 与 @Value 对比
| 对比项<br> | @ConfigurationProperties<br> | @Value<br> |
| --- | --- | --- |
| **相同点**<br> | 都是用来注入外部配置的属性<br> | 都是用来注入外部配置的属性<br> |
| **注入方式**<br> | 批量注入<br> | 单个注入<br> |
| **使用场景**<br> | 多个相关配置属性时使用<br> | 单个或少量的配置属性时使用<br> |
| **类型安全**<br> | 支持类型安全校验<br> | 不支持类型安全校验<br> |
| **复杂类型**<br> | 支持复杂类型（List、Map等）<br> | 只支持基本类型和String<br> |
| **松散绑定**<br> | 支持（如endpoint匹配end-point）<br> | 不支持<br> |
| **SpEL表达式**<br> | 不支持<br> | 支持<br> |
| **示例**<br> | `@ConfigurationProperties(prefix="aliyun.oss")`<br> | `@Value("${aliyun.oss.endpoint}")`<br> |

---



1. 注意事项


· prefix 属性：指定配置文件中的前缀，会自动匹配该前缀下的所有属性

· 必须提供 setter 方法：@Data 注解会自动生成 getter/setter

· 松散绑定：支持松散绑定（如 endpoint 匹配 endpoint、end-point 等）

· 元数据支持：添加配置处理器依赖后，在配置文件中有代码提示



