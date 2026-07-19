---
title: "SpringBoot Web 开发入门"
date: 2026-07-19
tags: ["JavaWeb"]
summary: "Spring 官网：spring.io spring发展到今天已经形成了一种开发生态圈，Spring提供了若干个子项目，每个项目用于完成特定的功能。 SpringBootWeb快速入门 1. 创建springboot工程，并勾选web开发相"
draft: false
---

- Spring
官网：spring.io

spring发展到今天已经形成了一种开发生态圈，Spring提供了若干个子项目，每个项目用于完成特定的功能。

- SpringBootWeb快速入门
1. 创建springboot工程，并勾选web开发相关依赖。
1. 定义Hellocontroller类，添加方法hello，并添加注解.
1. 运行测试


```pascal
@RestController
public class HelloController{

    @RequestMapping("/hello")
    public String hello(){
        System.out.println("Hello World~")
        return "Hello World~"
    }
```

##  起步依赖：

- spring-boot-starterweb：包含了web应用开发所需要的常见依赖.
- spring-boot-starter-test：包含了单元测试所需要的常见依赖。
官方提供的starter:https://docs.spring.io/spring-boot/docs/2.7.4/reference/htmlsingle/#using.build-systems.starters



- 内嵌Tomcat服务器
基于Springboot开发的web应用程序，内置了tomcat服务器，当启动类运行时，会自动启动内嵌的tomcat服务器。

# HTTP 协议 

- 概念：Hyper TextTransfer Protocol，超文本传输协议，规定了浏览器和服务器之间数据传输的规则。
![](/images/feishu/HKyubBW6kotFRQxGZYpcAHz4.png)

- 特点：
1. 基于TCP协议：面向连接，安全
1. 基于请求-响应模型的：一次请求对应一次响应
1. HTTP协议是无状态的协议：对于事务处理没有记忆能力。每次请求-响应都是独立的。
缺点：多次请求间不能共享数据。

优点：速度快



## HTTP-请求数据格式

![](/images/feishu/HKdEbrMqWo8kCDxHqKUcTeY0.png)

- 请求行
- 请求头
```scss
POST /brand HTTP/1.1

Accept: application/json, text/plain, */*
Accept-Encoding: gzip, deflate, br
Accept-Language: zh-CN, zh; q=0.9
Content-Length: 161
Content-Type: application/json; charset=UTF-8
Cookie: Idea-8296eb32-841b16f0-0cfe-495a-9cc9-d5aa71501a6; JSESSIONID=0FDE4E43087680D9C5C955F061207386F
Host: localhost:8080
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/

{
  "status": 1,
  "brandName": "黑马",
  "companyName": "黑马程序员",
  "id": "",
  "description": "黑马程序员"
}
```

| 请求头<br> | 说明<br> |
| --- | --- |
| Host<br> | 请求的主机名<br> |
| User-Agent<br> | 浏览器版本，例如Chrome浏览器的标识类似 Mozilla/5.0...Chrome/79，IE浏览器的标识类似 Mozilla/5.0 (Windows NT...) like Gecko<br> |
| Accept<br> | 表示浏览器能接收的资源类型，如 text/*，image/* 或者 */* 表示所有<br> |
| Accept-Language<br> | 表示浏览器偏好的语言，服务器可以据此返回不同语言的网页<br> |
| Accept-Encoding<br> | 表示浏览器可以支持的压缩类型，例如 gzip，deflate 等<br> |
| Content-Type<br> | 请求主体的数据类型<br> |
| Content-Length<br> | 请求主体的大小（单位：字节）<br> |

- 请求体
请求方式-GET：请求参数在请求行中，没有请求体，如：/brand/findAll?name=OPPO&status=1。GET请求大小是有限制的,

请求方式-POST：请求参数在请求体中，POST请求大小是没有限制的

## 请求响应介绍-HTTP响应格式

![](/images/feishu/FPWtbohJ0o7LiXxAtclcZo7o.png)



### HTTP状态码

