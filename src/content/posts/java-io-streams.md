---
title: "Java IO 流详解"
date: 2026-07-19
tags: ["JavaSE"]
summary: "文件 保存数据的地方 文件流 文件在程序中是以流的形式来操作的 /images/feishu/L2e2b8SgQoClw0xuNQ9cgKdq.png 流：数据在数据源文件）和程序（内存）之间经历的路径 输入流：数据从数据源文件到程序（内存"
draft: false
---

- 文件
保存数据的地方

- 文件流
文件在程序中是以流的形式来操作的

![](/images/feishu/L2e2b8SgQoClw0xuNQ9cgKdq.png)

  - 流：数据在数据源(文件）和程序（内存）之间经历的路径
  - 输入流：数据从数据源(文件)到程序（内存)的路径
  - 输出流：数据从程序(内存)到数据源(文件）的路径
# 常用文件操作

## 创建文件

```xml
new File(String pathname)//根据路径构建一个File对象
new File(File parent,String child)//根据父目录文件+子路径构建
new File(String parent,String child)//根据父自录+子路径构建
createNewFile创建新文件
```

### 例子

1. **方法一**
```pascal
public static void main(String[] args) {
}

//方式 1 new File(String pathname)
@Test
public void create01() {
    String filePath = "d:\\news1.txt";
    File file = new File(filePath);
    try {
        file.createNewFile();
        System.*out*.println("文件创建成功");
    } catch (IOException e) {
        e.printStackTrace();
    }
}
```

1. **方法二**
这里的 file 对象，在 java 程序中，只是一个对象
只有执行了 createNewFile 方法，才会真正的，在磁盘创建该文件

```yaml
//方式 2 new File(File parent,String child) //根据父目录文件+子路径构建
    @Test
    public void create02() {
        File parentFile = new File("d:\\");
        String fileName = "news2.txt";
        File file = new File(parentFile, fileName);
        try {
            file.createNewFile();
            System.*out*.println("创建成功~");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
```

1. **方法三**
```yaml
//方式 3 new File(String parent,String child) //根据父目录+子路径构建
    @Test
    public void create03() {
        String parentPath = "d:\\";
        String fileName = "news4.txt";
        File file = new File(parentPath, fileName);
        try {
            file.createNewFile();
            System.*out*.println("创建成功~");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
```

## 获取文件信息

调用相应的方法，得到对应信息

getName、getAbsolutePath、getParent、length、exists、isFile、isDirectory

```elixir
System.out.println("文件名字=" + file.getName());
System.out.println("文件绝对路径=" + file.getAbsolutePath());
System.out.println("文件父级目录=" + file.getParent());
System.out.println("文件大小(字节)=" + file.length());
System.out.println("文件是否存在=" + file.exists());//T
System.out.println("是不是一个文件=" + file.isFile());//T
System.out.println("是不是一个目录=" + file.isDirectory());//F
```

## 目录的操作及删除

 mkdir创建一级目录、mkdirs创建多级目录、delete删除空目录或文件

# IO流

![](/images/feishu/VQKubMEXToOdn1xh7Q8c750M.png)

## 原理

1. I/O是Input/Output的缩写，用于处理数据传输如读/写文件，网络通讯等。
1. Java程序中，对于数据的输入/输出操作以”流(stream)"的方式进行。
1. java.io包下提供了各种“流”类和接口，用以获取不同种类的数据，并通过方法输入或输出数据
1. 输入input: 读取外部数据（磁盘、光盘等存储设备的数据)到程序（内存）中。
1. 输出output: 将程序（内存）数据输出到磁盘、光盘等存储设备中
## 节点流和处理流

1. 节点流可以从一个特定的数据源读写数据，如FileReader、FileWriter
1. 处理流(也叫包装流)是“连接”在已存在的流（节点流或处理流）之上，为程序提供更为强大的读写功能，如BufferedReader、BufferedWriter
![](/images/feishu/U4qrbnX9ZoIZLXxFio6cFADE.png)

