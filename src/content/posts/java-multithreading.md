---
title: "Java 多线程基础"
date: 2026-07-19
tags: ["JavaSE"]
summary: "进程是指运行中的程序。启动一个进程，操作系统就会为该进程分配内存空间。 进程是程序的一次执行过程，或是正在运行的一个程序。是动态过程：有它自身的产生、存在和消亡的过程 Esc + shift+ctrl 任务管理器 线程由进程创建的，是进程的"
draft: false
---

# 概念

## **进程**

- 进程是指运行中的程序。启动一个进程，操作系统就会为该进程分配内存空间。
- 进程是程序的一次执行过程，或是正在运行的一个程序。是动态过程：有它自身的产生、存在和消亡的过程
Esc + shift+ctrl 任务管理器

## 线程

- 线程由进程创建的，是进程的一个实体
- 一个进程可以拥有多个线程，如同时进行多个下载任务
### 单线程：

同一个时刻，只允许执行一个线程

### 多线程：

同一个时刻，可以执行多个线程，比如：—个qq进程，可以同时打开多个聊天窗口,一个迅雷进程，可以同时下载多个文件

## 井发：

同一个时刻，多个任务交替执行，造成一种“貌似同时”的错觉，简单的说，单核cpu实现的多任务就是并发。

## 井行：

同一个时刻，多个任务同时执行。多核cpu可以实现并行。

```yaml
public class text {
    public static  void main(String[] args) {

        Runtime runtime = Runtime.*getRuntime*();
        //获取当前电脑的cpu数量
        int cpuNums = runtime.availableProcessors();
        System.*out*.println("cpuNums: " + cpuNums);
    }
}
```

# Thread类

## 例子

```yaml
public class Print {
    public static void main(String[] args) {
        //创建一个对象
        Cat cat = new Cat();
        cat.start();//启动线程
    }
}

//继承Thread类 可以作为线程使用
class Cat extends Thread{
    @Override
    public void run() {//重写run方法以实现业务逻辑
        while (true) {
            System.*out*.println("喵");
            try {//ctrl + alt + t 快捷生成
                Thread.*sleep*(1000);//休眠一秒
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
        }
    }
}
```

## 机制

![](/images/feishu/UuwxbKZZaoBvtKxUMHScjEOA.png)

可以使用jconsole工具监视管理控制台

local终端输入jconsloe回车即可

- 当main线程启动一个子线程 Thread-0，主线程不会阻塞，会继续执行
- 这时主线程和子线程交替执行
- 主线程结束若子线程仍在进行 ，不会造成进程结束
## Start

主线程直接调用run方法，将会用主线程执行，没有开子线程，造成阻塞，串行化。所以需要调用start方法启动线程

### 源码

```yaml
//(1)
public synchronized void start() {
    start0();
}
//(2)
//start0(）是本地方法，是JVM调用，底层是c/c++实现
//真正实现多线程的效果，是start0()，而不是 run
private nativevoid start0();
```

![](/images/feishu/WiMBbULaeocLoKxtZyIcVkwR.png)

# Runnable接口

- java是单继承的，在某些情况下一个类可能已经继承了某个父类。
    这时在用继承Thread类方法来创建线程显然不可能了。

- java设计者们提供了另外一个方式创建线程，就是通过实现Runnable接口来创建线程
## 例子

```yaml
public class runnable {
    public static void main(String[] args) {
        Dog dog = new Dog();
        //不能通过start调用
        //创建Thread对象，把dog对象（实现Runnable），放入Thread
        Thread thread = new Thread(dog);
        thread.start();//底层使用了一种设计模式【代理模式】

    }
}

class Dog implements  Runnable{//通过实现Runnable接口开发线程
    int i=0;
    @Override
    public void run() {
            while(true){
                System.*out*.println("汪" + ++i +Thread.*currentThread*().getName());
                try {
                    Thread.*sleep*(1000);
                } catch (InterruptedException e) {
                    throw new RuntimeException(e);
                }
                if (i==10){
                    break;
                }
            }
    }
}
```

## 代理模式

底层使用了一种设计模式【代理模式】

### 实现机制

例子