- 分类
| 状态码<br> | 类别<br> | 描述<br> |
| --- | --- | --- |
| 1xx<br> | 响应中<br> | 临时状态码，表示请求已经接收，告诉客户端应该继续请求或者如果它已经完成则忽略它。<br> |
| 2xx<br> | 成功<br> | 表示请求已经被成功接收，处理已完成。<br> |
| 3xx<br> | 重定向<br> | 重定向到其他地方；让客户端再发起一次请求以完成整个处理。<br> |
| 4xx<br> | 客户端错误<br> | 处理发生错误，责任在客户端。如：请求不存在资源、客户端未被授权、禁止访问等。<br> |
| 5xx<br> | 服务器错误<br> | 处理发生错误，责任在服务器端。如：程序抛出异常等。<br> |

- 常见的响应状态码


| 状态码<br> | 英文描述<br> | 解释<br> |
| --- | --- | --- |
| 200<br> | OK<br> | 客户端请求成功，即处理成功。这是我们最想看到的响应码。<br> |
| 302<br> | Found<br> | 指示所请求的资源已被移动到由Location响应头给定的URL。浏览器会自动重新访问到这个页面。<br> |
| 304<br> | Not Modified<br> | 告诉客户端，你请求的资源在本地缓存中，服务器端未更改，你直接使用本地缓存即可。<br> |
| 400<br> | Bad Request<br> | 客户端请求有语法错误，不能被服务器理解。<br> |
| 403<br> | Forbidden<br> | 服务器拒绝请求，拒绝提供服务。比如：没有权限访问相关资源。<br> |
| 404<br> | Not Found<br> | 请求资源不存在。一般是URL输入有误，或者网站资源被删除了。<br> |
| 405<br> | Method Not Allowed<br> | 请求方法有误，比如应该用GET请求方式的资源，用了POST。<br> |
| 428<br> | Precondition Required<br> | 服务器要求有条件的请求，告诉客户端要满足的某些条件。必须携带特定的请求头。<br> |
| 429<br> | Too Many Requests<br> | 指示用户在给定时间内发送了太多请求（“限速”），配合Retry-After（多长时间后可以请求）响应头一起使用。<br> |
| 431<br> | Request Header Fields Too Large<br> | 请求头太大，服务器不愿意处理请求，因为它的头部字段太大。请求可以在减少请求头的大小后重新提交。<br> |
| 500<br> | Internal Server Error<br> | 服务器发生不可预期的错误。服务器异常了，赶紧看日志去吧。<br> |
| 503<br> | Service Unavailable<br> | 服务器尚未准备好处理请求，服务器刚刚启动，还未初始化好。<br> |



