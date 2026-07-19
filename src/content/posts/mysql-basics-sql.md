---
title: "MySQL 基础与 SQL 语言"
date: 2026-07-19
tags: ["MySQL"]
summary: "建立在关系模型基础上，由多张相互连接的二维表组成的数据库。 其他的都是非关系型数据库 输入services.msc查看本地服务 yaml C:\Windows\System32net stop mysql80 MySQL80 服务正在停止."
draft: false
---

# MySQL概述

## 类型

### 关系型数据库（RDBMS）

建立在关系模型基础上，由多张相互连接的二维表组成的数据库。

其他的都是非关系型数据库

## 启动服务

### Win + R 

输入services.msc查看本地服务

### 管理员cmd

```yaml
C:\Windows\System32>net stop mysql80
MySQL80 服务正在停止.
MySQL80 服务已成功停止。

C:\Windows\System32>net start mysql80
MySQL80 服务正在启动 .
MySQL80 服务已经启动成功。
```

## MySQL客户端连接

MySQL自带的客户端命令行

```yaml
mysql [-h 127.0.0.1][-P 3306] -u root-p
```



# SQL

## 图形化界面DataGrip

## SQL通用语法

1. SQL语句可以单行或多行书写，以分号结尾。
1. SQL语句可以使用空格/缩进来增强语句的可读性。
1. MySQL数据库的SQL语句不区分大小写，关键字建议使用大写.
1. 注释:
单行注释：--注释内容或#注释内容(MySQL特有）

多行注释：/*注释内容*/

## 数据类型

![](/images/feishu/MiWzbFIRsozvFrxWCPQcbEa1.png)

![](/images/feishu/SUAobO2HEoGlV2xpI0oc4RxV.png)

![](/images/feishu/OLxGbGnDioE2QoxzexZcI72u.png)

## SQL分类

1. DDL Data Definition Language 
数据定义语言，用来定义数据库对象(数据库，表，字段)

1. DML Data Manipulation Language
数据操作语言，用来对数据库表中的数据进行增删改

1. DQL Data Query Language
数据查询语言，用来查询数据库中表的记录

1. DCL Data Control Language
数据控制语言，用来创建数据库用户、控制数据库的访问权限

## DDL

1. 查询
查询所有数据库

```yaml
SHOW DATABASES;
```

1. 查询当前数据库
```yaml
SELECI DATABASE();
```

1. 创建
```yaml
CREATE DATABASE [IF NOT EXISTS]数据库名[DEFAULT CHARSET字符集][COLLATE 排序规则];
```

IF NOT EXISTS:如果不存在则创建 避免报错

[]表示可选

1. 删除
```yaml
DROP DATABASE[IF EXISTS]数据库名;
```

1. 使用
```yaml
USE 数据库名；
```

*可以用上下键快速使用之前用过的语句

### DDL-表操作-创建

```yaml
CREATE TABIE表名(
字段1，字段1类型[COMMENT字段1注释],
字段2，字段3类型[COMMENT字段2注释],
字段3，字段3类型[COMMENT字段3注释],
....
字段n，字段n类型[COMMENT字段n注释]
)[COMMENT 表注释]；
```

注意：最后一个字段后面没有逗号

![](/images/feishu/FkGjbc5XYozguLxHHbBcGa4N.png)

### DDL-表操作-查询

- 查询当前数据库所有表
```yaml
SHOW TABLES;
```

- 查询表结构
```yaml
DESC 表名;
```

- 查询指定表的建表语句
```yaml
SHOW CREATE TABLE 表名;
```

### DDL-表操作-修改

添加字段

```yaml
ALTER TABLE 表名 ADD 字段名 类型(长度)[COMMENT注释][约束];
```

修改数据类型

```yaml
ALTER TABLE 表名 MODIFY 字段名 新数据类型(长度);
```

修改字段名和字段类型

```yaml
ALTER TABLE 表名 CHANGE 旧字段名 新字段名 类型（长度) [COMMENT注释][约束];
```

删除字段

```yaml
ALTER TABLE 表名 DROP 字段名;
```

修改表名

```yaml
ALTER TABLE、表名 RENAME TO 新表名
```

### DDL-表操作-删除

删除表

```yaml
DROP TABLE [IF EXISIS]表名
```

删除指定表，并重新创建该表

```yaml
TRUNCATE TABLE表名;
```



## DML

### DML-添加数据

一一对应。字符串和日期用引号包住。

1. 给指定字段添加数据
```yaml
INSERT INTO 表名(字段名1,字段名2,…) VALUES (值1，值2,...)；
```

1. 给全部字段添加数据
```yaml
INSERT INIO 表名 VALUES（值1,值2..)；
```

1. 批量添加数据
```yaml
INSERT INTO 表名(字段名1，字段名2,...) VALUES（值1,值2,…),(值1，值2,)（值1，值2，）
```

```yaml
INSERT INTO 表名 VALUES（值1，值2,...),(值1，值2,..)，（值1，值2,..);
```

### DML-修改数据

