---
title: "Java 网络编程入门"
date: 2026-07-19
tags: ["JavaSE"]
summary: "/images/feishu/STsGb5FTKoFF7Qx061EcKYzg.png 1.例如www.baidu.com 2.好处：为了方便记忆，解决记ip的困难 3.概念：将ip地址映射成域名，通过HTTP协议 1.概念：用于标识计算机"
draft: false
---

# 概念

## 网络通信

## 网络

## ip地址

![](/images/feishu/STsGb5FTKoFF7Qx061EcKYzg.png)

## 域名

1.例如www.baidu.com

2.好处：为了方便记忆，解决记ip的困难

3.概念：将ip地址映射成域名，通过HTTP协议

## 端口号

1.概念：用于标识计算机上某个特定的网络程序

2.表示形式：以整数形式，端口范围0~65535[2个字节表示端口0~2^16-1]

3.0~1024已经被占用，比如 ssh 22,ftp 21,smtp 25 http 80

4.常见的网络程序端口号：

## 网络通信协议

网络编程中，数据的组织形式

>协议(tcp/ip)

TCP/IP(Transmission Control Protocol/lnternet Protocol)的简写，中文译名为传输控制协议/因特网互联协议，又叫网络通讯协议，这个协议是Internet最基本的协议、Internet国际互联网络的基础，简单地说，就是由网络层的IP协议和传输层的TCP协议组成的。

![](/images/feishu/Fy9KbRtWrojKi1xBZwRcFCSu.png)

## TCP 和UDP

### TCP协议：传输控制协议

1.使用TCP协议前，须先建立TCP连接，形成传输数据通道

2.传输前，采用”三次握手”方式，是可靠的

3.TCP协议进行通信的两个应用进程：客户端、服务端

4.在连接中可进行大数据量的传输

5.传输完毕，需释放已建立的连接，效率低

### UDP协议：用户数据协议

1.将数据、源、目的封装成数据包，不需要建立连接

2.每个数据包的大小限制在64K内，不适合传输大量数据

3.因无需连接，故是不可靠的

4.发送数据结束时无需释放资源(因为不是面向连接的)，速度快

5.举例：短信

# InetAddress类

## 相关方法

1.获取本机InetAddress对象 getLocalHost

2.根据指定主机名/域名获取ip地址对象 getByName

3.获取InetAddress对象的主机名 getHostName

4.获取InetAddress对象的地址 getHostAddress

# Socket

1.套接字(Socket)开发网络应用程序被广泛采用，以至于成为事实上的标准。

2.通信的两端都要有Socket，是两台机器间通信的端点

3.网络通信其实就是Socket间的通信.

4.Socket允许程序把网络连接当成一个流，数据在两个Socket间通过IO传输。

5.一般主动发起通信的应用程序属客户端，等待通信请求的为服务端

# TCP网络通信编程

## 基本介绍

1.基于客户端一服务端的网络通信

2.底层使用的是TCP/IP协议

3.应用场景举例：客户端发送数据，服务端接受并显示

4.基于Socket的TCP编程

![](/images/feishu/SNZhbh6Kpo1HAvxvkLDcva0m.png)

### 例子

服务端

```yaml
package TCP;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.ServerSocket;
import java.net.Socket;

public class SocketTCP01Server {
    public static void main(String[] args) throws IOException {
        // 思路
        // 1. 在本机的 9999 端口监听，等待连接
        // 细节：要求在本机没有其它服务在监听 9999
        // 细节：这个 ServerSocket 可以通过 accept() 返回多个 Socket(多个客户端连接服务器的并发)
        ServerSocket serverSocket = new ServerSocket(9999);

        System.*out*.println("服务器端，在 9999 端口监听，等待连接.");
        // 2. 当没有客户端连接 9999 端口时，程序会 阻塞，等待连接
        // 如果有客户端连接，则会返回 Socket 对象，程序继续

        Socket socket = serverSocket.accept();

        System.*out*.println("服务器端 socket = " + socket.getClass());

        // 3. 通过 socket.getInputStream() 读取客户端写入到数据通道的数据，显示

        InputStream inputStream = socket.getInputStream();
        // 4. IO 读取

        byte[] buf = new byte[1024];

        int readLen = 0;

        while ((readLen = inputStream.read(buf)) != -1) {
            System.*out*.println(new String(buf, 0, readLen)); // 根据读取到的实际长度，显示内容。
        }
        //5.获取socket相关联的输出流
        OutputStream outputStream = socket.getOutputStream();
        outputStream.write("hello, client".getBytes());
        //设置结束标记
        socket.shutdownOutput();
        //6.关闭流和 socket
        outputStream.close();
        inputStream.close();
        socket.close();
        serverSocket.close();//关闭
    }
}
```

客户端

```yaml
package TCP;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.Socket;

*/***
* * @author 韩顺平*
* * @version 1.0*
* * 客户端，发送 "hello, server" 给服务端*
* */*
public class SocketTCP01Client {
    public static void main(String[] args) throws IOException {
        // 思路
        // 1. 连接服务端 (ip，端口)
        // 解读: 连接本机的 9999 端口，如果连接成功，返回 Socket 对象
        Socket socket = new Socket(InetAddress.*getLocalHost*(), 9999);
        System.*out*.println("客户端 socket 返回=" + socket.getClass());
        // 2. 连接上后，生成 Socket，通过 socket.getOutputStream()
        // 得到和 socket 对象关联的输出流对象
        OutputStream outputStream = socket.getOutputStream();
        // 3. 通过输出流，写入数据到 数据通道
        outputStream.write("hello, server".getBytes());
        //设置结束标记
        socket.shutdownOutput();
        //4.获取和socket关联的输入流.读取数据（字节），并显示
        InputStream inputStream = socket.getInputStream();
        byte[] buf = new byte[1024];
        int readLen = 0;
        while ((readLen = inputStream.read(buf)) != -1) {
            System.*out*.println(new String(buf, 0, readLen));
        }
        //5.关闭流对象和socket，必须关闭
        inputStream.close();
        outputStream.close();
        socket.close();
        System.*out*.println("客户端退出...");
    }
}
```

