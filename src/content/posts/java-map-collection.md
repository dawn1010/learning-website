---
title: "Java Map 集合详解"
date: 2026-07-19
tags: ["JavaSE"]
summary: "/images/feishu/S3QUb3M8Do6QwyxwTdbcYUg2.png 1. Map 与 Collection并列存在 1. Key 与 value 可以是任何引用类型的数据 ，具有一对一关系，封装在一个Node里。 Nod"
draft: false
---

# Map

![](/images/feishu/S3QUb3M8Do6QwyxwTdbcYUg2.png)

## Map接口特点

1. Map 与 Collection并列存在
1. Key 与 value 可以是任何引用类型的数据 ，具有一对一关系，封装在一个Node里。
      *Node是Map里的一个内部类， 实现了Entry接口。

1. key不能重复，value 可以重复
      *可以通过get方法，通过key得到value

1. k与v都可以为null ， k只能有一个null
1. 常用String类做key
1. 与Set一样 ，不保证映射的顺序 ，因为底层是以hash表的方式来存储的（数组+链表+红黑树）
1. 没有实现同步 ，线程不安全
（方法没有做同步互斥的操作，没有实现synchronized 

![](/images/feishu/EfvzbntmNosIBLxuL7ocurSM.png)

*k与v存于Node中 ， 操作中将Node向上转型为Entry。

  存在EntrySet（实现Collection接口 ，可使用迭代器遍历）分别指向存放在Node中的数据，便于管理

## 常用方法

![](/images/feishu/CRFwbRvrlo7ZRqxsBfgc8tpw.png)

## 遍历

![](/images/feishu/A5h3bTHafozuzAxH6PxcnqqF.png)

![](/images/feishu/WTKQbMl4doUsSAxAvYocsySY.png)

两种方法 keyset与entryset，取key与value。使用迭代器

## HashMap

### 底层机制

![](/images/feishu/HiLnbwQLHoa0o6xDuaicWavj.png)

### 扩容机制

1. HashMap底层维护了Node类型的数组table，默认为null
1. 当创建对象时，将加载因子(loadfactor)初始化为0.75.
1. 当添key-val时，通过key的哈希值得到在table的索引，然后判断该索引处是否有元素，如果没有元素直接添加。如果该索引处有元素，继续判断该元素的key是否和准备加入的key相等，如果相等，则直接替换val；如果不相等需要判断是树结构还是链表结构，做出相应处理，如果添加时发现容量不够，则需要扩容。
- **扩容：**
1. 第1次添加，则需要扩容table容为16，临界值(threshold)为12.
1. 以后再扩容，则需要扩容table客量为原来的2倍，临界值为原染的2倍，即24,依次类推.
1. 在Java8中，如果一条链表的元素个数超过 TREEIFY THRESHOLD(默认是8).并且table的大小>=MIN_TREEIFYCAPACITY(默认64),就会进行树化(红黑树）
1. 红黑树节点<=6时 ，红黑树退化为链表。即剪枝。
## HashTable

1.  存放的元素是键值对：即K-V
1.  hashtable的键和值都不能为null，否则会抛出NullPointerException
1. hashTable使用方法基本上和HashMap一样
1. hashTable 是线程安全的(synchronized)，hashMap是线程不安全的
### 扩容机制

1. 底层有数组 Hashtable$Entry[]初始化大小为11
1. 临界值threshold 8=11* 0.75
1. 执行方法 addEntry(hash， key，value，index)；
添加K-V 封装到Entry

1. 当 if(count >= threshold）满足时，就进行扩容
1. 按照 int newCapacity =(oldCapacity<< 1)+1；的大小扩容。
## 二者对比

![](/images/feishu/IAO6bzHNlo2lFdxCcp7cX6Uj.png)

## Properties

1. Properties类继承自Hashtable类并且实现了Map接口，也是使用一种健值对的形式来保存数据。他的使用特点和Hashtable类似。
1. 特殊：就是它的键和值都是字符串类型。
1. Poperties还可以用于从xxx.properties 文件中，加载数据到Properties类对象，井进行读取和修改
- 说明：工作后XXX.properties 文件通常作为配置文件，
这个知识点在IO流学习

- 文章
https://www.cnblogs.com/xudong-bupt/p/3758136.html

### 主要方法

1. load(InputStream inStream)
**这个方法可以从.properties属性文件对应的文件输入流中，加载属性列表到Properties类对象。**如下面的代码：

```yaml
Properties pro = new Properties();
FileInputStream in = new FileInputStream("a.properties");
pro.load(in);
in.close();
```

1.  store(OutputStream out, String comments)
 　　**这个方法将Properties类对象的属性列表保存到输出流中****。**如下面的代码：

```yaml
FileOutputStream oFile = new FileOutputStream(file, "a.properties");
pro.store(oFile, "Comment");
oFile.close();
```

如果comments不为空，保存后的属性文件第一行会是#comments,表示注释信息；如果为空则没有注释信息。

　　注释信息后面是属性文件的当前保存时间信息。

1.  getProperty/setProperty
 　　这两个方法是分别是获取和设置属性信息。

#### **代码实例**

 属性文件a.properties如下：

```yaml
name=root
pass=liu
key=value
```

读取a.properties属性列表，与生成属性文件b.properties。代码如下：

```yaml
import java.io.BufferedInputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.Iterator;
import java.util.Properties;

public class PropertyTest {
    public static void main(String[] args) {
        Properties prop = new Properties();
        try{
            //读取属性文件a.properties
            InputStream in = new BufferedInputStream (new FileInputStream("a.properties"));
            prop.load(in);     ///加载属性列表
            Iterator<String> it=prop.stringPropertyNames().iterator();
            while(it.hasNext()){
                String key=it.next();
                System.out.println(key+":"+prop.getProperty(key));
            }
            in.close();

            ///保存属性到b.properties文件
            FileOutputStream oFile = new FileOutputStream("b.properties", true);//true表示追加打开
            prop.setProperty("phone", "10086");
            prop.store(oFile, "The New properties file");
            oFile.close();
        }
        catch(Exception e){
            System.out.println(e);
        }
    }
}
```

## TreeMap

同TreeSet

# 开发中的选择

1. 先判断存储的类型（一组对象[单列]或一组健值对[双列])
##### 一组对象：  Collection接口

允许重复：List

不允许重复：Set

##### **一组健值对：****Map**

键无序：HashMap[底层是：哈希表 jdk7：数组+链表，jdk8：数组+链表+红黑树】

键排序：TreeMap

键插入和取出顺序一致：LinkedHashMap

读取文件 Properties

