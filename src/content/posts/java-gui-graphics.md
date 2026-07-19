---
title: "Java GUI 绘图入门"
date: 2026-07-19
tags: ["JavaSE"]
summary: "坐标原点位于左上角，以像素为单位。 第一个是x坐标，表示当前位置为水平方向，距离坐标原点x个像素； 第二个是y坐标，表示当前位置为垂直方向，距离坐标原点y个像素。 /images/feishu/Dm9Ub0TzwoBkh4xafrccSsH"
draft: false
---

# 坐标体系

坐标原点位于左上角，以像素为单位。

第一个是x坐标，表示当前位置为水平方向，距离坐标原点x个像素；

第二个是y坐标，表示当前位置为垂直方向，距离坐标原点y个像素。

![](/images/feishu/Dm9Ub0TzwoBkh4xafrccSsH9.png)

若计算机显示器的分辨率是800×600，表示计算机屏幕上的每一行由800个点组成，共有600行，整个计算机屏幕共有480000个像素。

像素是一个密度单位而厘米是长度单位，两者无法比较

# 示例

```yaml
import javax.swing.*;
import java.awt.*;

public class Draw extends JFrame{//JFrame 对应窗口 ，可以理解成一个画框。

    //定义画板
    private MyPanel mp = null;
    public static void main(String[] args) {
        new  Draw();
    }

    public Draw() {//构造器
        //初始化面板
        mp = new MyPanel();//面板放入窗口
        this.add(mp);
        this.setTitle("Draw");
        this.setSize(400,300);//窗口大小
        this.setVisible(true);//可以显示
    }

}

//MyPanel对象就是一个画板
//下面g可理解为一支画笔
// Graphice提供多种绘图方法

class MyPanel extends JPanel {
    @Override
    public void paint(Graphics g) {
        super.paint(g);//调用父类方法完成初始化
        g.drawOval(10,10,100,100);
        //（x,y,width,hight）其中x，y为图形左上角点坐标，宽，高
        g.setColor(Color.*RED*);
        g.drawLine(100,100,100,200);
        g.drawRect(10,10,100,100);
        g.drawOval(10,10,100,300);
        g.fillRect(200,200,100,100);
        g.fillOval(100,100,100,100);
        //获取图片资源,..../a.png 表示在该项目根目录获取该图片资源
        Image image = Toolkit.*getDefaultToolkit*().getImage(MyPanel.class.getResource("/a.png"));
        g.drawImage(image,0,0,100,100,this);
        g.setColor(Color.*BLUE*);
        g.setFont(new Font("隶书",Font.*BOLD*,50));
        g.drawString("早上好",100,100);
    }
}
```

```
this.setDefaultCloseOperation(JFrame.*EXIT_ON_CLOSE*);
//点击x关闭窗口，程序完全退出.
//否则jvm保持运行
```

# 绘图原理

- Component类提供了两个和绘图相关最重要的方法:
  1. paint(Graphics g)绘制组件的外观
  1. repaint（)刷新组件的外观。


- 当组件第一次在屏幕显示的时候，程序会自动的调用paint()方法来绘制组件。
- 在以下情况paint()将会被调用：(监听机制)
  1. 窗口最小化再最大化
  1. 窗口的大小发生变化
  1. repaint函数被调用
思考题：如何证明上面的三种情况，会调用paint()方法

# Graphics类

1. 画直线drawLine(int x1,int y1,int x2,int y2)
1. 画矩形边框 drawRect(int x, int y, int width, int height)
1. 画椭圆边框 drawOval(int x, int y, int width, int height)
1. 填充形 fillRect(int x, int y, int width, int height)
1. 填充椭圆 fillOval(int x, int y, int width, int height)
1. 画图片drawlmage(lmage img, int x, int y..)
```
//获取图片资源,..../a.png 表示在该项目根目录获取该图片资源
Image image = Toolkit.*getDefaultToolkit*().getImage(MyPanel.class.getResource("/a.png"));
g.drawImage(image,0,0,100,100,this);
```

![](/images/feishu/V1FrbwHOmobQ9uxs9uLcqTPq.png)

     放在src下

1. 画字符串 drawString(String str, int x, int y)
```
g.setColor(Color.*BLUE*);
g.setFont(new Font("隶书",Font.*BOLD*,50));
g.drawString("早上好",100,100);//定位在字符串左下角。
```

1. 设置画笔的字体 setFont(Font font)
1. 设置画笔的颜色 setColor(Color c)
```
g.setColor(Color.*RED*);
g.setColor(Color.*RLUE*);
```

![](/images/feishu/MiQkbiu6ooHf5SxgjLLcVb2c.png)