```yaml
UPDATE 表名 SET 字段名1 = 值1,字段名2 = 值2,...[WHERE 条件]
```

注意：修改语句的条件可以有，也可以没有，如果没有条件，则会修改整张表的所有数据

### DML-删除数据

```yaml
DELEIE FROM 表名 [WHERE 条件]
```

注意：

DELETE语句的条件可以有，也可以没有，如果没有条件，则会删除整张表的所有数据.

DELETE语句不能删除某一个字段的值(可以使用UPDATE).

## DQL

### DQL-语法

#### 编写顺序

```yaml
SELECT
字段列表
FROM
表名列表
WHERE
条件列表
GROUP BY 
分组字段列表
HAVING
分组后条件列表
ORDER BY
排序字段列表
LIMIT
分页参数
```

#### 执行顺序

FROM -> WHERE  -> GROUP BY  -> HAVING ->  SELECT ->  

ORDER BY  -> LIMIT

### DQL-基本查询

- 查询多个字段
```yaml
SELECT 字段1，字段2,字段3…..FROM表名;
```

```yaml
SELECT * FROM表名; 
```

- 设置别名
```yaml
SELECT 字段1 [AS别名1]，字段2[AS别名2]...FROM表名;
```

As 可以省略

- 去除重复记录
```yaml
SELECT DISTINCT 字段列表 FROM 表名；
```

### DOL-条件查询

语法

```yaml
SELECT 字段列表 FROM表名 WHERE条件列表;
```

2.条件

![](/images/feishu/DMY9bCgFpobgKMx8fBKcJFdS.png)

### DOL-聚合函数

1. 介绍
将一列数据作为一个整体，进行纵向计算。

1. 常见聚合函数
![](/images/feishu/Ghr3b3RJMo8k8fxl0Decwo95.png)

1. 语法
```yaml
SELECT 聚合函数（字段列表）FROM 表名;
```

注意：null值不参与所有聚合函数运算。

### DOL-分组查询

1. 语法
```yaml
SELECT 字段列表 FROM表名[WHERE 条件] GROUP BY 分组字段名[HAVING 分组后过滤条件]
```

1. where与having区别
- 执行时机不同：where是分组之前进行过滤，不满足where条件，不参与分组；而having是分组之后对结果进行过滤。
- 判断条件不同：where不能对聚合函数进行判断，而having可以。
注意

  - 执行顺序: where >聚合函数>having
  -  分组之后，查询的字段一般为聚合函数和分组字段，查询其他字段无任何意义.
- 例子
查询年龄小于45的员工，并根据工作地址分组，获取员工数量大于等于3的工作地址

```yaml
select workaddress, count(*) from emp where age < 45 group by workaddress having count(*) >= 3;
```

或者起个别名

```yaml
select workaddress, count(*) address_count from emp where age < 45 group by workaddress having address_count >= 3;
```

### DOL-排序查询

1. 语法
```yaml
SELECT 字段列表 FROM 表名 ORDER BY 字段1 排序方式1，字段2 排序方式2;
```

1. 排序方式
- ASC：升序（默认值)
- DESC：降序
注意:如果是多字段排序，当第一个字段值相同时，才会根据第二个字段进行排序。

### DQL-分页查询

1. 语法
```yaml
SELECT 字段列表 FROM表名 LIMIT 起始索引，查询记录数;
```

注意

- 起始索引从0开始，起始索引=（查询页码-1)*每页显示记录数。
- 分页查询是数据库的方言，不同的数据库有不同的实现，MySQL中是LIMIT.
- 如果查询的是第一页数据，起始索引可以省略，直接简写为limit 10。


例子：

查询性别为男，且年龄在20-40 岁（含）以内的前5个员工信息，对查询的结果按年龄升序排序，年龄相同按入职时间降序排序。

```yaml
select * from emp where gender ='男' and age between 20 and 40 order by age asc, entrydate desc Limit 5;
```

## DCL

### DCL-管理用户

1. 查询用户
```yaml
USE mysql;
SELECT * FROM user;
```

1. 创建用户
```yaml
CREATE USER '用户名 '@'主机名' IDENTIFIED BY '密码';
```

主机名写%通配， 即任意主机可访问。

1. 修改用户密码
```yaml
ALTER USER '用户名'@'主机名' IDENTIFIED WITH mysql_native_password BY '新密码';
```

1. 删除用户
```yaml
DROP USER'用户名'@'主机名';
```

### DCL-权限控制

MySQL中定义了很多种权限，但是常用的就以下几种:

![](/images/feishu/CYiyboEnkoQr7axv7t8cFlVU.png)

1. 查询权限
```yaml
SHOW GRANTS FOR'用户名'@'主机名'
```

1. 授予权限
```yaml
GRANT 权限列表 ON 数据库名.表名 TO '用户名'@'主机名'；
```

1. 撤销权限
```yaml
REVOKE 权限列表 ON 数据库名.表名 FROM'用户名'@'主机名';
```

注意：

。多个权限之间，使用逗号分隔开

。授权时，数据库名和表名可以使用*进行通配，代表所有