### 处理流例子：BufferReader

![](/images/feishu/NIQobsmsJolAvnxdBC2ccvHZ.png)

BufferedReader类中，有属性Reader,即可以封装一个节点流，该节点流可以是任意的.只要是Reader的子类。

即向上转型。操作对象可以有许多种了，不局限在一种数据源上【修饰器模式】

### 节点流和处理流的区别和联系

- 处理流的功能主要体现在以下两个方面:
  1. 性能提高：主要以增加缓冲的方式来提高输入输出的效率。
  1. 操作便捷：处理流可能提供了一系列便捷的方法来一次输入输出大批量的数据，使用更加灵活方便
## 分类

- 按操作数据单位不同分为：字节流（8bit)，字符流（(按字符）
- 按数据流的流向不同分为：输入流，输出流
- 按流的角色的不同分为：节点流，处理流/包装流
![](/images/feishu/EFZvbXA5GoQfVmxBgOrcM2Jm.png)

1)Java的IO流共涉及40多个类，都是从如上4个抽象基类派生的。

2)由这4个类派生出来的子类名称都是以其父类名作为子类名后缀。

### InputStream:字节输入流

InputStream抽象类是所有类字节输入流的超类



InputStream 常用的子类

1. FilelnputStream:文件输入流
1. BufferedlnputStream:缓冲字节输入流
1. ObjectlnputStream:对象字节输入流
![](/images/feishu/GyBjbNbO4oUQOqx6qnmcza1q.png)

#### 例子

读取一个字节

### OutputStream:字节输出流

![](/images/feishu/OrKgbLwCVoDaIqxq4kTcTGsE.png)

