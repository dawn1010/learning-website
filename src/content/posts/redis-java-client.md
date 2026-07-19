---
title: "Redis Java 客户端实践"
date: 2026-07-19
tags: ["探探店项目"]
summary: "/images/feishu/CjUwbYPrjoFOvRxqMCNcGdAr.png 官网地址：https://github.com/redis/jedis plaintext <dependency <groupIdredis.clie"
draft: false
---

![](/images/feishu/CjUwbYPrjoFOvRxqMCNcGdAr.png)



# Jedis



官网地址：https://github.com/redis/jedis



## 引入依赖



```plaintext
<dependency>
    <groupId>redis.clients</groupId>
    <artifactId>jedis</artifactId>
    <version>3.7.0</version>
</dependency>
```



## 建立连接

```yaml
private Jedis jedis;

@BeforeEach
void setUp() {
    // 建立连接
    jedis = new Jedis("192.168.150.101", 6379);
    // 设置密码
    jedis.auth("123321");
    // 选择库
    jedis.select(0);
}
```

## 测试 String



```yaml
@Test
void testString() {
    // 插入数据，方法名称为 redis 命令名称，非常简单
    String result = jedis.set("name", "张三");
    System.out.println("result = " + result);
    // 获取数据
    String name = jedis.get("name");
    System.out.println("name = " + name);
}
```



## 释放资源

```yaml
@AfterEach
void tearDown() {
    // 释放资源
    if (jedis != null) {
        jedis.close();
    }
}
```

说明：上述代码使用了 JUnit 单元测试，@BeforeEach 和 @AfterEach 注解分别用于初始化和释放资源，类似于面向切面编程的思想。



# Jedis 连接池



Jedis 本身是**线程不安全**的，并且频繁创建和销毁连接会有性能损耗，因此推荐使用 **Jedis 连接池** 代替直接创建 Jedis 对象的方式。



## 连接池配置代码



```yaml
public class JedisConnectionFactory {
    private static final JedisPool jedisPool;

    static {
        JedisPoolConfig jedisPoolConfig = new JedisPoolConfig();
        // 最大连接数
        jedisPoolConfig.setMaxTotal(8);
        // 最大空闲连接数
        jedisPoolConfig.setMaxIdle(8);
        // 最小空闲连接数
        jedisPoolConfig.setMinIdle(0);
        // 设置最长等待时间，单位 ms
        jedisPoolConfig.setMaxWaitMillis(200);

        jedisPool = new JedisPool(jedisPoolConfig,
                "192.168.150.101",  // Redis 服务器地址
                6379,               // 端口
                1000,               // 连接超时时间
                "123321");          // 密码
    }

    public static Jedis getJedis() {
        return jedisPool.getResource();
    }
}
```

# SpringDataRedis 



SpringData 是 Spring 中数据操作的模块，包含对各种数据库的集成，其中对 Redis 的集成模块就叫做 **SpringDataRedis**。



官网地址：https://spring.io/projects/spring-data-redis



## 特性



- 提供了对不同 Redis 客户端的整合（Lettuce 和 Jedis）
- 提供了 **RedisTemplate** 统一 API 来操作 Redis
- 支持 Redis 的发布订阅模型
- 支持 Redis 哨兵和 Redis 集群
- 支持基于 Lettuce 的响应式编程
- 支持基于 JDK、JSON、字符串、Spring 对象的数据序列化及反序列化
- 支持基于 Redis 的 JDK Collection 实现


![](/images/feishu/CEpubWdRgogRbFx2QsdcMWR4.png)

## SpringDataRedis 快速入门



SpringBoot 已经提供了对 SpringDataRedis 的支持，使用非常简单。



### 引入依赖



```plaintext
<!-- Redis 依赖 -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>

<!-- 连接池依赖 -->
<dependency>
    <groupId>org.apache.commons</groupId>
    <artifactId>commons-pool2</artifactId>
</dependency>
```

###  配置文件



```objective-c
spring:
  redis:
    host: 192.168.150.101
    port: 6379
    password: 123321
    lettuce:
      pool:
        max-active: 8   # 最大连接数
        max-idle: 8     # 最大空闲连接数
        min-idle: 0     # 最小空闲连接数
        max-wait: 100   # 连接等待时间（毫秒）
```

### 注入 RedisTemplate



```yaml
@Autowired
private RedisTemplate redisTemplate;
```



### 编写测试

```yaml
@SpringBootTest
public class RedisTest {

    @Autowired
    private RedisTemplate redisTemplate;

    @Test
    void testString() {
        // 插入一条 string 类型数据
        redisTemplate.opsForValue().set("name", "李四");
        // 获取数据
        Object name = redisTemplate.opsForValue().get("name");
        System.out.println(name);
    }
}
```

## SpringDataRedis 的序列化方式 - 

### `RedisTemplate`



`RedisTemplate` 可以接收任意 `Object` 作为值写入 Redis，只不过写入前会把 `Object` 序列化为字节形式，**默认采用 JDK 序列化**，得到的结果如下：

\xAC\xED\x00\x05t\x00\x04name



**缺点**



我们可以自定义 `RedisTemplate` 的序列化方式，代码如下：



```yaml
@Bean
public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory redisConnectionFactory) throws UnknownHostException {
    // 创建 template
    RedisTemplate<String, Object> redisTemplate = new RedisTemplate<>();
    // 设置连接工厂
    redisTemplate.setConnectionFactory(redisConnectionFactory);
    // 设置序列化工具
    GenericJackson2JsonRedisSerializer jsonRedisSerializer = new GenericJackson2JsonRedisSerializer();
    // key 和 hashKey 采用 string 序列化
    redisTemplate.setKeySerializer(RedisSerializer.string());
    redisTemplate.setHashKeySerializer(RedisSerializer.string());
    // value 和 hashValue 采用 JSON 序列化
    redisTemplate.setValueSerializer(jsonRedisSerializer);
    redisTemplate.setHashValueSerializer(jsonRedisSerializer);
    return redisTemplate;
}
```







尽管 JSON 的序列化方式可以满足我们的需求，但依然存在一些问题。

为了在反序列化时知道对象的类型，JSON 序列化器会将类的 class 类型写入 JSON 结果中并存入 Redis，这会带来**额外的内存开销**。

![](/images/feishu/HVbcbXM7moyOlRxcmRBce9me.png)



> 为了解决这一问题，Spring 提供了 `StringRedisTemplate`，它默认使用 String 序列化方式，更加轻量高效。
>
>


### StringRedisTemplate



Spring 默认提供了一个 `StringRedisTemplate` 类，它的 key 和 value 的序列化方式默认就是 String 方式，省去了我们自定义 `RedisTemplate` 的过程。



#### 使用示例



```yaml
@Autowired
private StringRedisTemplate stringRedisTemplate;

// JSON 工具
private static final ObjectMapper mapper = new ObjectMapper();

@Test
void testStringTemplate() throws JsonProcessingException {
    // 准备对象
    User user = new User("虎哥", 18);
    // 手动序列化
    String json = mapper.writeValueAsString(user);
    // 写入一条数据到 redis
    stringRedisTemplate.opsForValue().set("user:200", json);

    // 读取数据
    String val = stringRedisTemplate.opsForValue().get("user:200");
    // 反序列化
    User user1 = mapper.readValue(val, User.class);
    System.out.println("user1 = " + user1);
}
```



使用时需要手动进行 JSON 序列化和反序列化操作。



