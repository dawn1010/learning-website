---
title: "Spring 事务管理与 AOP"
date: 2026-07-19
tags: ["JavaWeb"]
summary: "Spring事务管理、@Transactional注解、事务传播行为、AOP面向切面编程、五种通知类型、切入点表达式、JoinPoint连接点"
draft: false
---

# 事务管理

## Spring事务管理

### @Transactional 注解

| 属性<br> | 说明<br> |
| --- | --- |
| **注解**<br> | `@Transactional`<br> |
| **位置**<br> | 业务（service）层的方法上、类上、接口上<br> |
| **作用**<br> | 将当前方法交给Spring进行事务管理，方法执行前开启事务；成功执行完毕，提交事务；出现异常，回滚事务<br> |

---

### 使用示例

```java
@Transactional
@Override
public void delete(Integer id) {
    // 1. 删除部门
    deptMapper.delete(id);
    
    int i = 1/0;  // 模拟抛出异常
    
    // 2. 根据部门id，删除部门下的员工信息
    empMapper.deleteByDeptId(id);
}
```

---

接口上使用

```java
@Transactional
public interface DeptService {
    // 接口中的方法默认应用事务
    void delete(Integer id);
    // ...
}
```

---

事务执行流程

| 步骤 | 说明 |
| --- | --- |
| 方法执行前 | 开启事务 |
| 方法成功执行 | 提交事务 |
| 方法出现异常 | 回滚事务 |

---

注意事项

- 默认回滚异常：运行时异常（RuntimeException）和错误（Error）触发回滚
- 受检异常：默认不回滚，可配置 rollbackFor 属性指定
- 事务管理：Spring通过AOP实现事务的开启、提交、回滚

## 传播行为Propagation

事务传播行为指的就是当一个事务方法被另一个事务方法调用时，这个事务方法应该如何进行事务控制。

```java
@Transactional
public void a() {
    // 调用b方法
    userService.b();  // b方法的事务该如何控制？
}
```

---

事务传播行为属性值

| 属性值<br> | 含义<br> |
| --- | --- |
| **REQUIRED**<br> | [默认值] 需要事务，有则加入，无则创建新事务<br> |
| **REQUIRES_NEW**<br> | 需要新事务，无论有无，总是创建新事务<br> |
| **SUPPORTS**<br> | 支持事务，有则加入，无则在无事务状态中运行<br> |
| **NOT_SUPPORTED**<br> | 不支持事务，在无事务状态下运行，如果当前存在已有事务，则挂起当前事务<br> |
| **MANDATORY**<br> | 必须有事务，否则抛异常<br> |
| **NEVER**<br> | 必须没事务，否则抛异常<br> |

---

使用示例

```java
@Transactional
public void a() {
    // a方法有事务
    // 调用b方法
    userService.b();
}

@Transactional(propagation = Propagation.REQUIRED)  // 默认值
public void b() {
    // b方法的事务传播行为是 REQUIRED
    // 如果被a调用，会加入到a的事务中
}
```

---

传播行为详解

1. **REQUIRED（默认）**
   - 有事务：加入当前事务
   - 无事务：新建事务
   - 场景：大多数业务操作，希望所有操作在同一个事务中

2. **REQUIRES_NEW**
   - 有事务：挂起当前事务，新建事务
   - 无事务：新建事务
   - 场景：需要独立提交的操作，如记录日志

3. **SUPPORTS**
   - 有事务：加入事务
   - 无事务：以非事务方式运行
   - 场景：查询操作，有事务也可以，没有也行

# AOP

**AOP**：Aspect Oriented Programming（面向切面编程、面向方面编程），其实就是面向特定方法编程。

- **场景举例**：案例部分功能运行较慢，需要定位执行耗时较长的业务方法，此时需要统计每一个业务方法的执行耗时。

**动态代理**：一种设计模式，可以在运行时动态创建代理对象，通过代理对象增强原对象的方法。

- 为什么需要动态代理？
  - 在不修改原代码的情况下，给方法增加额外功能（如日志、耗时统计、事务等）
  - 实现代码复用，降低耦合度

---

- AOP 与动态代理的关系

| 概念<br> | 说明<br> |
| --- | --- |
| **动态代理**<br> | 是面向切面编程最主流的实现方式<br> |
| **Spring AOP**<br> | 是Spring框架的高级技术，旨在管理bean对象的过程中，主要通过底层的动态代理机制，对特定的方法进行编程<br> |

