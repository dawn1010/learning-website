---
title: "Collections 工具类用法"
date: 2026-07-19
tags: ["JavaSE"]
summary: "一个操作 Set、List和 Map等集合的工具类。 提供了一系列静态的方法对集合元素进行排序、查询和修改等操作。 1. reverseList：反转 List中元素的顺序 1. shuffleList：对 List集合元素进行随机排序 1"
draft: false
---

# Collection工具类

 一个操作 Set、List和 Map等集合的工具类。

提供了一系列静态的方法对集合元素进行排序、查询和修改等操作。

## 排序操作：（均为static 方法）

1. reverse(List)：反转 List中元素的顺序
1. shuffle(List)：对 List集合元素进行随机排序
1. sort(List)：根据元素的自然顺序对指定 List集合元素按升序排序
1. sort(List,Comparator):根据指定的Comparator 产生的顺序对List集合元素进行排序
1. swap(List, int, int)：将指定list集合中的i处元素和j处元素进行交换