状态码大全: [https://cloud.tencent.com/developer/chapter/13553](https%3A%2F%2Fcloud.tencent.com%2Fdeveloper%2Fchapter%2F13553)

### 常见响应头



| 响应头<br> | 说明<br> |
| --- | --- |
| Content-Type<br> | 表示该响应内容的类型，例如 text/html, application/json。<br> |
| Content-Length<br> | 表示该响应内容的长度（字节数）。<br> |
| Content-Encoding<br> | 表示该响应压缩算法，例如 gzip。<br> |
| Cache-Control<br> | 指示客户端如何缓存，例如 max-age=300 表示可以最多缓存300秒。<br> |
| Set-Cookie<br> | 告诉浏览器为当前页面所在的域设置 cookie。<br> |

# Web服务器  Tomcat

web服务器是一个软件程序，对HTTP协议的操作进行封装，使得程序员不必直接对协议进行操作，让Web开发更加便捷。主要功能是”提供网上信息浏览服务”。



**Tomcat**

- 概念：Tomcat是Apache软件基金会一个核心项目，是一个开源免费的轻量级Web服务器，支持Servlet/JSP少量JavaEE规范。
- javaEE:java Enterprise Edition, Java企业版。指Java企业级开发的技术规范总和。包含13项技术规范：JDBC、JNDI、EJB.RMI、 JSP. Servlet、 XML、 JMS、 Java IDL、JTS、 JTA、 JavaMail、 JAF
- Tomcat也被称为Web容器、Servlet容器。Servlet程序需要依赖于Tomcat才能运行
官网：https://tomcat.apache.org/



**Tomcat-基本使用**

- 下载：官网下载，地址https://tomcat.apache.org/download-90.cgi
- 安装：绿色版，直接解压即可
- 卸载：直接删除目录即可
- 启动：双击：bin\startup.bat
控制台中文乱码：修改conf/logging.properties

- 关闭：
直接×掉运行窗口：强制关闭

bin\shutdown.bat:正常关闭

Ctrl+C：正常关闭

- 配置Tomcat端口号(conf/server.xml)
```html
<Connector part="8080"protocol="HTTP/1.1
        connectionTimeout="20000" 
        redirectPort="8443"/>
```

注意:

HTTP协议默认端口号为80，如果将Tomcat端口号改为80，则将来访问Tomcat时，将不用输入端口号。

- Tomcat部署项目：
将项目放置到webapps目录下，即部署完成

# 请求响应

![](/images/feishu/UYeSbn0JpoytURxrSQIcks0o.png)



- 请求（HttpServletRequest）：获取请求数据
- 响应（HttpServletResponse）：设置响应数据
- BS架构：Browser/Server，浏览器/服务器架构模式。客户端只需要浏览器，应用程序的逻辑和数据都存储在服务端。
- CS架构：Client/Server，客户端/服务器架构模式。
![](/images/feishu/La52bFaLUo5VsKxnZZZc2QAs.png)

## 请求



**postman**

Postman是一款功能强大的网页调试与发送网页HTTP请求的Chrome插件。

作用：常用于进行接口测试



**获取请求参数：**

- 原始方式
在原始的web程序中，获取请求参数，需要通过HttpServetReolest对象手动获取。

```pascal
@pequestMapping("/simpleParam")
http:/viocalnoat.ao8o/simpiePara
public String simpleParam(HttpServletRequest request){
    String name = request.getParameter("name");
    String agestr = request.getParameter("age");
    int age =Integer.parselnt(ageStr);
    System. out println(name+":"+age);
    return "OK";
    }
```

- SpringBoot方式
### 简单参数

简单参数：参数名与形参变量名相同，定义形参即可接收参数。



简单参数：如果方法形参名称与请求参数名称不匹配，可以使用@RequestParam完成映射。

### 实体参数

- 简单实体对象：请求参数名与形参对象属性名相同，定义POJO（简单的java对象）接收即可
```xml
@RequestMapping("/simplePojo")
public String simplepojo(User user){
    System.out.println(user);
    return "OK";
}
```

```xml
public class User {
  private String name;
  private Integer age;
}
```

- 复杂实体对象：请求参数名与形参对象属性名相同，按照对象层次结构关系即可接收嵌套POJO属性参数。
![](/images/feishu/PjwhbhOtnoexLjxcm0lcuLq6.png)

### 数组集合参数

- 数组参数：请求参数名与形参数组名称相同且请求参数为多个，定义数组类型形参即可接收参数
```pascal
@RequestMapping("/arrayParam")
public String arrayParam(String[] hobby){
    System.out.println(Arrays.toString(hobby));
    return "OK";
}
```

- 集合参数：请求参数名与形参集合名称相同且请求参数为多个，@RequestParam绑定参数关系
```pascal
@RequestMapping("/listParam")
public String listParam(@RequestParam List<String> hobby){
    System.out.printin(hobby);
    return "OK";
    } 
```

### 日期参数

- 日期参数：使用@DateTimeFormat注解完成日期参数格式转换
```pascal
@RequestMapping("/dateParam")
public String dateParam(@DateTimeFormat(pattern ="yyyy-MM-dd HH:mm:ss") LocalDateTime updateTime){
    System.out.println(updateTime);
    return "OK";
}
```

### josn参数

- JSON参数：JSON数据键名与形参对象属性名相同，定义POJO类型形参即可接收参数，需要使用@RequestBody标识
```pascal
@RequestMapping("/jsonParam")
public String jsonParam(@RequestBody User user){
        System.out.println(user);
        return "OK";
}
```

### 路径参数

- 路径参数：通过请求URL直接传递参数，使用(…}来标识该路径参数，需要使用@PathVariable获取路径参数
```pascal
@RequestMapping("/path/{id)/{name}")
public String pathParam2(@Pathvariable Integer id,@Pathvariable String name){
    System.out.println(id+":"+name);
    return "OK";
    }
```

### 总结



1. **简单参数**
  - 定义方法形参，请求参数名与形参变量名一致。
  - 如果不一致，通过 `@RequestParam` 手动映射。


1. **实体参数**
  - 请求参数名，与实体对象的属性名一致，会自动接收封装。


1. **数组集合参数**
  - **数组**：请求参数名与数组名一致，直接封装。
  - **集合**：请求参数名与集合名一致，`@RequestBody` 绑定关系。


1. **日期参数**
  - `@DateTimeFormat`


1. **JSON参数**
  - `@RequestBody`


1. **路径参数**
  - `@PathVariable`
## 响应

- @ResponseBody
类型：方法注解、类注解

位置：Controller方法上/类上

作用：将方法返回值直接响应，如果返回值类型是实体对象/集合，将会转换为JSON格式响应

说明：@RestController=@Controller+@ResponseBody

- 统一响应结果
`Result (code,msg,data)`

# 分层解耦

## 三层架构

- controller:控制层，接收前端发送的请求，对请求进行处理，并响应数据。
- service：业务逻辑层，处理具体的业务逻辑。
- dao：数据访问层（Data Access Object)（持久层），负责数据访问操作，包括数据的增、删、改、查


