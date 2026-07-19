---
title: "MySQL 存储对象"
date: 2026-07-19
tags: ["MySQL"]
summary: "视图（View是一种虚拟存在的表。视图中的数据并不在数据库中实际存在，行和列数据来自定义视图的查询中使用的表，并且是在使用视图时动态生成的。 通俗的讲，视图只保存了查询的SQL逻辑，不保存查询结果。所以我们在创建视图的时候，主要的工作就落在"
draft: false
---

# 视图

## 介绍

视图（View)是一种虚拟存在的表。视图中的数据并不在数据库中实际存在，行和列数据来自定义视图的查询中使用的表，并且是在使用视图时动态生成的。

通俗的讲，视图只保存了查询的SQL逻辑，不保存查询结果。所以我们在创建视图的时候，主要的工作就落在创建这条SQL查询语句上。

## 语法

- 创建
```vim
CREATE [OR REPLACE] VIEW 视图名称[(列名列表）] AS SELECT 语句 [WITH[CASCADED | LOCAL]CHECK OPTION]
```

- 查询
```vim
查看创建视图语句：SHOW CREATE VIEW 视图名称;
查看视图数据：SELECT*FROM视图名称...;
```

- 修改
```vim
方式—:CREATE[OR REPLACE]VIEW视图名称[(列名列表）AS SELECT语句[WITH[ CASCADED|LOCAL]CHECK OPTION]
方式二：ALTER VIEW 视图名称[(列名列表）] AS SELECT语句[WITH[CASCADED |LOCAL]CHECK OPTION]
```

- 删除
```vim
DROP VIEW [IF EXISTS] 视图名称 [视图名称]...
```

## 视图的检查选项

当使用WITH CHECK OPTION子句创建视图时，MySQL会通过视图检查正在更改的每个行，例如插入，更新，删除，以使其符合视图的定义。MySQL允许基于另一个视图创建视图，它还会检查依赖视图中的规则以保持一致性。为了确定检查的范围，mysql提供了两个选项:

CASCADED和LOCAL，默认值为 CASCADED

- `CASCADED` : 级联。
强制向上检查。确保外键约束检查不受影响，强制检查所有父表的引用完整性，确保所有连锁操作的结果都合法。

- `LOCAL` ：
它只检查直接施加于本表或本视图的约束，而忽略那些从其他表或视图“继承”或“传递”过来的约束。

## 视图的更新条件

要使视图可更新，视图中的行与基础表中的行之间必须存在一对一的关系。如果视图包含以下任何一项，则该视图不可更新:

1. 聚合函数或窗口函数(SUM()、MIN()、MAX()、COUNT()等）
1. DISTINCT
1. GROUP BY
1. HAVING
1. UNION或者 UNION ALL
## 作用

- 简单
视图不仅可以简化用户对数据的理解，也可以简化他们的操作。那些被经常使用的查询可以被定义为视图，从而使得用户不必为以后的操作每次指定全部的条件。

- 安全
数据库可以授权，但不能授权到数据库特定行和特定的列上。通过视图用户只能查询和修改他们所能见到的数据

- 数据独立
视图可帮助用户屏蔽真实表结构变化带来的影响。

# 存储过程

## 介绍与特点

- 存储过程是事先经过编译并存储在数据库中的一段SQL语句的集合，调用存储过程可以简化应用开发人员的很多工作，减少数据在数据库和应用服务器之间的传输，提高数据处理的效率
- 存储过程思想上很简单，就是数据库 SQL语言层面的代码封装与重用。
- 特点：
封装，复用

可以接收参数，也可以返回教据

调用减少网络交互，效率提升

## 使用

- 创建
```vim
CREATE PROCEDURE 存储过程名称([参数列表])
BEGIN
    --语句
END;
```

注意：在命令行中，执行创建存储过程的SQL时，需要通过关键字delimiter 指定SQL语句的结束符。

- 调用
```vim
CALL 名称 ([参数]);
```

- 查看
```vim
SELECT*FROM INFORMATION—_SCHEMA.ROUTINES WHERE ROUTNE_SCHEMA = 'XXX'; --查询指定数据库的存储过程及状态信息 

SHOW CREATE PROCEDURE 存储过程名称; --查询某个存储过程的定义
```

- 删除
```vim
DROP PROCEDURE[IF EXISTS] 存储过程名称;
```

## 变量

1. 系统变量是MySQL服务器提供，不是用户定义的，属于服务器层面。分为全局变量（GLOBAL)、会话变量(SESSION)
  - 查看系统变量
```vim
SHOW [SESSION | GLOBAL] VARIABLES; --查看所有系统变量
SHOW [SESSION | GLOBAL] VARIABLES LIKE '....'; --可以通过LIKE模糊匹配方式查找变量
SELECT @@[SESSION | GLOBAL] 系统变服名;  --查看指定变量的值
```

  - 设置系统变量
```vim
SET [SESSION | GLOBAL] 系统变量名 = 值;
SET @@ [SESSION | GLOBAL] 系统变量名=值;
```

注意:

如果没有指定SESSION/GLOBAL，默认是SESSION，会话变量。

mysql服务重新启动之后，所设置的全局参数会失效.要想不失效，可以在/etc/mycnf 中配置



1. 用户定义变量是用户根据需要自己定义的变量，用户变量不用提前声明，在用的时候直接用“@变量名”使用就可以。其作用域为当前连接.
  - 赋值
```vim
SET @var.name = expr [,@var_name=expr]...;
SET @var.name := expr [,@var_name=expr]...;
```

```vim
SELECT @var_name:= expr [@var_name:=expr]..;
SELECT 字段名 INTO @var_name FROM 表名;
```

  - 使用
