---
title: "Redis 常用命令详解"
date: 2026-07-19
tags: ["探探店项目"]
summary: "Redis命令查询方式 Redis的key允许多个单词形成层级结构，用：隔开，例： yaml 项目名：业务名：类型：id 若value是java对象，可将对象序列化成JSON字符串后存储 /images/feishu/PtRbbenA6op"
draft: false
---



Redis命令查询方式

# key层级结构



Redis的key允许多个单词形成层级结构，用：隔开，例：

```yaml
项目名：业务名：类型：id
```

若value是java对象，可将对象序列化成JSON字符串后存储

![](/images/feishu/PtRbbenA6opYMBx0lJXcsfq5.png)

测试：

![](/images/feishu/Ua0QbVGNroV9Ndx76DgcswJ6.png)

![](/images/feishu/F8TFbJD9UoodGNxJUsac4gDZ.png)

插入用户、物体等

![](/images/feishu/TRKubBt4oonGblxAASZcMhVw.png)

# 基本数据类型命令

## String

按格式不同分为三类

- string：普通字符串、
- int：整数类型，可自增自减
- float：浮点类型，可自增自减
常见命令

![](/images/feishu/GKn0bpfZwoA95DxWzP2c6CCH.png)

## Hash

可将对象中的每个字段独立储存，针对单个字段做CRUD

![](/images/feishu/G7zvbOJqboz99wxxI4GcNnaY.png)

常见命令

![](/images/feishu/B8tabR8mFoFf0jxzE6Yc5cW9.png)

![](/images/feishu/WjhkbBV21oX1dGxg9GlcUUEb.png)

![](/images/feishu/Dg6AbGZXVoROYsxf86LciZCF.png)

## List

Redis的List类型与Java中的LinkedList类似，双向链表，支持正向and反向检索

- 有序
- 元素可重复
- 插入和删除快
- 查询速度一般
储存有序数据如：朋友圈点赞列表、评论列表

常用命令：

![](/images/feishu/GfUWbz48moJXQ6xFkF7cnzHs.png)

![](/images/feishu/EZkSbSDPXoJjCjx15VMc8vvq.png)

push

![](/images/feishu/NJLsbeHZhoiiLUxFSU7ck5lF.png)

![](/images/feishu/GLxybfKmCoBWFkxRatTcLn7k.png)

pop

![](/images/feishu/Qp7vbQ521o7vUrxeZ5vc1Gy3.png)

![](/images/feishu/JsrNbLqKyoMypoxxDc1cjMwT.png)

### 消息队列

消费者等待生产者产信息

```yaml
BLPOP key timeout//等待时间，该key的value为空会等待
```

另开命令行

```yaml
LPUSH key value
```

等待结束，返回key-value-time

![](/images/feishu/SHlcbdz6roAdyOxNFuGcmz3r.png)

适用于秒杀排队等

栈：出入同边

队列：出入不同边

阻塞队列：出入不同边，出用BLPOP/BRPOP

## Set

类似java中的hashset

- 无序
- 元素不可重复
- 查找快
- 支持交集、并集、差集等功能
常用命令：

![](/images/feishu/UURpbCMkxobbpSxyL6Jcd2xM.png)

## SortedSet

可排序的set集合。类似java中的TreeSet

每个元素带有一个score属性，可以基于score对元素排序

底层实现是一个跳表（SkipList）+Hash表

- 可排序
- 元素不重复
- 查询速度快
常用于实现排行榜

常用命令：

![](/images/feishu/A2NFbhyjPoUUQjx41SmcXZ9K.png)

排名默认升序，降序在命令的Z后加REV

