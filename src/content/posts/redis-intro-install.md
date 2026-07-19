---
title: "Redis 入门与安装部署"
date: 2026-07-19
tags: ["探探店项目"]
summary: "可约束，数据长度、类型，严格遵循，无法随意修改 /images/feishu/FjPkbXtGBofvP5x4naqcKyQD.png /images/feishu/Fu5qbmBtKoYGlXxAAv7cURCw.png SQL SELE"
draft: false
---

# SQL关系型数据库

## 1.结构化（Structured）

可约束，数据长度、类型，严格遵循，无法随意修改

![](/images/feishu/FjPkbXtGBofvP5x4naqcKyQD.png)

## 2.关联的（Relational）

![](/images/feishu/Fu5qbmBtKoYGlXxAAv7cURCw.png)

## 3.SQL查询

SQL  SELECT id, name age FROM tb_user WHERE id = 1

## 4.事务ACID

ACID：原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）、持久性（Durability）

### A：原子性

一个事务中的所有操作，要么全部完成，要么全部不完成，不会结束在中间某个环节。

> 举例：银行转账。
>
> 操作 A：从账户 A 扣除 100 元。
>
> 操作 B：向账户 B 增加 100 元。
>
> 原子性保证了如果操作 B 失败（例如网络中断），操作 A 也不会生效（回滚），钱不会凭空消失。
>
>
实现机制：通过回滚日志来实现。如果事务执行失败或遇到错误，数据库根据日志撤销已经执行的操作。

### C：一致性

在事务开始之前和事务结束以后，数据库的完整性约束没有被破坏。这意味着数据必须满足所有的预定义规则（如字段类型、触发器、外键约束等）。

> 约束：账户余额不能为负数。
>
> 事务：从账户 A 转出 200 元。
>
> 如果账户 A 原本只有 100 元，事务执行后会导致账户 A 变为 -100 元，这就破坏了“余额不能为负数”的规则。数据库必须阻止这个事务生效，以保持一致性。
>
>
> 一致性是 ACID 中的“目的”，而原子性、隔离性和持久性是保证一致性的“手段”。
>
>
### I：隔离性

数据库允许多个并发事务同时对其数据进行读写和修改的能力，隔离性可以防止多个事务并发执行时由于交叉执行而导致数据不一致。

#### 并发问题：

如果没有隔离性，可能会出现以下问题：

- 脏读：一个事务读到了另一个事务未提交的数据。
- 不可重复读：一个事务内两次读取同一数据，结果不一样（因为中间被另一个事务修改并提交了）。
- 幻读：一个事务内两次查询，结果集的数量不一样（因为中间被另一个事务插入或删除了数据）。
#### 隔离级别

SQL 标准定义了 4 种隔离级别来解决上述问题（从低到高）

1. 读未提交：可能发生脏读、不可重复读、幻读。
1. 读已提交：避免脏读，但可能发生不可重复读、幻读。
1. 可重复读：避免脏读、不可重复读，但可能发生幻读（MySQL 的 InnoDB 引擎在此级别通过多版本并发控制机制解决了幻读）。
1. 可串行化：避免所有问题，但性能最低。
### D：持久性

事务处理结束后，对数据的修改就是永久的，即便系统故障也不会丢失。

只要事务成功提交了，数据就被稳稳地保存到了磁盘上，不会丢。

举例：当你网购下单支付成功后（事务提交），即使数据库服务器立即断电重启，你的支付成功状态和扣款记录依然存在，不会回退到未支付的状态。

- 实现机制：通过重做日志（Redo Log）来实现。在事务提交前，数据库会先将修改操作记录到日志中并持久化到磁盘。即使数据库崩溃，重启后也可以通过重做日志恢复已提交的数据。
# NoSQL非关系型数据库

## 1.非结构化

键值对（可加字段）Key|Value  ->Redis

文档性Document（Json格式数据）  ->MongoDB

图Graph  ->Neo4j

列类型  ->HBase

## 2.无关联的

![](/images/feishu/DsZebCoRNot7DTxwXDkcizg1.png)

## 3.非SQL

```yaml
Redis  get user:1  //类似命令
MongoDB  db.users.find({_id:1})  //函数形式
Elasticsearch  GET http://localhost:9200/users/1  //请求
```

## 4.Base

基本可用，软状态，最终一致性

对比

![](/images/feishu/Ve36bH35zo7B2NxB9socyRkI.png)

可拓展，性能高（内存）

# Redis(Remote Dictionary Server)

远程词典服务器，基于内存的键值型NoSQL数据库

- 键值型，value支持多种不同数据结构
- 单线程，命令具有原子性
- 低延迟、速度快（基于内存、IO多路复用、良好编码）
- 支持数据持久化
- 支持主从集群、分片集群
# Redis安装

## 下载.zip

https://github.com/tporadowski/redis/releases

## 启动

命令行

```go
cd 切换目录命令示例：
例：cd // 显示当前目录
例：cd … // 进入父目录
例：cd /d E: // 进入上次E盘所在的目录（或在直接输入）
例：cd /d E:\ // 进入E盘根目录
例：cd d: // 显示上次E盘所在的目录
例：cd /d E:\src // 进入E:\src目录
```

```yaml
cd /d E:\Redis
```

```yaml
redis-server.exe redis.windows.conf
```

![](/images/feishu/X1Lib1Pseo8kYRx5m97cZGom.png)

## 添加环境变量

![](/images/feishu/GdXubmViroNYrjxdWIYcAMfB.png)

## 连接（启动的cmd界面别关！）

```yaml
redis-cli.exe -h 127.0.0.1 -p 6379
```

输入ping测试通断，回应PONG代表连接成功

![](/images/feishu/H8TRbRxYSoDXVOxfmS0cinuF.png)

## 基础操作测试

### 选择数据库

Redis默认拥有16个数据库，初始默认使用0号库，在命令行中通过select命令将数据库切换到8号数据库：

```yaml
select 8 
```

![](/images/feishu/SOK9byiWAoNQMRxS8SLcG6Pv.png)

### 设置/取出键值

在命令中通过set命令设置键值，通过get命令取出键值：

```yaml
set keyvalue context
get keyvalue
```

![](/images/feishu/EQfJbGnmWojFcJx7rRdcdcgN.png)

### 关闭redis服务

```yaml
shutdown
```

### Redis常用的服务指令

卸载服务：redis-server --service-uninstall

开启服务：redis-server --service-start

停止服务：redis-server --service-stop

# 可视化工具

Redis Desktop Manager

下载地址：https://github.com/uglide/RedisDesktopManager/releases/download/0.9.3/redis-desktop-manager-0.9.3.817.exe

![](/images/feishu/PRygbtxiBojGEYxFgUFcWv7G.png)

![](/images/feishu/RVrJbqAf7o5mkxx6bEKcfBp9.png)



