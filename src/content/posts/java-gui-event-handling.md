---
title: "Java GUI 事件处理机制"
date: 2026-07-19
tags: ["JavaSE"]
summary: "光标移到KeyListener上按alt+enter可以快速重写 pascal //监听器 监听键盘事件 class MyPanel extends JPanel implements KeyListener { //字符输入触发 @Ove"
draft: false
---

# 键盘监听

光标移到KeyListener上按alt+enter可以快速重写

```pascal

//监听器 监听键盘事件
class MyPanel extends JPanel implements KeyListener {
    
    //字符输入触发
    @Override
    public void keyTyped(KeyEvent e) {

    }

    //键按下触发
    @Override
    public void keyPressed(KeyEvent e) {

    }

    //键释放触发
    @Override
    public void keyReleased(KeyEvent e) {

    }
}
```

## 例子

```yaml
package Event;

import javax.swing.*;
import java.awt.*;
import java.awt.event.KeyEvent;
import java.awt.event.KeyListener;

*/***
* * @author 梁晶*
* * 键盘控制小球移动*
* */*
public class Move extends JFrame {
    MyPanel mypanel = null;
    public static  void main(String[] args) {
        Move move = new Move();

    }

    public Move () {
        mypanel = new MyPanel();
        this.add(mypanel);
        this.setSize(500,500);
        this.addKeyListener(mypanel);//窗口JFrame 对象（面板） ，可以监听键盘事件
        this.setDefaultCloseOperation(JFrame.*EXIT_ON_CLOSE*);
        this.setVisible(true);
    }
}

//监听器 监听键盘事件
class MyPanel extends JPanel implements KeyListener {
    int x = 100;
    int y = 100;

    @Override
    public void paint(Graphics g) {
        super.paint(g);
        g.setColor(Color.*orange*);
        g.fillOval(x,y,20,20);
    }

    //字符输入触发
    @Override
    public void keyTyped(KeyEvent e) {

    }

    //键按下触发
    @Override
    public void keyPressed(KeyEvent e) {
        //System.out.println((char)e.getKeyChar() + "被按下");

        //处理移动
        if (e.getKeyCode() == KeyEvent.*VK_UP*) {
            y-=10;
            repaint();
        }
        if (e.getKeyCode() == KeyEvent.*VK_DOWN*) {
            y+=10;
            repaint();
        }
        if(e.getKeyCode()==KeyEvent.*VK_LEFT*){
            x -= 10;
            repaint();
        }
        if(e.getKeyCode()==KeyEvent.*VK_RIGHT*){
            x += 10;
            repaint();
        }
    }

    //键释放触发
    @Override
    public void keyReleased(KeyEvent e) {

    }
}
```

# 机制

java事件处理是采取“委派事件模型”，当事件发生时，产生事件的对象，会把此“信息”传递给”事件的监听者”处理，这里所说的“信息”实际上就是Java.awtevent事件类库里某个类所创建的对象，把它称为“事件的对象”。



（操作产生事件源）

![](/images/feishu/BbJGbjYIgoGsL9xxPiIc70T9.png)

- 事件源：
事件源是一个产生事件的对象，比如按钮，窗口等。

- 事件：
事件就是承载事件源状态改变时的对象，比如当键盘事件、鼠标事件、窗口事件等等，会生成一个事件对象，该对象保存着当前事件很多信息，比如KeyEvent对象有含有被按下键的Code值。java.awt.event包和javax.swing.event包中定义了各种事件类型

- 事件监听器接口：
(1)当事件源产生一个事件，可以传送给事件监听者处理

(2)事件监听者实际上就是一个类，该类实现了某个事件监听器接口比如前面我们案例中的MyPanle就是一个类，它实现了KeyListener接口，它就可以作为一个事件监听者，对接受到的事件进行处理

(3)事件监听器接口有多种，不同的事件监听器接口可以监听不同的事件，一个类可以实现多个监听接口

(4)这些接口在java.awt.event包和javax.swing.event包中定义。查看jdk 文档

# 让JFram监听panel类下的键盘事件

```yaml
public class TankGame01 extends JFrame {

    MyPanel panel = null;

    public static void  main(String[] args) {
        TankGame01 tankgame01 = new TankGame01();
    }

    public TankGame01(){
        panel = new MyPanel();
        this.add(panel);//加面板
        this.setSize(1000,800);
        this.addKeyListener(panel);//让JFram监听键盘事件
        this.setDefaultCloseOperation(*EXIT_ON_CLOSE*);
        this.setVisible(true);
    }
}
```

