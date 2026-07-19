---
title: "MySQL 函数与约束"
date: 2026-07-19
tags: ["MySQL"]
summary: "是指一段可以直接被另一段程序调用的程序或代码。 MySQL中内置了很多字符串函数，常用的几个如下： CONCATS1,S2..Sn 字符串拼接，将S1，S2，...Sn拼接成一个字符串 LOWERstr 将字符串str全部转为小写 UPPE"
draft: false
---

# 函数

是指一段可以直接被另一段程序调用的程序或代码。

## 字符串函数

MySQL中内置了很多字符串函数，常用的几个如下：

- CONCAT(S1,S2..Sn)
字符串拼接，将S1，S2，...Sn拼接成一个字符串

- LOWER(str)
将字符串str全部转为小写

- UPPER(str)
将字符串str全部转为大写

- LPAD(str,n,pad)
左填充，用字符串pad对str的左边进行填充，达到n个字符串长度

- RPAD(str,n,pad)
右填充，用字符串pad对str的右边进行填充，达到n个字符串长度

- TRIM(St)
去掉字符串头部和尾部的空格

- SUBSTRING(Str,start,len)
返回从字符串str从start位置起的len个长度的字符串

![](/images/feishu/Vz0Nb6CImo8DRaxhrr4cNsgY.png)

注意start索引从1开始。 

```yaml
SELECT 函数（参数）;
```

## 数值函数

- CEIL(x)
向上取整

- FLOOR(x)
向下取整

- MOD(x,y)
返回x/y的模

- RAND()
返回0~1内的随机数

- ROUND(x,y)
求参数x的四舍五入的值，保留y位小数

![](/images/feishu/PzMDbQiRXoROTsxKvckcBfAS.png)

--案例：通过数据库的函数，生成一个六位数的随机验证码。

```yaml
select lpad(round(rand()*1000000, 0),6,'0');
```

## 日期函数

- CURDATE()
返回当前日期

- CURTIME()
返回当前时间

- NOW()
返回当前日期和时间

- YEAR(date)
获取指定date的年份

- MONTH(date)
获取指定date的月份

- DAY(date)
获取指定date的日期

- DATE_ADD(date, INTERVAL expr type)
返回一个日期/时间值加上一个时间间隔expr后的时间值

- DATEDIFF(date1,date2)
返回起始时间date1和结束时间date2之间的天数，date1 - date2

![](/images/feishu/WIplb6w8mo4d9ExaAQRcwDBf.png)

## 流程函数

- IF(value,t,f)
如果value为true，则返回t，否则返回f

- IFNULL(value1, value2)
如果value1不为空，返回value1，否则返回value2

- CASE WHEN [val1] THEN [res1]... ELSE[ default] END
如果val1为true，返回res1，..否则返回defaut默认值

- CASE [expr] WHEN [val1] THEN [res1].. ELSE[ default] END
如果expr的值等于val1，返回res1，...否则返回default默认值

![](/images/feishu/OyQgb08EqoEJMExPpOLcHNSy.png)

例子：

```yaml
select
id，
name,
(case when math >= 85 then '优秀' when math <=60 then '及格'，else '不及络'end ）'数学',
(case when English >= 85 then '优秀' when English <=60 then '及格'，else '不及络'end ）'英语'
from score;
```

# 约束

1. 概念：约束是作用于表中字段上的规则，用于限制存储在表中的数据。
1. 目的：保证数据库中数据的正确、有效性和完整性。
1. 分类:
- 非空约束
限制该字段的数据不能为null

NOT NULL

- 唯一约束
保证该字段的所有数据都是唯一、不重复的

UNIQUE

- 主键约束
主键是一行数据的唯一标识，要求非空且唯一

PRIMARY KEY

- 默认约束
保存数据时，如果未指定该字段的值，则采用默认值

DEFAULT

-  检查约束(8.0.16版本之后)
保证字段值满足某一个条件

CHECK

- 外键约束
用来让两张表的数据之间建立连接，保证数据的一致性和完整性

FOREIGN KEY

![](/images/feishu/K5NHb56zBojMumxX2yqchiOD.png)

注意：约束是作用于表中字段上的,可以在创建表/修改表的时候添加约束.

例子：建表

![](/images/feishu/FmghbRGrvoLakax8AWMcX3Wk.png)

```vim
create table user(
    id int primary key auto_increment comment '主键',
    name varchar(10) not null unique comment '姓名',
    age int check ( age > 0 && age <= 120 ）comment '年龄',
    status char(1) default '1' comnent '状态'，
    gender char(1) comment '性别'
)comment'用户表';I
```

## 外键约束

具有外键的为子表，子表关联的为父表（主表）。

### 语法

#### 添加外键

```vim
CREAIE TABLE表名(
    字段名 数据类型,
    ...
    [CONSTRAINT][外键名称]FOREIGN KEY(外键字段名）REFERENCES主表（主表列名）
);
```

```vim
ALTER TABLE 表名 ADD CONSTRAINT 外键名称 FOREIGN KEY（外键字段名）REFERENCES主表（主表列名）;
```

- 外键名称 -- 标准命名方式：fk_子表_主表_关联字段。可省略
#### 删除，更新

- NO ACTION
当在父表中删除/更新对应记录时，首先检查该记录是否有对应外键，如果有则不允许删除/更新。（与 RESTRICT一致）

- RESTRICT
当在父表中删除/更新对应记录时，首先检查该记录是否有对应外键，如果有则不允许删除/更新。（与 NO ACTION一致）

- CASCADE
当在父表中删除/更新对应记录时，首先检查该记录是否有对应外键，如果有，则也删除/更新外键在子表中的记录。

- SET NULL
当在父表中删除对应记录时，首先检查该记录是否有对应外键，如果有则设置子表中该外键值为null（这就要求该外键允许取null）。

- SET DEFAULT
父表有变更时，子表将外键列设置成一个默认的值(Innodb不支持)

![](/images/feishu/PytzbvoLcoXH9wxLQKMcy3p2.png)

```vim
ALTER TABLE 表名 ADD CONSTRAINT 外键名称 FOREIGN KEY（外键字段）REFERENCES 主表名（主表字段名）ON UPDATE CASCADE ON DELETE CASCADE;
```

还要注意图形化界面的使用