1. new File0utputStream(filePath）创建方式，写入内容会覆盖原来的内容
1. new File0utputStream(filePath，true）创建方式，写入内容是追加到文件后面
### FileReader和 FileWriter字符流

FileReader和 FileWriter是字符流，即按照字符来操作io

#### FileReader相关方法：

1. new FileReader(File/String)
1. read:每次读取单个字符，返回该字符，如果到文件末尾返回-1
1. read(char[])：批量读取多个字符到数组，返回读取到的字符数，如果到文件末尾返回-1
相关API:

  1. new String(char[]):将char[]转换成String
  1. new String(char[],off,len):将char[]的指定部分转换成String
#### FileWriter常用方法

1. new FileWriter(File/String)：覆盖模式，相当于流的指针在首端
1. new FileWriter(File/String,true):追加模式，相当于流的指针在尾端
1. write(int):写入单个字符
1. write(char[]):写入指定数组
1. write(char[],off,len):写入指定数组的指定部分
1. write(string）：写入整个字符串
1. write(string,off,len):写入字符串的指定部分
相关API： String类： toCharArray:将String转换成char[]

- 注意:
FileWriter使用后，必须要关闭(close)或刷新(flush)，否则写入不到指定的文件！

### 处理流-BufferedReader和BufferedWriter

1. BufferedReader 和 BufferedWriter属于字符流，是按照字符来读取数据的
1. 关闭时，只需要关闭外层流即可
注意：

     因为Reader和Writer是按字符读取，因此不能操作二进制文件(字节文件)，比如图片，音乐，造成读取数据错误

```xml
String filePath = "e:\\a.java";
//创建bufferedReader
BufferedReader bufferedReader = new BufferedReader(new FileReader(filePath));
String Line；//按行读取，效率高
//说明
//1.bufferedReader.readLine(）是按行读取文件
//2.当返回null时，表示文件读取完毕
while ((line = bufferedReader.readLine())!= null){
System.out.printin(Line);
}

//关闭流，这里注意，只需要关闭 BufferedReader，因为底层会自动的去关闭
bufferedReader.close();
```

```yaml
bufferedWriter.newLine();//插入一个和系统相关的换行
```

#### 实现拷贝

```yaml
//1.创建缓冲流对象，套接在指定的节点流基础上
BufferedReader br = new BufferedReader(new FileReader("d:\\a.java"));
BufferedWriter bw = new BufferedWriter(new FileWriter("d:\\copya.java"));
//2.边读边写
String line;
while((line=br.readLine())!=null){
bw.write(line);
bw.newLine();
}
//3.关闭
bw.close();
br.close();
```

### 处理流-BufferedInputStream和BufferedOutputStream

可以完成二进制拷贝，也可以操作文本文件



BufferedInputStream是字节流，在创建 BufferedlnputStream时，会创建一个内部缓冲区数组.

![](/images/feishu/WFfLbW60eo6NZsx2BNpcIZBr.png)

![](/images/feishu/NWm8bXkehon3zxx2SHbcv9Ip.png)

BufferedOutputStream是字节流，实现缓冲的输出流，可以将多个字节写入底层输出流中，而不必对每次字节写入调用底层系统

![](/images/feishu/CEggb4GJHouueOxAVEJcw1Dw.png)



![](/images/feishu/ADecbjR05oKFeLxcWelcTrvt.png)

### 对象流-ObjectlnputStream和ObjectOutputStream

ObjectOutputStream提供序列化功能，ObjectlnputStream 提供反序列化功能



#### 序列化和反序列化

1. 序列化就是在保存数据时，保存数据的值和数据类型
1. 反序列化就是在恢复数据时，恢复数据的值和数据类型
1. 需要让某个对象支持序列化机制，则必须让其类是可序列化的，为了让某个类是可序列化的，该类必须实现如下两个接口之一:
  - Serializable//这是一个标记接口，没有方法
  - Externalizable//该接口有方法需要实现，因此一般使用上面的 Serializable接口


- 序列化
```elixir
// 1.创建流对象
ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("src\\data.dat"));
//2.写入对象（序列化)
//注意100在保存时，以Integer进行装箱Integer实现了 Serializable
oos.writelnt(100);//将整型值100写入流中
// Boolean实现了 Serializable
oos.writeBoolean(true):
// Charater实现了 Serializable
oos.writeChar('a');
// Double实现了 Serializable
oos.writeDouble(9.5):
//String实现了 Serializable
oos.writeUTF("张三丰");//写入整个字符串
// Dog实现了 Serializable
oos.writeObject(new Dog("小黄"，10));//序列化对象
oos.writeObject(new Dog("小花",3));//序列化对象
oos.writeObject(new Dog("小白",2));//序列化对象
// 3.关闭
oos.close();
System.out.println("以序列的方式保存成功"):
```

- 反序列化
顺序要一致

```elixir
// 1.创建流对象
ObjectlnputStream ois = new ObjectlnputStream(new FilelnputStream("src\\data.dat"));
//2.读取，注意顺序
System.out.println(ois.readlnt());
System.out.println(ois.readBoolean()):
System.out.println(ois.readChar0)):
System.out.println(ois.readDouble0));
System.out.println(ois.readUTFO);
System.out.println(ois.readObject());
System.out.println(ois.readObject());
System.out.println(ois.readObject());
// 3.关闭
ois.close();
System.out.println("以反序列化的方式读取(恢复)成功");
```

#### 注意事项和细节说明

1. 读写顺序要一致
1. 要求序列化或反序列化对象，需要实现 Serializable
1. 序列化的类中建议添加SerialVersionUID,为了提高版本的兼容性
1. 序列化对象时，默认将里面所有属性都进行序列化，但除了static或transient修饰的成员
1. 序列化对象时，要求里面属性的类型也需要实现序列化接口
1. 序列化具备可继承性，也就是如果某类已经实现了序列化，则它的所有子类也已经默认实现了序列化
### 标准输入输出流

System.in标准输入            InputStream            BufferedInputStream         键盘

System.out标准输出          PrintStream             PrintStream                     显示器



- 传统方法System.out.println（“”)；是使用out 对象将数据输出到显示器
- 传统的方法，Scanner是从标准输入键盘接收数据
### 转换流

1. InputStreamReader:Reader的子类，可以将InputStream(字节流）包装成Reader(字符流）
1. OutputStreamWriter:Writer的子类，实现将OutputStream(字节流）包装成Writer(字符流）
1. 处理纯文本数据时，使用字符流效率更高，并可有效解决中文问题，所以建议将字节流转换成字符流
1. 可以在使用时指定编码格式(比如 utf-8,gbk，gb2312，ISO8859-1等）
### 打印流-PrintStream 和 PrintWriter

打印流只有输出流，没有输入流

```yaml
PrintSream out = System.out;
out.print("john");
//可以使用我们写入方法，写入到标准输出即显示器，效果一样
//out.write("john".getBytes());
out.close();
//重定向输出设备,到文件
System.setOut(new PrintStream("e:\\t1.txt"));
//写入内容
//System.out.println("韩顺平教育”);
```

```yaml
//说明： autoFlush-boolean变量；如果为true，则println、printf或format 方法将刷新输出缓冲区
//PrintWriter pw = new PrintWriter(new FileWriter("d:\\b.txt"), true);
PrintWriter pw = new PrintWriter(new FileWriter("e:\\t3.txt"));
//如果写的是System.out就是打印(输出)到默认设备显示器
//PrintWriter pw = new PrintWriter(System.out);
pw.println("hi韩顺平教育”);//打印(输出)到文件
pw.write("hi 架构师”);//打印(输出)到文件
pw.close0;// close是刷新(flush)+关闭,才会把内容写进文件
```

# Properties类

父类是Hashtable，即为底层实现



1. 专门用于读写配置文件的集合类
  - 配置文件的格式：
键=值

键=值

1. 注意：键值对不需要有空格，值不需要用引号。默认类型是String
1. Properties的常见方法
ldad：加载配置文件的键值对到Properties对象

list:将数据显示到指定设备

getProperty(key):根据键获取值

setProperty(key,value):设置键值对到Properties对象

store:将Properties中的键值对存储到配置文件，在idea中，保存信息到配置文件，如果含有中文,会存储为unicode码



http://tool.chinaz.com/tools/unicode.aspx unicode码查询工具



- 传统方法读取文件中的ip
```yaml
public class Properties01 {
public static void main(String[] args) throws IOException {
//读取mysqL.properties 文件，并得到ip，user 和 pwd
BufferedReader br = new BufferedReader(new FileReader("src\\mysql.properties"));
String Line ="";
while ((Line = br.readLine()）!= null）{//循环读取
String[] split = Line.split("=");
//如果我们要求指定的ip值
if("ip".equals(split[0])){
System.out.println(split[0]+"值是："+ split[1]);
}
}
br.close();
}
```

- 使用Properties类
```yaml
//1.创建Properties对象
Properties pro = new PropertiesO;
//2.读取配置文件（将文件数据->内存pro)
pro.load(new FileReader("src\\mysql.properties"));
//3.遍历
//全部显示
pro.list(System.out);
//根据键获取值
String name = pro.getProperty("name");
String password = pro.getProperty("pwd");
System.out.println(name +"\t"+ password);
```

```yaml
// 1.创建Properties集合对象
Properties pro = new Properties();
//2.向Properties中添加键值对信息
//该文件没有这个key，则创建。有则修改。（Hashtable）
pro.setProperty("charset","utf-8");
pro.setProperty("port","3306");
pro.setProperty("name"，"天津");
//存储到文件中（pro——>文件）
pro.store(new FileOutputStream("src\\mysql2.properties"), null);//null处可以改为写入注释
//注释在文件首行生成 格式：#内容
```

