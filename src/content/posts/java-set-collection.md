---
title: "Java Set 集合详解"
date: 2026-07-19
tags: ["JavaSE"]
summary: "set接口方法以及map接口方法的学习。 /images/feishu/JYmgbvqEVo8AM9xzIuQcOICl.png 1. 无序， 添加取出顺序不一致， 无索引。 1. 不允许重复元素 最多有一个null 1. 实现set接口的"
draft: false
---

set接口方法以及map接口方法的学习。

![](/images/feishu/JYmgbvqEVo8AM9xzIuQcOICl.png)

# Set

## 基本介绍

1. 无序， 添加取出顺序不一致， 无索引。
1. 不允许重复元素 最多有一个null
1. 实现set接口的主要类有 HashSet ， TreeSet
## HashSet

### 底层机制

1. HashSet底层是 HashMap，HashMap底层是（数组+链表+红黑树）
```yaml
public HashMap(){
    map = new HashMap<>();
}
```

元素顺序取决于hash后 确定索引的结果。

*其中的 key-value ，key为传入的值 value为present常量，不变

1. 添加一个元素时，先得到hash值转成->索引值
      *hash值取得：^ 按位异或

    使hash值更随机  提高了分布均匀性。

1. 找到存储数据表table，看这个索引位置是否已经存放的有元素
1. 如果没有，直接加入
1. 如果有，调用 equals 比较，如相同，就放弃添加,如果不相同，则对哈希值进行运算，得出一个索引添加到最后
*这里通常需要对equals与HashCode方法进行重写，自定义“相同”的标准

1. 在Java8中，如果一条链表的元素个数到达 TREEIFY_THRESHOLD（默认是8)，并且table的大小>=MIN_TREEIFY_CAPACITY(默认64)，就会进行树化(红黑树）。
![](/images/feishu/KEv7bsflcohAMjxEkgtcm7rf.png)

### 扩容机制

1. HashSet底层是HashMap,第一次添加时，table数组扩容到16,临界值(threshold)是 16*加载因子(loadFactor)是0.75=12
1. 如果table数组使用到了临界值12.就会扩容到16*2=32,新的临界值就是32*0.75=24,依此类推
1. 在Java8中，如果一条链表的元素个数到达TREEIFY THRESHOLD（默认是8).井且table的大小>=MIN TREEIFY CAPACITY(默认64)，就会进行树化(红黑树),否则仍然采用数组扩容机制
## LinkedHashSet

是HashSet的子类，底层是一个LinkedHashMap，维护了一个数组 + 双向链表。

根据元素的hashCode值来决定元素的存储位置 并使用双向链表维护元素次序（每个节点有pre 与 next属性），使元素看起来以输入顺序保存。遍历顺序与插入顺序一致。

## TreeSet

底层是TreeMap

实现了compare接口，通过使用提供的一个构造器，可以传入一个比较器

（用匿名内部类重写）并指定排序规则。

1. 构造器把传入的比较器对象，赋给了 TreeSet 的底层的 TreeMap 的属性 this.comparator
```yaml
public TreeMap(Comparator<? super K> comparator) {
    this.comparator = comparator;
}
```

1. 在 调用 treeSet.add("tom"), 在底层会执行到
```yaml
if (cpr != null) {//cpr 就是我们的匿名内部类(对象)
    do {
        parent = t;
        //动态绑定到我们的匿名内部类(对象)compare
        cmp = cpr.compare(key, t.key);
        if (cmp < 0)
            t = t.left;
        else if (cmp > 0)
            t = t.right;
        else //如果相等，即返回 0,这个 Key 就没有加入
            return t.setValue(value);
    } while (t != null);
}
```

## 题

### 试分析HashSet和TreeSet分别如何实现去重的

1. HashSet的去重机制：
hashCode()+ equals()，底层先通过存入对象，进行运算得到一个hash值，通过hash值得到对应的索引，如果发现table素引所在的位置，没有数据，就直接存放，如果有数据，就进行equals比较[遍历比较]，如果比较后，不相同，就加入，否则就不加入.

1. TreeSet的去重机制：
如果你传入了一个Comparator匪名对象，就使用实现的compare去重，如果方法返回0，就认为是相同的元素/数据，就不添加，如果没有传入一个Comparator匿名对象，则以添加的对象实现的Compareable接口的compareTo去重.

### 考察TreeSet的去重机制

![](/images/feishu/GzwBb3FaQoSX6Oxya5scjIw3.png)



![](/images/feishu/QLejbCk5goz3zixkKeEcoDO9.png)

### 对set机制的考察

方法都基于hash值计算

![](/images/feishu/WJXbbQTQ5o4LaMx7GJDcn3zX.png)

### Vector与ArrayList比较

![](/images/feishu/IDmdbX9JMoZ7Vyx93B2cRYiA.png)