## IOC & ID

- 内聚：软件中各个功能模块内部的功能联系。
- 耦合：衡量软件中各个层/模块之间的依赖、关联的程度。
- 软件设计原则：高内聚低耦合。


- 控制反转：Inversion Of control，简称IOC。对象的创建控制权由程序自身转移到外部（容器），这种思想称为控制反转。
- 依赖注入：Dependency lnjection，简称DI。容器为应用程序提供运行时，所依赖的资源，称之为依赖注入。
- Bean对象：IOC容器中创建、管理的对象，称之为bean。


**步骤**

1. Service层及Dao层的实现类，交给IOC容器管理。
1. 为Controller及Service注入运行时，依赖的对象。
1. 运行测试。


### IOC 控制反转



多一句没有，少一句不行，用更短时间，教会更实用的技术！



- **Bean的声明**


**组件注解**

要把某个对象交给IOC容器管理，需要在对应的类上加上如下注解之一：

| 注解<br> | 说明<br> | 位置<br> |
| --- | --- | --- |
| `@Component`<br> | 声明bean的基础注解<br> | 不属于以下三类时，用此注解<br> |
| `@Controller`<br> | `@Component`的衍生注解<br> | 标注在控制器类上<br> |
| `@Service`<br> | `@Component`的衍生注解<br> | 标注在业务类上<br> |
| `@Repository`<br> | `@Component`的衍生注解<br> | 标注在数据访问类上（由于与mybatis整合，用的少）<br> |

 

注意事项：

声明bean的时候，可以通过value属性指定bean的名字，如果没有指定，默认为类名首字母小写。

使用以上四个注解都可以声明bean，但是在springboot集成web开发中，声明控制器bean只能用@Controller。



**Bean组件扫描**

前面声明bean的四大注解，要想生效，还需要被组件扫描注解@ComponentScan扫描。

@ComponentScan注解虽然没有显式配置，但是实际上已经包含在了启动类声明注解@SpringBootApplication中，默认扫描的范围是启动类所在包及其子包。



### ID 依赖注入

- `@Autowired` 注解，默认是按照**类型**进行注入。如果存在多个相同类型的 bean，将会报错  
如果同类型的bean存在多个：



- **解决方案**：  
1. 方案一：使用 `@Primary` 设置主Bean
```xml
@Primary
@Service
public class EmpServiceA implements EmpService { }
```



1. 方案二：使用 @Qualifier 指定Bean名称
```xml
@RestController
public class EmpController {
    @Autowired
    @Qualifier("empServiceA")
    private EmpService empService;
}
```



1. 方案三：使用 @Resource 按名称注入
```xml
@RestController
public class EmpController {
    @Resource(name = "empServiceB")
    private EmpService empService;
}
```





- @Resource 与@Autowired区别
@Autowired是spring框架提供的注解，而@Resource是JDK提供的注解。

@Autowired 默认是按照类型注入，而@Resource默认是按照名称注入。