---

- Spring AOP 工作原理
  1. Spring 容器管理 Bean 对象
  2. 当需要为某个 Bean 的方法添加切面功能时
  3. Spring 通过动态代理机制创建代理对象
  4. 代理对象在调用目标方法前后执行增强逻辑

---

- 核心概念

| 术语<br> | 说明<br> |
| --- | --- |
| **Aspect（切面）**<br> | 横切关注点的模块化，如日志切面<br> |
| **JoinPoint（连接点）**<br> | 程序执行过程中的某个点，如方法调用<br> |
| **Advice（通知）**<br> | 在特定连接点执行的动作<br> |
| **Pointcut（切点）**<br> | 匹配连接点的表达式<br> |
| **Weaving（织入）**<br> | 将切面应用到目标对象的过程<br> |

## 快速入门：统计业务层方法执行耗时

1. 导入依赖
在 `pom.xml` 中导入 AOP 的依赖：

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aop</artifactId>
</dependency>
```

---

2. 编写 AOP 程序

```java
@Component
@Aspect
public class TimeAspect {
    
    @Around("execution(* com.itheima.service.*.*(..))")
    public Object recordTime(ProceedingJoinPoint joinPoint) throws Throwable {
        
        // 1. 记录开始时间
        long begin = System.currentTimeMillis();
        
        // 2. 调用原始方法运行
        Object result = joinPoint.proceed();
        
        // 3. 记录结束时间
        long end = System.currentTimeMillis();
        
        // 4. 计算耗时并打印日志
        long ms = end - begin;
        log.info(joinPoint.getSignature() + " 执行耗时：" + ms + "ms");
        
        // 5. 返回原始方法的执行结果
        return result;
    }
}
```

---

代码说明

| 代码<br> | 作用<br> |
| --- | --- |
| `@Aspect`<br> | 标识这是一个切面类<br> |
| `@Around`<br> | 环绕通知，在方法执行前后进行增强<br> |
| `execution(* com.itheima.service.*.*(..))`<br> | 切点表达式：匹配 service 包下所有类的所有方法<br> |
| `ProceedingJoinPoint`<br> | 代表正在执行的目标方法<br> |
| `joinPoint.proceed()`<br> | 执行原始目标方法<br> |
| `joinPoint.getSignature()`<br> | 获取方法签名（包含类名、方法名）<br> |

| 部分<br> | 含义<br> |
| --- | --- |
| `execution()`<br> | 表达式类型<br> |
| `*`<br> | 返回值类型任意<br> |
| `com.itheima.service`<br> | 包名<br> |
| `*`<br> | 类名任意<br> |
| `*`<br> | 方法名任意<br> |
| `(..)`<br> | 参数列表任意<br> |

执行流程

1. 请求进入目标方法前，被 AOP 拦截
2. 执行 recordTime 方法中的前置代码（记录开始时间）
3. 调用 proceed() 执行原始目标方法
4. 原始方法执行完毕后，执行后置代码（记录结束时间、计算耗时）
5. 返回结果给调用者

---

优势

- 解耦：耗时统计代码与业务逻辑分离
- 复用：一个切面可以应用于多个方法
- 非侵入：不需要修改原始业务代码

## 核心概念

- 连接点：JoinPoint，可以被AOP控制的方法（暗含方法执行时的相关信息)
- 通知：Advice，指哪些重复的逻辑，也就是共性功能（最终体现为一个方法)
- 切入点：Pointcut，匹配连接点的条件，通知仅会在切入点方法执行时被应用
- 切面：Aspect，描述通知与切入点的对应关系（通知+切入点）
- 目标对象：Target，通知所应用的对象

## 通知

### 五种通知类型

| 通知类型<br> | 注解<br> | 执行时机<br> |
| --- | --- | --- |
| **环绕通知**<br> | `@Around`<br> | 在目标方法前、后都执行<br> |
| **前置通知**<br> | `@Before`<br> | 在目标方法前执行<br> |
| **后置通知**<br> | `@After`<br> | 在目标方法后执行，无论是否有异常都会执行<br> |
| **返回后通知**<br> | `@AfterReturning`<br> | 在目标方法后执行，有异常不会执行<br> |
| **异常后通知**<br> | `@AfterThrowing`<br> | 发生异常后执行<br> |

---

- 执行顺序

@Before
↓
@Around（前半部分）
↓
目标方法执行
↓
@Around（后半部分）
↓
@AfterReturning（正常返回时）或 @AfterThrowing（异常时）
↓
@After（最终执行）

---

- 注意事项

| 注意点<br> | 说明<br> |
| --- | --- |
| **@Around 需手动调用**<br> | `@Around` 环绕通知需要自己调用 `ProceedingJoinPoint.proceed()` 来让原始方法执行，其他通知不需要考虑目标方法执行<br> |
| **@Around 返回值**<br> | `@Around` 环绕通知方法的返回值，**必须指定为 Object**，用来接收原始方法的返回值并返回给调用者<br> |

### @PointCut 注解

- 作用
将公共的切点表达式抽取出来，需要用到时引用该切点表达式即可，提高代码复用性。

---

- 使用示例

```java
@Aspect
@Component
public class TimeAspect {