```yaml
//线程代理类,模拟了一个最简单的Thread
class ThreadProxy inipLements Runnabte {//你可以把Proxy类当做 ThreadProxy

    private Runnable target = null;//属性，类型是 Runnable
    
    @Override
    public void run0() {
        if(target != null){
            target.run();
        }
    }
    
    public ThreadProxy(Runnable target){
        this.target = target;
    }
    
    public void start(){
        start0();//这个方法时真正实现多线程方法
    }

    public void start0(){
        run()；
    }
    
}
```

# 多线程

![](/images/feishu/LUYEb69yYoHJbNx7jG9crqPm.png)

## 存在问题

![](/images/feishu/JdzIbX4bfo8dnqxDalRcSg9F.png)

## 线程终止

- 当线程完成任务后，会自动退出。
- 还可以通过使用变量来控制run方法退出的方式停止线程，即通知方式
```yaml
//如果希望main线程去控制t1线程的终止，必须可以修改Loop
//让t1退出run方法，从而终止t1线程->通知方式
//让主线程休眠10秒，再通知t1线程退出

System.out.println("main线程休眠10s...")；
Thread.sleep(10 * 1000);
t1.setLoop(false); 
```

```yaml
//继承线程的类
    private boolean Loop = true;

    @override
    public void run(){
        while(loop){
           //...
        {
```

## 线程同步机制Synchronized

- 多线程编程时，一些敏感数据不允许被多个线程同时访问，使用同步访问技术，保证数据在任何时刻，最多有一个线程访问，以保证数据的完整性。
- 线程同步，即当有一个线程在对内存进行操作时，其他线程都不可以对这个内存地址进行操作。直到该线程完成操作，其他线程才能对该内存地址进行操作。
### 用法

1. 同步代码块
```yaml
synchronized(对象）{//得到对象的锁，才能操作同步代码
    //需要被同步代码；
}    
```

1. synchronized还可以放在方法声明中，表示整个方法为同步方法
```yaml
public synchronized void m (String name){
    //需要被同步的代码
}
```

### 例子

多窗口售票问题

```yaml
public class sell {
    public static void main(String[] args) {
        Sellticket sellticket = new Sellticket();

        Thread t1 = new Thread(sellticket);
        Thread t2 = new Thread(sellticket);
        Thread t3 = new Thread(sellticket);

        t1.start();
        t2.start();
        t3.start();
    }

}

//使用synchronized实现线程通同步
class Sellticket implements Runnable{
    private static int  *num *= 100;
    private boolean loop =  true;

    public synchronized void sell(){//同步方法
        if (*num *<= 0) {
            System.*out*.println(Thread.*currentThread*().getName() +"窗口售尽");
            loop = false;
            return ;
        }

        try {
            Thread.*sleep*(50);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }

        System.*out*.println("窗口" + Thread.*currentThread*().getName() + "卖出一张票  " + "剩余票数" + --*num*);
    }

    @Override
    public void run() {
        while(loop) {
            sell();
        }
    }
}
```

代码块

```yaml
public /*synchronized*/ void sell(){//同步方法
    synchronized (this){//互斥锁还在this对象上
        if (*num *<= 0) {
            System.*out*.println(Thread.*currentThread*().getName() +"窗口售尽");
            loop = false;
            return ;
        }

        try {
            Thread.*sleep*(50);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }

        System.*out*.println("窗口" + Thread.*currentThread*().getName() + "卖出一张票  " + "剩余票数" + --*num*);

    }
}
```

![](/images/feishu/CDPJb6htyoBUhOxQhLacKbAs.png)

### 原理

#### 互斥锁

