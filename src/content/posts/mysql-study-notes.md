---
title: "MySQL 学习笔记"
date: 2026-07-19
tags: ["MySQL"]
summary: "右键点击需要修改的表，选择「Alter Table...」，右侧会显示出表信息，修改需要修改的内容后，Apply 即可应用。 /images/feishu/HbJ3bd6OToSjGOxRBxkcYR5R.png ✅ 表示该列是表的主键 主"
draft: false
---

## 图形化界面table修改字段属性

右键点击需要修改的表，选择「Alter Table...」，右侧会显示出表信息，修改需要修改的内容后，Apply 即可应用。

![](/images/feishu/HbJ3bd6OToSjGOxRBxkcYR5R.png)

### 选项缩写

#### PK (Primary Key) - 主键

✅ 表示该列是表的主键

主键用于唯一标识表中的每一行记录

具有唯一性和非空性

在您的表中：学号 是主键

#### NN (Not Null) - 非空

✅ 表示该列不能包含 NULL 值

在插入数据时，该列必须提供值

在您的表中：学号、姓名、系列 都不能为 NULL

#### UQ (Unique) - 唯一约束

作用：确保列中的所有值都是唯一的

特点：允许 NULL 值（除非同时设置了 NN）

#### B (Binary) - 二进制

作用：主要用于字符串类型，区分大小写

#### UN (Unsigned) - 无符号

作用：数值列只允许非负数

#### ZF (Zero Fill) - 零填充

作用：用零填充数值的左侧到指定宽度

```java
CREATE TABLE codes (
    code INT(5) ZEROFILL  -- 数字 23 显示为 00023
);
```

#### AI (Auto Increment) - 自增

作用：自动生成唯一的递增值

```java
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,  -- 自动生成 1, 2, 3...
    name VARCHAR(50)
);
```

#### G (Generated) - 生成列

作用：列的值由其他列计算得出

```java
CREATE TABLE products (
    price DECIMAL(10,2),
    quantity INT,
    total_price DECIMAL(10,2) AS (price * quantity)  -- 自动计算
);
```