    // 抽取公共切点表达式
    @Pointcut("execution(* com.itheima.service.impl.DeptServiceImpl.*(..))")
    public void pt() {
        // 方法体为空，仅作为切点表达式的载体
    }

    // 引用切点表达式
    @Around("pt()")
    public Object recordTime(ProceedingJoinPoint joinPoint) throws Throwable {
        long begin = System.currentTimeMillis();
        Object result = joinPoint.proceed();
        long end = System.currentTimeMillis();
        log.info(joinPoint.getSignature() + "执行耗时：" + (end - begin) + "ms");
        return result;
    }
}
```

---

- 访问权限说明

private：仅能在当前切面类中引用该表达式
public：在其他外部的切面类中也可以引用该表达式

---

优点

- 代码复用：避免多个通知方法重复写相同的切点表达式
- 便于维护：修改切点表达式时，只需修改一处
- 提高可读性：切点表达式有明确的命名，语义更清晰

### 通知顺序

当有多个切面的切入点都匹配到了目标方法，目标方法运行时，多个通知方法都会被执行。

- 执行顺序
  1. 不同切面类中，默认按照切面类的类名字母排序:
     - 目标方法前的通知方法：字母排名靠前的先执行
     - 目标方法后的通知方法：字母排名靠前的后执行
  2. 用 `@Order(数字)` 加在切面类上来控制顺序
     - 目标方法前的通知方法：数字小的先执行
     - 目标方法后的通知方法：数字小的后执行

### 切入点表达式

- 什么是切入点表达式？
  - **切入点表达式**：描述切入点方法的一种表达式
  - **作用**：主要用来决定项目中的哪些方法需要加入通知

- 常见形式

| 形式<br> | 说明<br> |
| --- | --- |
| **execution(……)**<br> | 根据方法的签名来匹配<br> |
| **@annotation(……)**<br> | 根据注解匹配<br> |

---

#### execution 表达式

- 语法格式

```
execution(访问修饰符? 返回值 包名.类名.?方法名(方法参数) throws 异常?)
```

- 语法说明

| 部分<br> | 说明<br> |
| --- | --- |
| **访问修饰符**<br> | 可省略（如：public、protected）<br> |
| **返回值**<br> | 必填，可使用 `*` 表示任意返回值<br> |
| **包名.类名**<br> | 可省略，可使用 `*` 通配<br> |
| **方法名**<br> | 必填，可使用 `*` 通配<br> |
| **方法参数**<br> | 必填，可使用 `..` 表示任意参数<br> |
| **throws 异常**<br> | 可省略（方法上声明抛出的异常）<br> |

- 注意事项
根据业务需要，可以使用且（&&）、或(||)、非（!）来组合比较复杂的切入点表达式。

- 示例

```java
@Before("execution(public void com.itheima.service.impl.DeptServiceImpl.delete(java.lang.Integer))")
public void before(JoinPoint joinPoint) {
    // 代码块
}
```

- 书写建议
  - 所有业务方法名在命名时尽量规范，方便切入点表达式快速匹配。如：查询类方法都是 find 开头，更新类方法都是 update 开头。
  - 描述切入点方法通常基于接口描述，而不是直接描述实现类，增强拓展性。
  - 在满足业务需要的前提下，尽量缩小切入点的匹配范围。如：包名匹配尽量不使用 `..`，使用 `*` 匹配单个包。

---

#### @annotation 表达式

语法格式

```java
@annotation(注解的全限定名)
```

说明

- 根据方法上标注的注解来匹配
- 只要方法上标注了指定注解，就会被匹配

示例

```java
@Before("@annotation(com.itheima.anno.Log)")
public void before() {
    // 代码块
}
```

---

两种表达式对比

| 对比项<br> | execution<br> | @annotation<br> |
| --- | --- | --- |
| **匹配方式**<br> | 根据方法签名匹配<br> | 根据注解匹配<br> |
| **灵活性**<br> | 精确匹配方法签名<br> | 只需标注注解即可<br> |
| **适用场景**<br> | 需要精确控制特定方法<br> | 需要统一处理标注了某注解的方法<br> |
| **耦合度**<br> | 与包名、类名、方法名耦合<br> | 与注解耦合，更灵活<br> |

---

execution 通配符

| 通配符<br> | 含义<br> | 示例<br> |
| --- | --- | --- |
| `*`<br> | 匹配任意字符（单个）<br> | `execution(* com.*.*.*(..))`<br> |
| `..`<br> | 匹配任意多层包路径或任意参数<br> | `execution(* com..*.*(..))`<br> |
| `+`<br> | 匹配子类<br> | `execution(* com.itheima.service.DeptService+.*(..))`<br> |

## 连接点（JoinPoint）

在Spring中用 `JoinPoint` 抽象了连接点，用它可以获得方法执行时的相关信息，如目标类名、方法名、方法参数等。

---

- JoinPoint 与 ProceedingJoinPoint 的区别

| 类型<br> | 适用通知<br> | 特点<br> |
| --- | --- | --- |
| **JoinPoint**<br> | @Before、@After、@AfterReturning、@AfterThrowing<br> | 获取方法信息，不能执行原始方法<br> |
| **ProceedingJoinPoint**<br> | @Around<br> | 获取方法信息，**可以执行原始方法**（`proceed()`）<br> |

> ProceedingJoinPoint 是 JoinPoint 的子类型

---

- 代码示例

```java
@Around("execution(* com.itheima.service.DepartmentService.*(..))")
public Object around(ProceedingJoinPoint joinPoint) throws Throwable {
    
    // 1. 获取目标类名
    String className = joinPoint.getTarget().getClass().getName();
    
    // 2. 获取目标方法签名
    Signature signature = joinPoint.getSignature();
    
    // 3. 获取目标方法名
    String methodName = joinPoint.getSignature().getName();
    
    // 4. 获取目标方法参数
    Object[] args = joinPoint.getArgs();
    
    // 5. 执行原始方法，获取返回值（环绕通知特有）
    Object result = joinPoint.proceed();
    
    // 6. 返回结果
    return result;
}
```

---

常用方法说明

| 方法<br> | 作用<br> |
| --- | --- |
| `getTarget().getClass().getName()`<br> | 获取目标类名<br> |
| `getSignature()`<br> | 获取方法签名（包含类名、方法名）<br> |
| `getSignature().getName()`<br> | 获取方法名<br> |
| `getArgs()`<br> | 获取方法参数数组<br> |
| `proceed()`<br> | **执行原始方法**（仅 ProceedingJoinPoint 可用）<br> |

---

其他通知中使用 JoinPoint

```java
@Before("execution(* com.itheima.service.*.*(..))")
public void before(JoinPoint joinPoint) {
    String methodName = joinPoint.getSignature().getName();
    Object[] args = joinPoint.getArgs();
    log.info("前置通知 - 方法：{}，参数：{}", methodName, args);
    // 注意：不能调用 proceed()
}
```

---

- 总结
  - ProceedingJoinPoint 是 JoinPoint 的子接口
  - @Around 通知必须使用 ProceedingJoinPoint，因为需要调用 proceed() 执行原始方法
  - 其他通知类型使用 JoinPoint，只能获取信息，不能执行原始方法
  - 通过连接点可以获取类名、方法名、参数等信息，实现灵活的日志记录、权限校验等功能

# Web 总结

![](/images/feishu/QZ7ebGOrzo6BNWxpIHDcSWSv.png)

![](/images/feishu/VYNmbETB6oy0MbxSlnpc6o8X.png)

![](/images/feishu/EluzbHeCyoKMHqxbQ7rcBEMA.png)