![](/images/feishu/QwlGbzyu8oNwkVxJVY8cDUDv.png)

# netstat指令

当客户端连接到服务端后，实际上客户端也是通过一个端口和服务端进行通讯的，这个端口是TCP/IP 来分配的，是不确定的，是随机的.

1. netstat-an可以查看当前主机网络情况，包括端口监听情况和网络连接情况
1. netstat-an| more 可以分页显示
1. 要求在dos控制台下执行
![](/images/feishu/YbP1b9WYgobqWkxKzF1cs8xN.png)

1. Listening表示某个端口在监听
1. 如果有一个外部程序(客户端)连接到该端口，就会显示一条连接信息
1. 可以输入ctrl+c退出
- 终端管理员 
输入netstat -anb | more:

# UDP网络通信编程[了解]

## 基本介绍

1. 类 DatagramSocket 和 DatagramPacket[数据包/数据报]实现了基于UDP协议网络程序。
1. UDP数据报通过数据报套接字 DatagramSocket 发送和接收，系统不保证UDP数据报一定能够安全送到目的地，也不能确定什么时候可以抵达。
1. DatagramPacket对象封装了UDP数据报，在数据报中包含了发送端的IP地址和端口号以及接收端的IP地址和端口号
1. UDP协议中每个数据报都给出了完整的地址信息，因此无须建立发送方和接收方的连接
![](/images/feishu/YLJ9bTm3Iojlu5xXreKct8wH.png)

## 基本流程

1.核心的两个类/对象 DatagramSocket与DatagramPacket

2.建立发送端，接收端（没有服务端和客户端概念）

3.发送数据前，建立数据包/报DatagramPacket对象

4.调用DatagramSocket的发送、接收方法

5.关闭DatagramSocket

## 例子

```yaml
import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;

public class UDPReceiverA {
    public static void main(String[] args) throws IOException {
        //1. 创建一个 DatagramSocket 对象，准备在 9999 接收数据
        DatagramSocket socket = new DatagramSocket(9999);
        
        //2. 构建一个 DatagramPacket 对象，准备接收数据
        // 一个数据包最大 64k
        byte[] buf = new byte[1024];
        DatagramPacket packet = new DatagramPacket(buf, buf.length);
        
        //3. 调用接收方法，将通过网络传输的 DatagramPacket 对象填充到 packet 对象
        // 提示：当有数据包发送到本机的 9999 端口时，就会接收到数据
        // 如果没有数据包发送到本机的 9999 端口，就会阻塞等待。
        System.out.println("接收端 A 等待接收数据.");
        socket.receive(packet);

        //4. 可以把 packet 进行拆包，取出数据，并显示
        int length = packet.getLength(); // 实际接收到的数据字节长度
        byte[] data = packet.getData(); // 接收到数据
        String s = new String(data, 0, length);
        System.out.println(s);

        // === 回复信息给 B 端 ===
        // 将需要发送的数据，封装到 DatagramPacket 对象
        data = "好的，明天见".getBytes();
        // 说明：封装的 DatagramPacket 对象 data 内容字节数组, data.length, 主机(IP), 端口
        packet = new DatagramPacket(data, data.length, 
                                    InetAddress.getByName("192.168.12.1"), 9998);
        socket.send(packet); // 发送

        //5. 关闭资源
        socket.close();
        System.out.println("A 端退出...");
    }
}
```

```yaml
import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;

public class UDPSenderB {
    public static void main(String[] args) throws IOException {
        //1. 创建 DatagramSocket 对象，准备在 9998 端口接收数据
        DatagramSocket socket = new DatagramSocket(9998);
        
        //2. 将需要发送的数据，封装到 DatagramPacket 对象
        byte[] data = "hello 明天吃火锅~".getBytes();
        // 说明：封装的 DatagramPacket 对象 data 内容字节数组, data.length, 主机(IP), 端口
        DatagramPacket packet = new DatagramPacket(data, data.length, 
                                                   InetAddress.getByName("192.168.12.1"), 9999);
        socket.send(packet);
        
        //3. 接收从 A 端回复的信息
        // (1) 构建一个 DatagramPacket 对象，准备接收数据
        // 一个数据包最大 64k
        byte[] buf = new byte[1024];
        packet = new DatagramPacket(buf, buf.length);
        
        // (2) 调用接收方法，将通过网络传输的 DatagramPacket 对象填充到 packet 对象
        // 提示：当有数据包发送到本机的 9998 端口时，就会接收到数据
        // 如果没有数据包发送到本机的 9998 端口，就会阻塞等待
        socket.receive(packet);
        
        // (3) 可以把 packet 进行拆包，取出数据，并显示
        int length = packet.getLength(); // 实际接收到的数据字节长度
        data = packet.getData(); // 接收到数据
        String s = new String(data, 0, length);
        System.out.println(s);
        
        // 关闭资源
        socket.close();
    }
}
```

# 

 

