---
title: "HTML 与 CSS 基础"
date: 2026-07-19
tags: ["JavaWeb"]
summary: "1. HTMLHyperText Markup Language超文本标记语言。 超文本：超越了文本的限制，比普通文本更强大。除了文字信息，还可以定义图片、音频、视频等内容. 标记语言：由标签构成的语言 HTML标签都是预定义好的。例如：使"
draft: false
---

1. HTML(HyperText Markup Language)超文本标记语言。
  - 超文本：超越了文本的限制，比普通文本更强大。除了文字信息，还可以定义图片、音频、视频等内容.
  - 标记语言：由标签构成的语言
HTML标签都是预定义好的。例如：使用<a>展示超链接，使用<img>展示图片，<video>展示视频。

HTML代码直接在浏览器中运行，HTML标签由浏览器解析。

1. CSS
CSS(Cascading Style Sheet):层叠样式表，用于控制页面的样式（表现）。

# HTML快速入门

1. 新建文本文件，后缀名改为 html
1. 编写HTML结构标签
1. 在<body>中填写内容
```plaintext
<html>
    <head>
        <title>标题</title>
    </head>
    <body>
        <h1>Hello HTML</h1>
        <img src="1.jpg"/>
    </body>
</html>
```

特点：

- HTML标签不区分大小写
- HTML标签属性值单双引号都可以
- HTML语法松散
# 标题

- 图片标签：<img>
src：指定图像的url（绝对路径/相对路径）

width：图像的宽度（像素/相对于父元素的百分比）

height：图像的高度（像素/相对于父元素的百分比）

- 标题标签：<h1>...<h6>
- 水平线标签：<hr>


![](/images/feishu/DVShbgxIfogj5lxF9oiciH0p.png)



```html
<!DOCTYPE html><!-- 文档类型为HTML -->
<html lang="en">
<head>
    <meta charset="UTF-8"><!-- 字符集为UTF-8 -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0"><!-- 设置浏览器兼容性 -->
    <title>Document</title><!-- 设置标题 -->
</head>
<body>
            <img Src="https://i2.sinaimg.cn/dy/deco/2012/0613/yocc20120613img01/news_logo.png">新浪政务>正文
            <h1>焦点访谈：中国底气 新思想夯实大国粮仓</h1>
            <hr>
            2023年03月16日 20:00 来源：央视网
            <hr>

</body>
</html>
```

# 标题样式

1. <span>标签
  - <span>是一个在开发网页时大量会用到的没有语义的布局标签
  - 特点：一行可以显示多个(组合行内元素)，宽度和高度默认由内容撑开
1. CSS选择器
  - 元素选择器：标签名...
  - id选择器：#id属性值...
  - 类选择器：.class属性值...
  - 优先级：id选择器 > 类选择器 > 元素选择器
1. CSS属性
  - color:设置文本的颜色
  - font-size：字体大小 (注意：记得加px)


CSS引入方式:

- 行内样式：写在标签的style属性中（不推荐)
属性名：属性值;

`<h1 style="xxx：xxx；xxx：xxx；”>中国新闻网</h1>`

- 内嵌样式：写在style标签中（可以写在页面任何位置，但通常约定写在head标签中）
```html
<style>
    hl {
        XXX：xxx;
        XXX：xxx;
        XXX：xxx;
        }
</style>
```

- 外联样式：写在一个单独的.css文件中（需要通过 link 标签在网页中引入）
```html
hl {
        XXX：xxx;
        XXX：xxx;
        XXX：xxx;
        }
        
        
<link rel="stylesheet" href="css/news.css">
```

- 颜色表示形式
![](/images/feishu/HkcvbbCrjofI4QxsuBFcCzu4.png)





![](/images/feishu/NVHTbG13YoIc0rxkRhRcfWhj.png)



```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>新浪新闻test</title>
    <!-- 方法2 -->
    <style>
        h2 {
            color: red;
        }
    </style>

    <!-- 方法3 -->
     <link rel="stylesheet" href="../css/news.css">
</head>
<body>
            <img Src="https://i2.sinaimg.cn/dy/deco/2012/0613/yocc20120613img01/news_logo.png">新浪政务>正文
            <!-- 方法1 -->
            <h1 style="color: gray;">焦点访谈：中国底气 新思想夯实大国粮仓</h1>
            <hr>
            2023年03月16日 20:00 来源：央视网
            <hr>
            <h2>测试</h2>
            <h3>test</h3>

</body>
</html>
```

