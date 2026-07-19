---
title: "探探店 - 商户查询缓存策略"
date: 2026-07-19
tags: ["探探店项目"]
summary: "什么是缓存? 就像自行车,越野车的避震器 系统也需要\"避震器\",防止过高的数据访问猛冲系统,导致其操作线程无法及时处理信息而瘫痪; 缓存Cache,就是数据交换的缓冲区,俗称的缓存就是缓冲区内的数据,一般从数据库中获取,存储于本地代码例如:"
draft: false
---

**什么是缓存?**

就像自行车,越野车的避震器!

系统也需要"避震器",防止过高的数据访问猛冲系统,导致其操作线程无法及时处理信息而瘫痪;

**缓存(**Cache),就是数据交换的**缓冲区**,俗称的缓存就是**缓冲区内的数据**,一般从数据库中获取,存储于本地代码(例如:



```yaml
例1:Static final ConcurrentHashMap<K,V> map = new ConcurrentHashMap<>(); 本地用于高并发

例2:static final Cache<K,V> USER_CACHE = CacheBuilder.newBuilder().build(); 用于redis等缓存

例3:Static final Map<K,V> map =  new HashMap(); 本地缓存
```



由于其被**Static**修饰,所以随着类的加载而被加载到**内存之中**,作为本地缓存,由于其又被**final**修饰,所以其引用(例3:map)和对象(例3:new HashMap())之间的关系是固定的,不能改变,因此不用担心赋值(=)导致缓存失效;



**为什么要使用缓存**

**速度快,好用**

缓存数据存储于代码中,而代码运行在内存中,内存的读写性能远高于磁盘,缓存可以大大降低**用户访问并发量带来的**服务器读写压力

![](/images/feishu/A7FlbACcKoITuAxUyHNcjj7G.png)



# ** 如何使用缓存**

实际开发中,会构筑多级缓存来使系统运行速度进一步提升,例如:本地缓存与redis中的缓存并发使用、

![](/images/feishu/Jq7tbqdt2oyovGx0towcGAGs.png)

**浏览器缓存**：主要是存在于浏览器端的缓存



**应用层缓存：**可以分为tomcat本地缓存，或者是使用redis作为缓存



**数据库缓存：**在数据库中有一片空间是 buffer pool，增改查数据都会先加载到mysql的缓存中



**CPU缓存：**当代计算机最大的问题是 cpu性能提升了，但内存读写速度没有跟上，所以为了适应当下的情况，增加了cpu的L1，L2，L3级的缓存



## **添加商户缓存**

![](/images/feishu/HqA5bVvlBorpAdxM6ylcI5nG.png)



> Ctrl + i / alt + enter ： 快捷实现类
>
> ctrl + alt + b ：找到实现类
>
>


```java
@Service
public class ShopServiceImpl extends ServiceImpl<ShopMapper, Shop> implements IShopService {
    @Resource
    private StringRedisTemplate stringRedisTemplate;

    @Override
    public Result queryById(Long id) {
        //1. 从redis查询商铺缓存
        String shopJson = stringRedisTemplate.opsForValue().get(*CACHE_SHOP_KEY *+ id);

        //2. 判断是否存在
        if(StrUtil.*isNotBlank*(shopJson)){
            //3. 存在 则直接返回
            Shop shop = JSONUtil.*toBean*(shopJson, Shop.class);
            return Result.*ok*(shop);
        }
        //4. 不存在 ，根据id查询数据库
        Shop shop = getById(id);
        //5.不存在 返回错误
        if(shop == null){
            return Result.*fail*("店铺不存在");
        }
        //6。 存在 写入redis
        stringRedisTemplate.opsForValue().set(*CACHE_SHOP_KEY *+ id, JSONUtil.*toJsonStr*(shop));
        //7. 返回
        return Result.*ok*(shop);
    }
}
```

## 添加商户类型缓存

> service/impl/ShopTypeServiceImpl.java 
>
>
```pascal
@Service
public class ShopTypeServiceImpl extends ServiceImpl<ShopTypeMapper, ShopType> implements IShopTypeService {

    @Autowired
    private StringRedisTemplate redisTemplate;

    @Override
    public Result queryList() {
        //使用list取 [0 -1] 代表全部
        //从redis中查询所有分类
        List<String> shopTypeList = redisTemplate.opsForList().range(*SHOP_LIST_KEY*, 0, -1);
        if (CollectionUtil.*isNotEmpty*(shopTypeList)) {
            //shopTypeList.get(0) 其实是获取了整个List集合里的元素,0是第0个key
            //查询到，直接返回
            List<ShopType> types = JSONUtil.*toList*(shopTypeList.get(0), ShopType.class);
            return Result.*ok*(types);
        }
 
/*        //使用string 取
        String shopType = redisTemplate.opsForValue().get(SHOP_LIST_KEY);
        if (!StrUtil.isEmpty(shopType)){
            List<ShopType> types= JSONUtil.toList(shopType, ShopType.class);
            return Result.ok(types);
        }*/

        //redis中没有，查询数据库
        List<ShopType> typeList = query().orderByAsc("sort").list();
        //数据库中没有，报错
        if (CollectionUtil.*isEmpty*(typeList)) {
            return Result.*fail*("列表信息不存在");
        }

        //list 存
        //数据库中有，存到redis，注意存的位置和上面取的位置一致。
        String jsonStr = JSONUtil.*toJsonStr*(typeList);
        redisTemplate.opsForList().leftPushAll(*SHOP_LIST_KEY*, jsonStr);
        return Result.*ok*(typeList);
 
/*        //string 存
        redisTemplate.opsForValue().set(SHOP_LIST_KEY,JSONUtil.toJsonStr(typeList);*/
    }
}
```



# ** 缓存更新策略**

![](/images/feishu/YnP6bMsygoQkGZxxzOucVgqT.png)

**内存淘汰：**redis自动进行，当redis内存达到设定的max-memery的时候，会自动触发淘汰机制，淘汰掉一些不重要的数据(可以自己设置策略方式)

**超时剔除：**当给redis设置了过期时间ttl之后，redis会将超时的数据进行删除，方便继续使用缓存

**主动更新：**可以手动调用方法把缓存删掉，通常用于解决缓存和数据库不一致问题



**业务场景:**

低一致性需求：使用内存淘汰机制。例如店铺类型的查询缓存

高一致性需求：主动更新，并以超时剔除作为兜底方案。例如店铺详情查询的缓存



## **数据库缓存不一致解决方案：**

- 三种方案:
![](/images/feishu/NejMb4iT2oBBn6xdPgocHdZ3.png)

**Cache Aside Pattern 人工编码方式**：

缓存调用者在更新完数据库后再去更新缓存，也称之为双写方案



**Read/Write Through Pattern :** 

由系统本身完成，数据库与缓存的问题交由系统本身去处理



**Write Behind Caching Pattern **：

调用者只操作缓存，其他线程去异步处理数据库，实现最终一致



综合考虑使用方案一



**操作缓存和数据库时有三个问题需要考虑：**



如果采用第一个方案，假设每次操作数据库后，都操作缓存，但是中间如果没有查询，那么这个更新动作实际上只有最后一次生效，中间的更新动作意义并不大，我们可以把缓存删除，等待再次查询时，将缓存中的数据加载出来



- 删除缓存还是更新缓存？
  - 更新缓存：每次更新数据库都更新缓存，无效写操作较多 X
  - 删除缓存：更新数据库时让缓存失效，查询时再更新缓存 选这个
- 如何保证缓存与数据库的操作的同时成功或失败？
  - 单体系统，将缓存与数据库操作放在一个事务
  - 分布式系统，利用TCC等分布式事务方案


- 先操作缓存还是先操作数据库？
![](/images/feishu/E25Abju1moOBjYxs94bcJ97b.png)

应当先操作数据库，再删除缓存。原因在于，如果选择第一种方案，在两个线程并发来访问时，假设线程1先来，先把缓存删了，此时线程2过来，查询缓存数据并不存在，此时写入缓存，线程1再执行更新动作时，实际上写入的就是旧的数据，新的数据被旧数据覆盖了。

  - 先删除缓存，再操作数据库
  - 先操作数据库，再删除缓存


## **实现商铺和缓存与数据库双写一致**



核心思路如下：

修改ShopController中的业务逻辑，满足下面的需求：

> ctrl + alt 点击进入实现类
>
>
**修改重点代码1**：修改**ShopServiceImpl**的queryById方法



**设置redis缓存时添加过期时间**



```xml
//6。 存在 写入redis
stringRedisTemplate.opsForValue().set(*CACHE_SHOP_KEY *+ id, JSONUtil.*toJsonStr*(shop),*CACHE_SHOP_TTL*, TimeUnit.*MINUTES*);
```



**修改重点代码2**



代码分析：我们确定了采用删除策略来解决双写问题，当我们修改了数据之后，把缓存中的数据进行删除，查询时发现缓存中没有数据，则会从mysql中加载最新的数据，从而避免数据库和缓存不一致的问题



```yaml
@Override
@Transactional //事务
public Result pudate(Shop shop) {
    Long id = shop.getId();
    if (id==null){
        return Result.*fail*("店铺id不能为空");
    }
    //1. 更新数据库
    updateById(shop);
    //2. 删除缓存
    stringRedisTemplate.delete(*CACHE_SHOP_KEY *+id);

    return Result.*ok*();
}
```

# ** 缓存穿透**

**缓存穿透 **：缓存穿透是指客户端请求的数据在缓存中和数据库中都不存在，这样缓存永远不会生效，这些请求都会打到数据库。



## 常见的解决方案有两种

- 缓存空对象
**缓存空对象思路分析：**当客户端访问不存在的数据时，先请求redis，但是此时redis中没有数据，此时会访问到数据库，但是数据库中也没有数据，这个数据穿透了缓存，直击数据库。数据库能够承载的并发不如redis这么高。简单的解决方案是这个数据在数据库中不存在，也把这个数据存入到redis中去，下次用户访问这个不存在的数据，在redis中也能找到这个数据

![](/images/feishu/P5fSbpZsfodwm9xSJdhcpiZu.png)

  - 优点：实现简单，维护方便
  - 缺点：
    - 额外的内存消耗
    - 可能造成短期的不一致
- 布隆过滤
**布隆过滤：**布隆过滤器其实采用的是哈希思想来解决这个问题，通过一个庞大的二进制数组，走哈希思想去判断当前这个要查询的这个数据是否存在，如果布隆过滤器判断存在，则放行，这个请求会去访问redis，哪怕此时redis中的数据过期了，但是数据库中一定存在这个数据，在数据库中查询出来这个数据后，再将其放入到redis中，假设布隆过滤器判断这个数据不存在，则直接返回

![](/images/feishu/SILabTpqeoiUBmxV4mIcw1vO.png)

  - 优点：内存占用较少，没有多余key
  - 缺点：
    - 实现复杂
    - 存在误判可能
误判原因在于：布隆过滤器走的是哈希思想，只要哈希思想，就可能存在哈希冲突



## **编码解决商品查询的缓存穿透问题：**



核心思路如下：



在原来的逻辑中，我们如果发现这个数据在mysql中不存在，直接就返回404了，这样是会存在缓存穿透问题的



现在的逻辑中：如果这个数据不存在，不会返回404 ，还是会把这个数据写入到Redis中，并且将value设置为空，当再次发起查询时，如果发现命中之后，判断这个value是否是null，如果是null，则是之前写入的数据，证明是缓存穿透数据，如果不是，则直接返回数据。

![](/images/feishu/HkPybeSpmoepCSxNqUacPofc.png)

```pascal
@Override
public Result queryById(Long id) {
    //1. 从redis查询商铺缓存
    String shopJson = stringRedisTemplate.opsForValue().get(*CACHE_SHOP_KEY *+ id);

    //2. 判断是否存在
    if(StrUtil.*isNotBlank*(shopJson)){
        //3. 存在 则直接返回
        Shop shop = JSONUtil.*toBean*(shopJson, Shop.class);
        return Result.*ok*(shop);
    }
    //判断命中的是否是空值
    if( shopJson != null){
        return Result.*fail*("店铺信息不存在！");
    }
    //4. 不存在 ，根据id查询数据库
    Shop shop = getById(id);
    //5.不存在 返回错误
    if(shop == null){
        //将空值写入redis并返回错误信息
        stringRedisTemplate.opsForValue().set(*CACHE_SHOP_KEY *+ id, "",*CACHE_NULL_TTL*, TimeUnit.*MINUTES*);
        return Result.*fail*("店铺不存在");
    }
    //6。 存在 写入redis
    stringRedisTemplate.opsForValue().set(*CACHE_SHOP_KEY *+ id, JSONUtil.*toJsonStr*(shop),*CACHE_SHOP_TTL*, TimeUnit.*MINUTES*);
    //7. 返回
    return Result.*ok*(shop);
}
```

> StrUtil.*isNotBlank中*
>
> null  ""  \t\n等皆返回false
>
>
## **小总结：**



缓存穿透产生的原因是什么？

- 用户请求的数据在缓存中和数据库中都不存在，不断发起这样的请求，给数据库带来巨大压力


缓存穿透的解决方案有哪些？

- 缓存null值
- 布隆过滤
- 增强id的复杂度，避免被猜测id规律
- 做好数据的基础格式校验
- 加强用户权限校验
- 做好热点参数的限流
# **缓存雪崩**

缓存雪崩是指在同一时段大量的缓存key同时失效或者Redis服务宕机，导致大量请求到达数据库，带来巨大压力。



**解决方案：**

- 给不同的Key的TTL添加随机值
- 利用Redis集群提高服务的可用性
- 给缓存业务添加降级限流策略
- 给业务添加多级缓存


# **缓存击穿**

缓存击穿问题也叫热点Key问题，是一个被**高并发访问**并且**缓存重建业务较复杂**的key突然失效了，无数的请求访问会在瞬间给数据库带来巨大的冲击。



**解决方案有两种**：

- 互斥锁
- 逻辑过期
逻辑分析：假设线程1在查询缓存之后，本来应该去查询数据库，然后把这个数据重新加载到缓存的，此时只要线程1走完这个逻辑，其他线程就都能从缓存中加载这些数据了。但是假设在线程1没有走完的时候，后续的线程2，线程3，线程4同时过来访问当前这个方法， 那么这些线程都不能从缓存中查询到数据，那么就会同一时刻来访问查询缓存，都没查到，接着同一时间去访问数据库，同时的去执行数据库代码，对数据库访问压力过大

![](/images/feishu/NhXNb7g3uoRYZ2xDMVOcZbfl.png)



**方案一、使用锁来解决：**

因为锁能实现互斥性。假设线程过来，只能一个一个的来访问数据库，从而避免对于数据库访问压力过大，但这也会影响查询的性能，因为此时会让查询的性能从并行变成了串行，我们可以采用tryLock方**法 + double check来解决这样的问题。**

![](/images/feishu/EfMIbMN7coYtZnxbPIdc0GmH.png)

**方案二、逻辑过期方案**

之所以会出现这个缓存击穿问题，主要原因是在于我们对key设置了过期时间，假设我们不设置过期时间，其实就不会有缓存击穿的问题，但是不设置过期时间，这样数据不就一直占用我们内存了吗，我们可以采用逻辑过期方案。



我们把过期时间设置在 redis的value中，注意：这个过期时间并不会直接作用于redis，而是我们后续通过逻辑去处理。假设线程1去查询缓存，然后从value中判断出来当前的数据已经过期了，此时线程1去获得互斥锁，那么其他线程会进行阻塞，获得了锁的线程他会开启一个 线程去进行 以前的重构数据的逻辑，直到新开的线程完成这个逻辑后，才释放锁， 而线程1直接进行返回，假设现在线程3过来访问，由于线程线程2持有着锁，所以线程3无法获得锁，线程3也直接返回数据，只有等到新开的线程2把重建数据构建完后，其他线程才能走返回正确的数据。



这种方案巧妙在于，异步的构建缓存，

缺点在于在构建完缓存之前，返回的都是脏数据。

![](/images/feishu/InRkb8X6Joo6YKxk6vvceR1T.png)



**对比**

## **利用互斥锁解决缓存击穿问题**

![](/images/feishu/IngybDC7KobuFxx3aQfclomY.png)

核心思路：相较于原来从缓存中查询不到数据后直接查询数据库而言，现在的方案是 进行查询之后，如果从缓存没有查询到数据，则进行互斥锁的获取，获取互斥锁后，判断是否获得到了锁，如果没有获得到，则休眠，过一会再进行尝试，直到获取到锁为止，才能进行查询

如果获取到了锁的线程，再去进行查询，查询后将数据写入redis，再释放锁，返回数据，利用互斥锁就能保证只有一个线程去执行操作数据库的逻辑，防止缓存击穿



**操作锁的代码：**



核心思路就是利用redis的setnx方法来表示获取锁，该方法含义是redis中如果没有这个key，则插入成功，返回1，在stringRedisTemplate中返回true，  如果有这个key则插入失败，则返回0，在stringRedisTemplate返回false，我们可以通过true，或者是false，来表示是否有线程成功插入key，成功插入的key的线程我们认为他就是获得到锁的线程。



```yaml

private boolean tryLock(String key) {
    Boolean flag = stringRedisTemplate.opsForValue().setIfAbsent(key, "1", 10, TimeUnit.SECONDS);
    return BooleanUtil.isTrue(flag);
}

private void unlock(String key) {
    stringRedisTemplate.delete(key);
}
```



**操作代码：**

等待后递归

![](/images/feishu/O2tabNJeJoxsxAx6JSlcb3Tc.png)

```yaml
 public Shop queryWithMutex(Long id)  {
        String key = CACHE_SHOP_KEY + id;
        // 1、从redis中查询商铺缓存
        String shopJson = stringRedisTemplate.opsForValue().get("key");
        // 2、判断是否存在
        if (StrUtil.isNotBlank(shopJson)) {
            // 存在,直接返回
            return JSONUtil.toBean(shopJson, Shop.class);
        }
        //判断命中的值是否是空值
        if (shopJson != null) {
            //返回一个错误信息
            return null;
        }
        // 4.实现缓存重构
        //4.1 获取互斥锁
        String lockKey = "lock:shop:" + id;
        Shop shop = null;
        try {
            boolean isLock = tryLock(lockKey);
            // 4.2 判断否获取成功
            if(!isLock){
                //4.3 失败，则休眠重试
                Thread.sleep(50);
                return queryWithMutex(id);
            }
            //4.4 成功，根据id查询数据库
             shop = getById(id);
            // 5.不存在，返回错误
            if(shop == null){
                 //将空值写入redis
                stringRedisTemplate.opsForValue().set(key,"",CACHE_NULL_TTL,TimeUnit.MINUTES);
                //返回错误信息
                return null;
            }
            //6.写入redis
            stringRedisTemplate.opsForValue().set(key,JSONUtil.toJsonStr(shop),CACHE_NULL_TTL,TimeUnit.MINUTES);

        }catch (Exception e){
            throw new RuntimeException(e);
        }
        finally {
            //7.释放互斥锁
            unlock(lockKey);
        }
        return shop;
    }
```



> JMeter可以用来做高并发测试
>
>
## **利用逻辑过期解决缓存击穿问题**

**需求：修改根据id查询商铺的业务，基于逻辑过期方式来解决缓存击穿问题**

思路分析：当用户开始查询redis时，判断是否命中，如果没有命中则直接返回空数据，不查询数据库，而一旦命中后，将value取出，判断value中的过期时间是否满足，如果没有过期，则直接返回redis中的数据，如果过期，则在开启独立线程后直接返回之前的数据，独立线程去重构数据，重构完成后释放互斥锁。

![](/images/feishu/UOaYbO5rAouC7NxzpBAcraa5.png)

**步骤一、**

新建一个实体类，对原来代码没有侵入性。

```java
@Data
public class RedisData {
    private LocalDateTime expireTime;
    private Object data;
}
```

**步骤二、**

在**ShopServiceImpl** 新增此方法，利用单元测试进行缓存预热

![](/images/feishu/GSNybUpFvoqJxSxpJF4cmQDZ.png)

**在测试类中**

![](/images/feishu/QeVpbHT6Go4Q4jxwmqkcBDTX.png)

```yaml
public void saveShop2Redis(Long id, Long expireSeconds) {
    // 1. 查询店铺数据
    Shop shop = getById(id);
    
    // 2. 封装逻辑过期时间
    RedisData redisData = new RedisData();
    redisData.setData(shop);
    redisData.setExpireTime(LocalDateTime.now().plusSeconds(expireSeconds));
    
    // 3. 写入Redis
    stringRedisTemplate.opsForValue().set(CACHE_SHOP_KEY + id, JSONUtil.toJsonStr(redisData));
}
```

**步骤三：正式代码**



**ShopServiceImpl**



```yaml
//线程池
private static final ExecutorService CACHE_REBUILD_EXECUTOR = Executors.newFixedThreadPool(10);
public Shop queryWithLogicalExpire( Long id ) {
    String key = CACHE_SHOP_KEY + id;
    // 1.从redis查询商铺缓存
    String json = stringRedisTemplate.opsForValue().get(key);
    // 2.判断是否存在
    if (StrUtil.isBlank(json)) {
        // 3.存在，直接返回
        return null;
    }
    // 4.命中，需要先把json反序列化为对象
    RedisData redisData = JSONUtil.toBean(json, RedisData.class);
    Shop shop = JSONUtil.toBean((JSONObject) redisData.getData(), Shop.class);
    LocalDateTime expireTime = redisData.getExpireTime();
    // 5.判断是否过期
    if(expireTime.isAfter(LocalDateTime.now())) {
        // 5.1.未过期，直接返回店铺信息
        return shop;
    }
    // 5.2.已过期，需要缓存重建
    // 6.缓存重建
    // 6.1.获取互斥锁
    String lockKey = LOCK_SHOP_KEY + id;
    boolean isLock = tryLock(lockKey);
    // 6.2.判断是否获取锁成功
    if (isLock){
        CACHE_REBUILD_EXECUTOR.submit( ()->{

            try{
                //重建缓存
                this.saveShop2Redis(id,20L);
            }catch (Exception e){
                throw new RuntimeException(e);
            }finally {
                unlock(lockKey);
            }
        });
    }
    // 6.4.返回过期的商铺信息
    return shop;
}
```



## **封装Redis工具类**

基于StringRedisTemplate封装一个缓存工具类，满足下列需求：

- 方法1：将任意Java对象序列化为json并存储在string类型的key中，并且可以设置TTL过期时间
- 方法2：将任意Java对象序列化为json并存储在string类型的key中，并且可以设置逻辑过期时间，用于处理缓存击穿问题
- 方法3：根据指定的key查询缓存，并反序列化为指定类型，利用缓存空值的方式解决缓存穿透问题
- 方法4：根据指定的key查询缓存，并反序列化为指定类型，需要利用逻辑过期解决缓存击穿问题


将逻辑进行封装

```yaml
@Slf4j
@Component
public class CacheClient {

    private final StringRedisTemplate stringRedisTemplate;

    private static final ExecutorService CACHE_REBUILD_EXECUTOR = Executors.newFixedThreadPool(10);

    public CacheClient(StringRedisTemplate stringRedisTemplate) {
        this.stringRedisTemplate = stringRedisTemplate;
    }

    public void set(String key, Object value, Long time, TimeUnit unit) {
        stringRedisTemplate.opsForValue().set(key, JSONUtil.toJsonStr(value), time, unit);
    }

    public void setWithLogicalExpire(String key, Object value, Long time, TimeUnit unit) {
        // 设置逻辑过期
        RedisData redisData = new RedisData();
        redisData.setData(value);
        redisData.setExpireTime(LocalDateTime.now().plusSeconds(unit.toSeconds(time)));
        // 写入Redis
        stringRedisTemplate.opsForValue().set(key, JSONUtil.toJsonStr(redisData));
    }

    public <R,ID> R queryWithPassThrough(
            String keyPrefix, ID id, Class<R> type, Function<ID, R> dbFallback, Long time, TimeUnit unit){
        String key = keyPrefix + id;
        // 1.从redis查询商铺缓存
        String json = stringRedisTemplate.opsForValue().get(key);
        // 2.判断是否存在
        if (StrUtil.isNotBlank(json)) {
            // 3.存在，直接返回
            return JSONUtil.toBean(json, type);
        }
        // 判断命中的是否是空值
        if (json != null) {
            // 返回一个错误信息
            return null;
        }

        // 4.不存在，根据id查询数据库
        R r = dbFallback.apply(id);
        // 5.不存在，返回错误
        if (r == null) {
            // 将空值写入redis
            stringRedisTemplate.opsForValue().set(key, "", CACHE_NULL_TTL, TimeUnit.MINUTES);
            // 返回错误信息
            return null;
        }
        // 6.存在，写入redis
        this.set(key, r, time, unit);
        return r;
    }

    public <R, ID> R queryWithLogicalExpire(
            String keyPrefix, ID id, Class<R> type, Function<ID, R> dbFallback, Long time, TimeUnit unit) {
        String key = keyPrefix + id;
        // 1.从redis查询商铺缓存
        String json = stringRedisTemplate.opsForValue().get(key);
        // 2.判断是否存在
        if (StrUtil.isBlank(json)) {
            // 3.存在，直接返回
            return null;
        }
        // 4.命中，需要先把json反序列化为对象
        RedisData redisData = JSONUtil.toBean(json, RedisData.class);
        R r = JSONUtil.toBean((JSONObject) redisData.getData(), type);
        LocalDateTime expireTime = redisData.getExpireTime();
        // 5.判断是否过期
        if(expireTime.isAfter(LocalDateTime.now())) {
            // 5.1.未过期，直接返回店铺信息
            return r;
        }
        // 5.2.已过期，需要缓存重建
        // 6.缓存重建
        // 6.1.获取互斥锁
        String lockKey = LOCK_SHOP_KEY + id;
        boolean isLock = tryLock(lockKey);
        // 6.2.判断是否获取锁成功
        if (isLock){
            // 6.3.成功，开启独立线程，实现缓存重建
            CACHE_REBUILD_EXECUTOR.submit(() -> {
                try {
                    // 查询数据库
                    R newR = dbFallback.apply(id);
                    // 重建缓存
                    this.setWithLogicalExpire(key, newR, time, unit);
                } catch (Exception e) {
                    throw new RuntimeException(e);
                }finally {
                    // 释放锁
                    unlock(lockKey);
                }
            });
        }
        // 6.4.返回过期的商铺信息
        return r;
    }

    public <R, ID> R queryWithMutex(
            String keyPrefix, ID id, Class<R> type, Function<ID, R> dbFallback, Long time, TimeUnit unit) {
        String key = keyPrefix + id;
        // 1.从redis查询商铺缓存
        String shopJson = stringRedisTemplate.opsForValue().get(key);
        // 2.判断是否存在
        if (StrUtil.isNotBlank(shopJson)) {
            // 3.存在，直接返回
            return JSONUtil.toBean(shopJson, type);
        }
        // 判断命中的是否是空值
        if (shopJson != null) {
            // 返回一个错误信息
            return null;
        }

        // 4.实现缓存重建
        // 4.1.获取互斥锁
        String lockKey = LOCK_SHOP_KEY + id;
        R r = null;
        try {
            boolean isLock = tryLock(lockKey);
            // 4.2.判断是否获取成功
            if (!isLock) {
                // 4.3.获取锁失败，休眠并重试
                Thread.sleep(50);
                return queryWithMutex(keyPrefix, id, type, dbFallback, time, unit);
            }
            // 4.4.获取锁成功，根据id查询数据库
            r = dbFallback.apply(id);
            // 5.不存在，返回错误
            if (r == null) {
                // 将空值写入redis
                stringRedisTemplate.opsForValue().set(key, "", CACHE_NULL_TTL, TimeUnit.MINUTES);
                // 返回错误信息
                return null;
            }
            // 6.存在，写入redis
            this.set(key, r, time, unit);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }finally {
            // 7.释放锁
            unlock(lockKey);
        }
        // 8.返回
        return r;
    }

    private boolean tryLock(String key) {
        Boolean flag = stringRedisTemplate.opsForValue().setIfAbsent(key, "1", 10, TimeUnit.SECONDS);
        return BooleanUtil.isTrue(flag);
    }

    private void unlock(String key) {
        stringRedisTemplate.delete(key);
    }
}
```



在ShopServiceImpl 中



```yaml
@Resource
private CacheClient cacheClient;

 @Override
    public Result queryById(Long id) {
        // 解决缓存穿透
        Shop shop = cacheClient
                .queryWithPassThrough(CACHE_SHOP_KEY, id, Shop.class, this::getById, CACHE_SHOP_TTL, TimeUnit.MINUTES);

        // 互斥锁解决缓存击穿
        // Shop shop = cacheClient
        //         .queryWithMutex(CACHE_SHOP_KEY, id, Shop.class, this::getById, CACHE_SHOP_TTL, TimeUnit.MINUTES);

        // 逻辑过期解决缓存击穿
        // Shop shop = cacheClient
        //         .queryWithLogicalExpire(CACHE_SHOP_KEY, id, Shop.class, this::getById, 20L, TimeUnit.SECONDS);

        if (shop == null) {
            return Result.fail("店铺不存在！");
        }
        // 7.返回
        return Result.ok(shop);
    }
```



