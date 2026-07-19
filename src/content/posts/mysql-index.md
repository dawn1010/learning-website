---
title: "MySQL 索引详解"
date: 2026-07-19
tags: ["MySQL"]
summary: "索引（index）是帮助MySQL高效获取数据的数据结构有序）。在数据之外，数据库系统还维护着满足特定查找算法的数据结构，这些数据结构以某种方式引用（指向）数据，这样就可以在这些数据结构上实现高级查找算法，这种数据结构就是索引。 优势 提高"
draft: false
---

# 索引概述

索引（index）是帮助MySQL高效获取数据的数据结构(有序）。在数据之外，数据库系统还维护着满足特定查找算法的数据结构，这些数据结构以某种方式引用（指向）数据，这样就可以在这些数据结构上实现高级查找算法，这种数据结构就是索引。

## 优缺点

- 优势
提高数据检索的效率，降低数据库的IO成本

通过索引列对数据进行排序，降低数据排序的成本，降低CPU的消耗。

- 劣势
索引列也是要占用空间的。

索引大大提高了查询效率，同时却也降低更新表的速度，如对表进行INSERT、UPDATE、DELETE时，效率降低。

# 索引结构

MySQL的索引是在存储引擎层实现的，不同的存储引擎有不同的结构，主要包含以下几种:

- B+Tree索引
最常见的索引类型，大部分引擎都支持B+树索引

- Hash索引
底层数据结构是用哈希表实现的,只有精确匹配索引列的查询才有效,不支持范围查询

- R-tree(空间索引)
空间索引是MyISAM引擎的一个特殊索引类型，主要用于地理空间数据类型，通常使用较少

- Full-text(全文索引)
是一种通过建立倒排索引，快速匹配文档的方式。类似于Lucene,Solr,ES

![](/images/feishu/OAp9bz5AFozJ5Yxfk2Tc4gx8.png)

一般情况下 索引就是指B+Tree索引

## B+Tree索引

https://www.cs.usfca.edu/~galles/visualization/Algorithms.html 数据结构可视化网站

- 二叉树缺点：顺序插入时，会形成一个链表，查询性能大大降低。大数据量情况下，层级较深，检索速度慢。
- 红黑树：大数据量情况下，层级较深，检索速度慢。
- B-Tree（多路平衡查找树)
以一颗最大度数（max-degree）为5(5阶）的b-tree为例(每个节点最多存储4个key，5个指针）

注：树的度数指的是一个节点的子节点个数

- B+Tree
相对于B-Tree区别：

MySQL索引数据结构对经典的B+Tree进行了优化。在原B+Tree的基础上，增加一个指向相邻叶子节点的链表指针，就形成了带有顺序指针的B+Tree，提高区间访问的性能。

![](/images/feishu/JV28btaUBoEAqhxWZEjctzAt.png)

*一页的默认大小为16k

## Hash

哈希索引就是采用一定的hash算法，将键值换算成新的hash值，映射到对应的槽位上，然后存储在hash表中。

如果两个(或多个)键值，映射到一个相同的槽位上，他们就产生了hash冲突（也称为hash碰撞），可以通过链表来解决。

![](/images/feishu/BYvZbeSXtoANJvxeHkUciO2R.png)

Hash索引特点

- Hash索引只能用于对等比较(=，in)，不支持范围查询(between，>，<，…)
- 无法利用索引完成排序操作
- 查询效率高，通常只需要一次检索就可以了，效率通常要高于B+tree索引
存储引擎支持



在MysQL中，支持hash索引的是Memory引擎，而InnoDB中具有自适应hash功能，hash索引是存储引擎根据B+Tree索引在指定条件下自动构建的。

# 索引分类

- 主键索引
针对于表中主键创建的索引

默认自动创建,只能有一个

PRIMARY

- 唯一索引
避免同一个表中某数据列中的值重复

可以有多个

UNIOUE

- 常规索引
快速定位特定数据

可以有多个

- 全文索引
全文索引查找的是文本中的关键词，而不是比较索引中的值

可以有多个

FULLTEXT



在innoDB存储引擎中，根据索引的存储形式，又可以分为以下两种

- 聚集索引(Clustered lndex)
将数据存储与索引放到了一块，索引结构的叶子节点保存了行数据

必须有，而且只有一个

- 二级索引(Secondary Index)
将数据与索引分开存储，索引结构的叶子节点关联的是对应的主键

可以存在多个

聚集索引选取规则:

1. 如果存在主键，主键索引就是聚集索引。
1. 如果不存在主键，将使用第一个唯一（UNIQUE）索引作为聚集索引．
1. 如果表没有主键，或没有合适的唯一索引，则 InnoDB会自动生成一个rowid作为隐藏的聚集索引。


　

![](/images/feishu/EqU1bSqTioTWDgxWkc7cbwzQ.png)

回表查询：

![](/images/feishu/PrwJbVyByobtx6x69ASc6xas.png)

#  索引语法

- 创建索引
```vim
CREATE [UNIQUE| FULLTEXT] INDEX index_name ON table_name (index_col_name...);
```

- 查看索引
```vim
SHOW INDEX FROM table_name;
```

- 删除索引
```vim
DROP INDEX index_name ON table_name;
```

# SQL性能分析

## SQL执行频率

MySQL客户端连接成功后，通过show [session | global] status命令可以提供服务器状态信息。通过如下指令，可以查看当前数据库的INSERT、UPDATE、DELETE、SELECT的访问频次：

```vim
SHOW GLOBAL STATUS LIKE 'COM______';
```

## 慢查询日志

慢查询日志记录了所有执行时间超过指定参数（long_query_time，单位：秒，默认10秒）的所有SOL语句的日志。



查看慢查询日志开关:

```vim
Show variables like 'slow_query_log';
```

MySQL的慢查询日志默认没有开启，需要在MySQL的配置文件（/etc/my.cnf）中配置如下信息:

```vim
#开启MySQL慢日志查询开关
stow_query_tog=1
#设置慢日志的时间为2秒，SQL语句执行时间超过2秒，就会视为慢查询，记录慢查询目志
long_query_time=2
```

## profile详情

show profiles 能够在做5QL优化时帮助我们了解时间都耗费到哪里去了。

通过have_profiing参数，能够看到当前MySOL是否支持profile操作：

```vim
SELECT @@have_profiling;
```

默认profiing是关闭的，可以通过set语句在session/global级别开启profiling:

```vim
SET profiling =1;
```

执行一系列的业务SQL的操作，然后通过如下指令查看指令的执行耗时:

```vim
#查看每一条SQL的耗时基本情况
show profiles;   

#查看指定query_id的SQL语句各个阶段的耗时情况
show profile for query query_id;

#查看指定query_id的SQL语句CPU的使用情况
show profile cpu for queny query_id;
```

## explain执行计划

EXPLAIN或者DESC命令获取MySQL如何执行SELECT语句的信息，包括在SELECT语句执行过程中表如何连接和连接的顺序.

语法:

```vim
#直接在select语句之前加关键界explain/desc
EXPLAN SElECT 字段列表 fROM 表名 WHERE 条件;
```

![](/images/feishu/Gve9bh4RboXZ96xJ9Z5cQ9QL.png)

多表子查询:

![](/images/feishu/YoLMb9mEdo8BljxjY5RcyiZW.png)

EXPLAIN执行计划各字段含义：

- Id
select查询的序列号，表示查询中执行select子句或者是操作表的顺序(id相同，执行顺序从上到下；id不同，值越大，越先执行)。

- select type
表示SELECT的类型，常见的取值有SIMPLE（简单表，即不使用表连接或者子查询）、PRIMARY（主查询，即外层的查询）UNION (UNION中的第二个或者后面的查询语句）SUBQUERY(SELECT/WHERE之后包含了子查询）等

- type
表示连接类型，性能由好到差的连接类型为NULL、System.const、 eq_ref、 ref、range、 index、all。

- possible_key
显示可能应用在这张表上的索引，下个或多个。

- Key
实际使用的索引，如果为NULL，则没有使用索引。

- Key_len
表示索引中使用的字节数，该值为素引字段最大可能长度，并非实际使用长度，在不损失精确性的前提下，长度越短越好。

- rows
MySQL认为必须要执行查询的行数，在innodb引擎的表中，是一个估计值，可能并不总是准确的。

- filtered
表示返回结果的行数占需读取行数的百分比，filtered的值越大越好。

# 索引使用

联合索引创建示例:

```vim
-- MySQL示例
CREATE INDEX idx_name_age ON users(last_name, first_name, age);
-- 包含三列的联合索引
CREATE INDEX idx_user_info ON users(department, hire_date, status);
```

- 最左前缀法则
如果索引了多列（联合索引），要遵守最左前缀法则。最左前缀法则指的是查询从索引的最左列开始，并且不跳过索引中的列。如果跳跃某一列，索引将部分失效(后面的字段索引失效).

在语句中存在该列即可,与顺序无关

- 范围查询
联合索引中，出现范围查询(>,<)，范围查询右侧的列索引失效

## 索引失效

- 索引列运算
不要在索引列上进行运算操作，索引将失效。

```vim
explain setect* from tb_user where substring(phone,10.2) = '15';
```

- 字符串不加引号
字符串类型字段使用时，不加引号导致隐式类型转换，索引将失效。

- 模糊查询
如果仅仅是尾部模糊匹配，索引不会失效。如果是头部模糊匹配，索引失效,

```vim
explain select* from tb_user where profession like '软件%';
explain select* from tb_user where profession like '%工程';
explain select* from tb_user where profession like '%T%';
```

- or连接的条件
用or分割开的条件，如果or的条件中有的列没有索引，那么涉及的索引都不会被用到,

- 数据分布影响
如果MySQL评估使用索引比全表更慢，则不使用索引。

## SQL提示

SQL提示，是优化数据库的一个重要手段，简单来说，就是在SQL语句中加入一些人为的提示来达到优化操作的目的

use index:建议用

```vim
explain select* from tb_user use index(idx_user_pro) where profession='软件工程';
```

ignore index:忽略用

```vim
explain select* from tb_user ignote index(idx_user_pto) where profession='软件工程';
```

force index:必须用

```vim
explain select* from tb_user force index(idx_user_pto) where profession='软件工程';
```

## 覆盖索引

尽量使用覆盖索引（查询使用了索引，并且需要返回的列，在该索引中已经全部能够找到），减少select * 。

注：

using index condition：查找使用了索引，但是需要回表查询数据 -> 性能降低

using where; using index：查找使用了索引，但是需要的数据都在索引列中能找到，所以不需要回表查询数据

![](/images/feishu/PW7ZbNOIPo5SAZxuTKMcmJ6O.png)

例题:

一张表，有四个字段(id,username,password, status)由于数据量大，需要对以下SQL语句进行优化，该如何进行才是最优方案:

```vim
select id,username,password from tb _user where username = 'itcast';
```

答:建立username,password的联合索引.

## 前缀索引

当字段类型为字符串（varchar，text等）时，有时候需要索引很长的字符串，这会让索引变得很大，查询时，浪费大量的磁盘IO，影响查询效率。此时可以只将字符串的一部分前缀，建立索引，这样可以大大节约索引空间，从而提高索引效率.

语法

```vim
create index idx_xxx on table_name(column(n))
```

- 前缀长度
可以根据索引的选择性来决定，而选择性是指不重复的索引值（基数）和数据表的记录总数的比值，索引选择性越高则查询效率越高,唯一索引的选择性是1，这是最好的索引选择性，性能也是最好的。

```vim
select count(distinct email)/ count(*) from tb_user;
select count(distinct substring(email,1,5))/ count(") from tb_user;
```

回表对比被前缀截取的字段是否正确,并且核对下一个前缀是否与查找前缀一样

## 单列索引与联合索引

- 单列索引：即一个索引只包含单个列。
- 联合索引：即一个索引包含了多个列。
在业务场景中，如果存在多个查询条件，考虑针对于查询字段建立索引时，建议建立联合索引，而非单列索引。

多条件联合查询时，MySQL优化器会评估哪个字段的索引效率更高，会选择该索引完成本次查询

![](/images/feishu/DiFsbZUgSoAJ0GxBbV6c9ZAH.png)

# 索引设计原则

1. 针对于数据量较大，且查询比较频繁的表建立索引。
1. 针对于常作为查询条件（where）、排序（order by)、分组（group by)操作的字段建立索引.
1. 尽量选择区分度高的列作为索引，尽量建立唯一索引，区分度越高，使用索引的效率越高。
1. 如果是字符串类型的字段，字段的长度较长，可以针对于字段的特点，建立前缀索引,考虑区分度
1. 尽量使用联合索引，减少单列索引，查询时，联合索引很多时候可以覆盖索引，节省存储空间，避免回表，提高查询效率。
1. 要控制索引的数量，索引并不是多多益善，索引越多，维护索引结构的代价也就越大，会影响增删改的效率
1. 如果索引列不能存储NULL值，请在创建表时使用NOT NULL约束它。当优化器知道每列是否包含NULL值时，它可以更好地确定哪个索引最有效地用于查询.