```html
h3{
    color: green;
}
```

- css选择器：用来选取需要设置样式的元素(标签)
  - 元素选择器
```html
元素名称{
    color: red;
    }
```

```html
h1{
    color: red;
    }
```

```html
<h1>Hello CSS</h1>
```

  - id选择器（优先级最高）
```html
#id属性值{
    color:red;
    }
```

```html
#hid{
    color:red;
    }
```

```html
<h1 id="hid"> css id Selector</h1>
```

  - 类选择器（优先级次之）
```html
.class属性值（
    color: red;
    }
```

```html
.cls（
    color: red;
    }
```

```html
<h1 class="cls">CSS class Selector</h1>
```

# 超链接

1. 超链接
  - 标签:<a>
<a href="..." target="...">央视网</a>

  - 属性：
href：指定资源访问的url

target:指定在何处打开资源链接

```html
<img src="https://i2.sinaimg.cn/dy/deco/2012/0613/yocc20120613img01/news_logo.png"><a href="http://gov.sina.com.cn/"target="_self">新浪政务</a> > 正文
```

1. CSS属性
  - text-decoration：规定添加到文本的修饰，none表示定义标准的文本。
  - color：定义文本的颜色
# 正文

- 视频标签：<video>
  -  src：规定视频的 URL
  -  controls：显示播放控件
  - width：播放器的宽度
  - height：播放器的高度
- 音频标签：<audio>
  - src：规定音频的 URL
  - controls：显示播放控件
- 段落标签：<P>
- 文本加粗标签：<b>/<strong>
- 换行标签：<br>
- CSS样式
line-height:设置行高

text-indent：定义第一个行内容的缩进

text-align：规定元素中的文本的水平对齐方式

- 空格
在HTML中无论输入多少个空格，只会显示一个。

可以使用空格占位符： &nbsp;

```html
<!-- 正文 -->
<!-- 视频 -->

<video src="video/1.mp4" controls width="950px"></video>

<!-- 音频 -->
<audio src="audio/1.mp3" controls></audio>
```

```plaintext
p{
    text-indent: 35px; /* 设置首行缩进 */
    line-height: 45px; /* 设置行高 */
}
```

```plaintext
<p>
    <strong>央视网消息</strong>（《焦点访谈》）：党的十八大以来，以习近平同志为核心的党中央始终把解决粮食安全问题作为治国理政的头等大事，重农抓粮一系列政策举措有力有效。我国粮食产量站稳1.3万亿斤台阶，实现谷物基本自给、口粮绝对安全。我们把饭碗牢牢端在自己手中，为保障经济社会发展提供了坚实支撑，为应对各种风险挑战赢得了主动。连续八年1.3万亿斤，这个沉甸甸的数据是如何取得的呢？
</p>

<p>
    人勤春来早，春耕农事忙。立春之后，由南到北，我国春耕春管工作陆续展开，春天的田野处处生机盎然。
</p>
```

# 页面布局

- 盒子：页面中所有的元素（标签），都可以看做是一个盒子，由盒子将页面中的元素包含在一个矩形区域内，通过盒子的视角更方便的进行页面布局
- 盒子模型组成：内容区域（content）、内边距区域（padding)、边框区域（border）、外边距区域（margin)
![](/images/feishu/SS3ibuyPRo2pfGxtAgNcVQFt.png)

- **布局标签**: 实际开发网页中，会大量频繁的使用 div 和 span 这两个没有语义的布局标签。
- **标签**: `<div> <span>`
## 特点:

- **div标签**:
  - 一行只显示一个（独占一行）
  - 宽度默认是父元素的宽度，高度默认由内容撑开
  - 可以设置宽高 (width、height)
  - CSS属性
width：设置宽度

height:设置高度

border：设置边框的属性，如： 1px solid #000

padding:内边距

margin：外边距