1. Java语言中，引入了对象互斥锁的概念，来保证共享数据操作的完整性。
1. 每个对象都对应于一个可称为“互斥锁”的标记，保证在任一时刻，只能有一个线程访问该对象。
1. 关键字synchronized 与对象的互斥锁联系。当某个对象synchronized修饰时，常表明该对象在任一时刻只能由一个线程访间
1. 同步的局限性：导致程序的执行效率降低
1. 同步方法(非静态的）的锁可以是this，也可以是其他对象（要求是同一个对象）
1. 同步方法（静态的）的锁为当前类本身。
  - 同步方法如果没有使用static修饰：默认锁对象为this
  - 如果方法使用static修饰，默认锁对象：当前类.class


实现的落地步骤：

  - 先分析上锁的代码
  - 选择同步代码块或同步方法
  - 要求多个线程的锁对象为同一个即可！


#### 死锁

多个线程都占用了对方的锁资源

```yaml
//下面业务逻辑的分析
//1.如果fag 为T，线程A 就会先得到/特有o1 对象锁，然后尝试去获取 o2 对象锁
//2.如果线程A 得不到 o2 对象锁，就会BLocked
//3.如果fLag为F，线程B就会先得到/特有o2 对象锁，然后尝试去获取o1对象锁
//4.如果线程邓得不到o2 对象锁，就会BLocked
        if (flag) {
            synchronized (o1) {//对象互斥锁，下面是同步代码
                System.*out*.println(Thread.*currentThread*().getName() + "进入1");
                synchronized (o2) {
                    System.*out*.println(Thread.*currentThread*().getName() + "进入2");
                }
            }else{
                synchronized (o2) {
                    System.*out*.println(Thread.*currentThread*().getName() + "进入3");
                    synchronized (o2) {
                        System.*out*.println(Thread.*currentThread*().getName() + "进入4");
                    }
                }
```

#### 释放锁

- 下面操作会释放锁
  1. 当前线程的同步方法、同步代码块执行结束
案例：上厕所，完事出来

  1. 当前线程在同步代码块、同步方法中遇到break、return.
案例：没有正常的完事，经理叫他修改bug，不得已出来

  1. 当前线程在同步代码块、同步方法中出现了未处理的Error或Exception，导致异常结束
案例：没有正常的完事，发现忘带纸，不得已出来

  1. 当前线程在同步代码块、同步方法中执行了线程对象的wait()方法，当前线程暂停。并释放锁。
案例：没有正常完事，觉得需要酝酿下，所以出来等会再进去

- 下面操作不会释放锁
  1. 线程执行同步代码块或同步方法时，程序调用Thread.sleep0、Thread.yield(方法暂停当前线程的执行不会释放
案例：上厕所，太困了，在坑位上眯了一会

  1. 线程执行同步代码块时，其他线程调用了该线程的suspend()方法将该线程挂起，该线程不会释放锁。
提示：应尽量避免使用suspend()和resume()来控制线程，不推荐使用

# 常用方法

1. start 底层会创建新的线程，调用run，run就是一个简单的方法调用，不会启动新线程
1. 线程优先级的范围
1. interrupt，中断线程，但并没有真正的结束线程。所以一般用于中断正在休眠线程
1. sleep:线程的静态方法，使当前线程休眠
1. yield:线程的让步、让出cpu，让其他线程执行，但礼让的时间不确定，所以也不一定礼让成功
1. join:线程的插队。插队的线程一旦插队成功，则肯定先执行完插入的线程所有的任务
```elixir
1.setName//设置线程名称，使之与参数name相同
2.getName//返回该线程的名称
3.start//使该线程开始执行：Java虚拟机底层调用该线程的start0方法
4.run //调用线程对象 run方法；
5.setPriority//更改线程的优先级
6.getPriority//获取线程的优先级
7.sleep//在指定的毫秒数内让当前正在执行的线程休眠（暂停执行）
8.interrupt//中断线程
```

# 守护线程

1. 用户线程：也叫工作线程，当线程的任务执行完或通知方式结束
1. 守护线程：一般是为工作线程服务的，当所有的用户线程结束，守护线程自动结束
1. 常见的守护线程：垃圾回收机制
```yaml
T4. setDaemon(true）;
```

# 七种状态

1. NEW
尚未启动的线程处于此状态。

1. RUNNABLE
有READY与RUNNING两种状态

在Java虚拟机中执行的线程处于此状态。

1. BLOCKED
被阻塞等待监视器锁定的线程处于此状态。

1. WAITING
正在等待另一个线程执行特定动作的线程处于此状态。

1. TIMED WAITING
正在等待另一个线程执行动作达到指定等待时间的线程处于此状态。

1. TERMINATED
已退出的线程处于此状态。



- 这个图要记哦
![](/images/feishu/QEdgb9wjRorzsTx1dEXc2EFZ.png)