```vim
SELECT @var_name;
```

注意:用户定义的变量无需对其进行声明或初始化，只不过获取到的值为NULL。

1. 局部变量是根据需要定义的在局部生效的变量，访问之前，需要DECLARE声明。可用作存储过程内的局部变量和输入参数，局部变量的范围是在其内声明的BEGIN....END块。
  - 声明
```vim
 DECLARE 变量名 变量类型[DEFAULT...];
```

变量类型就是数据库字段类型:INT、BIGINT、CHAR、VARCHAR、DATE、TIME等。

  - 赋值
```vim
SET 变名值 = 值;
SET 变名值 := 值;
SELECT 段名 INTO 变量名 FROM 表名...;
```

## 参数 

- 类型：
1. IN 该类参数作为输入，也就是需要调用时传入值，是默认类型 
1. OUT 该类参数作为输出，也就是该参数可以作为返回值 
1. INOUT 既可以作为输入参数，也可以作为输出参数 
- 用法： 
```vim
CREATE PROCEDURE 存储过程名称([IN/OUT/INOUT 参数名 参数类型]） 
BEGIN 
    SQL语句... 
END
```

## If

语法：

```vim
IF 条件1 THEN
...
ELSEIF 条件2 THEN
...
ELSE
....
END IF;
```

## case

语法一

```vim
CASE Case_value
    WHEN when_value1 THEN statement_list1
    [WHEN when_value2 THEN statement_ list2]...
    [ELSE statement_list ]
END CASE;    
```

语法二

```vim
CASE
    WHEN search_conditon1 THEN staterent_listl
    [WHEN search_condton2 THEN staterent list2]
    [ELSE statement_list]
END CASE
```

## while

while循环是有条件的循环控制语句，满足条件后，再执行循环体中的SQL语句，具体语法为

```vim
-- 先判定条件，如果条件为true，则执行逻辑，否则不执行。
WHILE 条件 DO
    SQL 逻辑。。。
END WHILE;
```

## repeat

repeat是有条件的循环控制语句,当满足条件的时候退出循环。具体语法为:

```vim
--先执行一次逻辑，然后判定逻辑是否满足，如果满足，则退出。如果不满足，则继续下一次循环
REPEAT
    SQL逻辑..
    UNTIL 条件
END REPEAT;
```

## loop

LOOP实现简单的情环，如果不在SQL逻辑中增加退出循环的条件，可以用其来实现简单的死循环。L00P可以配合以下两个语句使用；

- LEAVE：配合循环使用，退出循环.
- ITERATE：必须用在循环中，作用是跳过当前循环剩下的语句。直接进入下一次循环。
```vim
[begin_label:]LOOP
     SQL逻辑
END LOOP [end_label];
```

```vim
LEAVE label; --退出指定标记的循环体
ITERATE label; --直接进入下一次循环
```

## 游标

游标（CURSOR）是用来存储查询结果集的数据类型，在存储过程和函数中可以使用游标对结果集进行循环的处理。游标的使用包括游标的声明、OPEN、FETCH和CLOSE，其语法分别如下。

- 声明游标
`DECLARE 游标名称 CURSOR FOR 查询语句`

- 打开游标
`OPEN 游标名称;`

- 获取游标记录
`FETCH 游标名称 INTO 变量[，变量]；`

- 关闭游标
`CLOSE 游标名称;`

## 条件处理程序

条件处理程序(Handler)可以用来定义在流程控制结构执行过程中遇到问题时相应的处理步骤。具体语法为：

```vim
DECLARE handler _ action HANDLER FOR condition _ value [，condition _ value]… statement;

handler _ action
    CONTINUE:继续执行当前程序
    EXIT:终止执行当前程序
    
condition _ value
    SQLSTATE sqlstate _ value:状态码，如02000
    SQLWARNING:所有以01开头的SQLSTATE代码的简写
    NOT FOUND:所有以02开头的SQLSTATE代码的简写
    SQLEXCEPTION:所有没有被SQLWARNING或NOT FOUND捕获的SQLSTATE代码的简写
```

# 存储函数

存储函数是有返回值的存储过程，存储函数的参数只能是1N类型的。具体语法如下:

```vim
CREATE FUNCTION 存储函数名称（[参数列表]）
RETURNS type [characteristic. .]
BEGIN
    --SQL语句
    RETURN...:
END;

characteristic说明：
* DETERMINISTIC：相同的输入参数总是产生相同的结果
* NO SQL：不包含SQL语句。
* READS SQL  DATA:包含读取数据的语句，但不包含写入数据的语句。
```

# 触发器

## 介绍

触发器是与表有关的数据库对象，指在 insert/update/delete 之前或之后，触发并执行触发器中定义的SQL语句集合。触发器的这种特性可以协助应用在数据库端确保数据的完整性，日志记录，数据校验等操作

使用别名OLD和NEW来引用触发器中发生变化的记录内容，这与其他的数据库是相似的。现在触发器还只支持行级触发，不支持语句级触发。

- 触发器类型
INSERT型触发器　：　NEW表示将要或者已经新增的数据

UPDATE型触发器　：　OLD 表示修改之前的数据，NEW表示将要或已经修改后的数据

DELETE型触发器　：　OLD表示将要或者已经删除的数据

## 语法

- 创建
```vim
CREATE TRIGGER trigger_name
BEFORE/AFTER INSERT/UPDATE/DELETE
ON tbL_name FOR EACH ROW --行级触发器
BEGIN
    trigger_stmt
END;
```

- 查看
```vim
SHOW TRIGGERS;
```

- 删除
```vim
DROP TRIGGER [schema_name.] Itrigger_namne; --没有指定schema_name,默认为当前数据库
```