注意：如果只需要设置某一个方位的边框、内边距、外边距，可以在属性名后加上一位置，如：padding-top、padding-left、 padding-right

```swift
div{
    width: 200px;
    height: 200px;
    box-sizing: border-box; /* 指定width height为盒子的高宽 */
    background-color: aquamarine; /* 背景色 */
    padding: 20px; /* 内边距，上右下左 */
    border: 10px solid red; /* 边框，宽度 线条类型 颜色 */
    margin: 30px 30px 30px 30px; /* 外边距，上右下左 *//*可以写成0 auto*/
 }
```

- **span标签**:
  - 一行可以显示多个
  - 宽度和高度默认由内容撑开
  - 不可以设置宽高 (width、height)
# 表格标签

- 场景：在网页中以表格（行、列）形式整齐展示数据，如：班级表。
- 标签:
![](/images/feishu/WT8kbBIAeoZ4JSxqFn3cAyMQ.png)

```swift
<table border="1px" cellspacing="0" width="600px">
    <tr>
    <th>序号</th>
    <th>品牌Logo</th>
    <th>品牌名称</th>
    <th>企业名称</th>
    </tr>
    <tr>
    <td>1</td>
    <td><img src="img/huawei.jpg" width="100px"></td>
    <td>华为</td>
    <td>华为技术有限公司</td>
    </tr>
    <tr>
    <td>2</td>
    <td><img src="img/alibaba.jpg" width="100px"></td>
    <td>阿里巴巴集团控股有限公司</td>
    </tr>
</table>
```

# 表单标签

- **场景**：在网页中主要负责数据采集功能，如注册、登录等数据采集。  
- **标签**：<form>  
- **表单项**：不同类型的 input 元素、下拉列表、文本域等。  
  - `<input>`：定义表单项，通过 type 属性控制输入形式  
  - `<select>`：定义下拉列表  
  - `<textarea>`：定义文本域  
- **属性**：  
  - `action`：规定当提交表单时向何处发送表单数据，URL  。不指定默认提交到当前页面。
  - `method`：规定用于发送表单数据的方式。GET、POST
get：是默认值。在url后面拼接表单数据，比如：?username=Tom&age=12 ,url 长度有限制

post：在消息体(请求体)中传递的，参数大小无限制

![](/images/feishu/Q59CbEz4zop17rxsikhcWLcn.png)

```html
<!-- 表单属性： -->
<form action="" method="post">
    用户名：<input type="text" name="username">
    年龄：<input type="text" name="age">
</form>
```

## 表单项

- <input>的type属性：
text、password、radio、checkbox、file、 date、datetime-local、 time、 number、 hidden、 button、 submit

- <select>：定义下拉列表，<option>定义列表项。
- <textarea>：文本域
![](/images/feishu/KaBCbnyhbozobUxBDJ3cFbOB.png)

![](/images/feishu/WWzIbXYY7o4E0Dx3TxzcVHex.png)

```html
<!-- value: 表单项提交的值-->
<form action="" method="post">
    姓名：<input type="text" name="name"><br/>
    密码：<input type="password" name="password"><br/>
    性别：<label>input type="radio" name="gender" value="1">男</label>
    <label>input type="radio" name="gender" value="2">女</label><br/>
    爱好：<label>input type="checkbox" name="hobby" value="java"><label>
    <label>input type="checkbox" name="hobby" value="game"><label>
    <label>input type="checkbox" name="hobby" value="sing"><label>
    图像：<input type="file" name="image"><br/>
    生日：<input type="date" name="birthday"><br/>
    时间：<input type="time" name="time"><br/>
    日期时间：<input type="datetime-local" name="datetime"><br/>
    邮箱：<input type="email" name="email"><br/>
    年龄：<input type="number" name="age"><br/>
    学历：<select name="degree">
        <option value="">大专</option>
        <option value="2">本科</option>
        <option value="3">硕士</option>
        <option value="4">博士</option>
    </select>
    描述：<textarea name="description" cols="30" rows="10"></textarea><br/>
    <input type="hidden" name="id" value="1">
    <!-- 表单常见按钮 -->
    <input type="button" value="按钮">
    <input type="reset" value="重置">
    <input type="submit" value="提交">
</form>
```



