---
title: "JavaScript 与 Vue 入门"
date: 2026-07-19
tags: ["JavaWeb"]
summary: "Web标准也称为网页标准，由一系列的标准组成，大部分由W3C（World Wide Web Consortium，万维网联盟）负责制定。 三个组成部分： HTML：负责网页的基本结构（页面元素和内容）。 css：负责网页的表现效果（页面元素"
draft: false
---

# JS

- Web标准也称为网页标准，由一系列的标准组成，大部分由W3C（World Wide Web Consortium，万维网联盟）负责制定。
- 三个组成部分：
HTML：负责网页的基本结构（页面元素和内容）。

css：负责网页的表现效果（页面元素的外观、位置等页面样式，如：颜色、大小等）。

JavaScript：负责网页的行为（交互效果）。

- 什么是Javascript
Javascript（简称：JS)是一门跨平台、面向对象的脚本语言。是用来控制网页行为的，它能使网页可交互。

JavaScript和Java是完全不同的语言，不论是概念还是设计。但是基础语法类似。

Javascript在1995年由 Brendan Eich发明，并于1997年成为ECMA标准。

ECMAScript6(ES6)是最新的Javascript版本(发布于2015年)。

 

ECMA：ECMA国际（前身为欧洲计算机制造商协会），制定了标准化的脚本程序设计语言 ECMAScript，这种语言得到广泛应用。而JavaScript是遵守ECMAScript的标准的。

## JavaScript引入方式



- **内部脚本**: 将JS代码定义在HTML页面中
  - `JavaScript`代码必须位于 `<script></script>`标签之间
  - 在HTML文档中，可以在任意地方，放置任意数量的 `<script>`
  - 一般会把脚本置于 `<body>`元素的底部，可改善显示速度


- **外部脚本**: 将JS代码定义在外部JS文件中，然后引入到HTML页面中
  - 外部JS文件中，只包含JS代码，不包含 `<script>`标签
```plaintext
<!-- 示例 -->
<script src="js/demo.js"></script>
```

```html

alert("Hello JavaScript")
```

  - `<script>`标签不能自闭合
`<script src="js/demo.js"/>`❌   

## 书写语法

- 区分大小写：与 Java 一样，变量名、函数名以及其他一切东西都是区分大小写的
- 每行结尾的分号可有可无
- 注释：
  - 单行注释：// 注释内容
  - 多行注释：/* 注释内容 */
- 大括号表示代码块
```html
if (count == 3) {
    alert(count);
}
```

## 输出语句



- 使用 `window.alert()` 写入警告框
- 使用 `document.write()` 写入 HTML 输出
- 使用 `console.log()` 写入浏览器控制台
```plaintext
<script>
    window.alert("Hello JavaScript"); // 浏览器弹出警告框
    document.write("Hello JavaScript"); // 写入 HTML,在浏览器展示
    console.log("Hello JavaScript"); // 写入浏览器控制台
</script>
```

## 变量



JavaScript 中用 var 关键字（variable 的缩写）来声明变量。

JavaScript 是一门弱类型语言，变量可以存放不同类型的数据。



- 变量名需要遵循如下规则：
  - 组成字符可以是任何字母、数字、下划线（_）或美元符号（$）
  - 数字不能开头
  - 建议使用驼峰命名


ECMAScript 6新增了let关键字来定义变量。它的用法类似于var，但是所声明的变量，只在let关键字所在的代码块内有效，且不允许重复声明。

ECMAScript 6新增了const关键字，用来声明一个只读的常量。一旦声明，常量的值就不能改变。

## 数据类型

JavaScript中分为：原始类型和引用类型。

- 原始类型
number:数字（整数、小数、NaN(Not a Number)）

string：字符串，单双引皆可

boolean:布尔。true, false

null:对象为空

undefined:当声明的变量未初始化时，该变量的默认值是undefined

- 使用typeof运算符可以获取数据类型
```xml
var a = 20;
alert(typeof a);
```

- 运算符== 与===： ==会进行类型转换，===不会进行类型转换
```xml
var a =10;
alert(a=="10");//true
alert(a ==="10");//false
alert(a===10);//true
```

- 类型转换
  - 字符串类型转为数字: parseInt
将字符串字面值转为数字。如果字面值不是数字，则转为NaN.

  - 其他类型转为boolean:
Number:0和NaN为false，其他均转为true

String：空字符串为false，其他均转为true.

NulL和undefined：均转为false

## 函数

- **介绍**：函数（方法）是被设计为执行特定任务的代码块。


- **定义**：JavaScript 函数通过 function 关键字进行定义，语法为：
```xml
function functionName(参数1, 参数2...){
    // 要执行的代码
}
```

- **注意**：
  - 形式参数不需要类型。因为 JavaScript 是弱类型语言。
  - 返回值也不需要定义类型，可以在函数内部直接使用 return 返回即可。


- **调用**：函数名称(实际参数列表)
### 示例代码

```xml
function add(a, b){
    return a + b;
}
```

```xml
var result = add(10, 20);
alert(result);
```



- 定义方式二：  
```xml
var functionName = function (参数1, 参数2...) {
    // 要执行的代码
}
```

```xml
var result = add(10,20);
alert(result)
```



注意事项：JS中，函数调用可以传递任意个数的参数。



## 对象

### Array

- JavaScript 中 Array 对象用于定义数组。 
- 长度可变，类型可变
- 定义
`var 变量名 = new Array(元素列表); //方式一  `

`var arr = new Array(1,2,3,4);`



`var 变量名 = [元素列表]; //方式二  `

`var arr = [1,2,3,4];`

- 访问
`arr[索引] = 值;  `

`arr[10] = "hello";`

- 属性
length ：设置或返回数组中元素的数量

- 方法
forEach()：遍历数组中的每个有值的元素，并调用一次传入的函数

push()：将新元素添加到数组的末尾，并返回新的长度

splice()：从数组中删除元素。

```xml
//forEach：遍历数组中有值的元素
 arr.forEach(function(e){
    console.log (e);
    })
    
//E56 箭头函数：（...）=>(...）--简化函数定义
arr.forEach((e)=> (
    console.log(e);
    })
    
//push：添加元素到数组末尾
arr.push(7,8,9);
console.log(arr);

//splice:删除元素
arr.splice(2,2); //第2个开始的2个元素
console.log(arr);
```

箭头函数(ES6)：是用来简化函数定义语法的。具体形式为：(...)=>{...},如果需要给箭头函数起名字：var xxx=(...)=>{...}

### String

- **String字符串对象创建方式有两种**：  
`var 变量名 = new String("..."); // 方式一  `

`var str = new String("Hello String");  `



`var 变量名 = "..."; // 方式二  `

`var str = "Hello String"; ` 

`var str = 'Hello String';  `

- **属性**：  
| 属性<br> | 描述<br> |
| --- | --- |
| length<br> | 字符串的长度。<br> |

- **方法**：  
| 方法<br> | 描述<br> |
| --- | --- |
| charAt()<br> | 返回在指定位置的字符。<br> |
| indexOf()<br> | 检索字符串中。<br> |
| trim()<br> | 去除字符串两边的空格。<br> |
| substring()<br> | 提取字符串中两个指定的索引号之间的字符。<br> |

### 自定义对象：

- 定义
```xml
var 对象名 = {
    属性名1: 属性值1,
    属性名2: 属性值2,
    属性名3: 属性值3,
    函数名称: function(形参列表){
        ...
    };
    //或者
      函数名称(形参列表){
        ...
    };
    }；
```

- 调用格式：
```xml
对象名.属性名；
对象名.函数名();
```

### JSON

- 概念：JavaScript Object Notation, JavaScript对象标记法。
- JSON是通过JavaScript对象标记法书写的文本。
- 由于其语法简单，层次结构鲜明，现多用于作为数据载体，在网络中进行数据传输。
```xml

{
    "name": "Tom",
    "age": 20,
    "gender": "male"
}
```

多一句没有，少一句不行，用更短时间，教会更实用的技术！

- 定义
`var 变量名 = { "key1": value1, "key2": value2 };`

示例

var userStr = '{ "name": "Jerry", "age": 18, "addr": ["北京", "上海", "西安"] }';

- value 的数据类型为：
◆ 数字（整数或浮点数）

◆ 字符串（在双引号中）

◆ 逻辑值（true 或 false）

◆ 数组（在方括号中）

◆ 对象（在花括号中）

◆ null

- JSON字符串转为JS对象
`var jsObject = JSON.parse(userStr);`

- JS对象转为JSON字符串
`var jsonStr = JSON.stringify(jsObject);`

### BOM

- 概念：Browser Object Model浏览器对象模型，允许JavaScript与浏览器对话，JavaScript将浏览器的各个组成部分封装为对象。
- 组成：
Window：浏览器窗口对象

Navigator：浏览器对象

Screen：屏幕对象

History：历史记录对象

Location：地址栏对象



####  window

- 介绍：浏览器窗口对象。

- 获取：直接使用window，其中window.可以省略。  
 ` window.alert("Hello Window");`
-  属性
  · history：对History对象的只读引用。请参阅History对象。

  · location：用于窗口或框架的Location对象。请参阅Location对象。

  · navigator：对Navigator对象的只读引用。请参阅Navigator对象。

- 方法
  · alert()：显示带有一段消息和一个确认按钮的警告框。

  · confirm()：显示带有一段消息以及确认按钮和取消按钮的对话框。

  · setInterval()：按照指定的周期（以毫秒计）来调用函数或计算表达式。

  · setTimeout()：在指定的毫秒数后调用函数或计算表达式。

#### Location

- 介绍：地址栏对象。
- 获取：使用window.location获取，其中window.可以省略。
`window.location.属性；` `location.属性；`

- 属性：
href：设置或返回完整的URL。

`location.href ="``https://www.itcast.cn``";`

### DOM

- 概念：Document Object Model，文档对象模型.
- 将标记语言的各个组成部分封装为对应的对象
Document:整个文档对象

Element：元素对象

Attribute:属性对象

Text：文本对象

Comment：注释对象

![](/images/feishu/M5k8b6lZqoMu21xmreAcwF7k.png)

- javascript通过DOM，就能够对HTML进行操作
  - 改变HTML元素的内容
  - 改变HTML元素的样式（CSS)
  - 对HTMLDOM 事件作出反应
  - 添加和删除 HTML元素
- DOM是W3C（万维网联盟)的标准，定义了访问HTML和XML文档的标准，分为3个不同的部分:
  1. Core DOM-所有文档类型的标准模型
Document:整个文档对象

Element：元素对象

Attribute：属性对象

Text：文本对象

Comment：注释对象

  1. XML DOM-XML文档的标准模型
  1. HTML DOM-HTML 文档的标准模型
image: <img>

Button : <input type='button'>

- HTML中的Element对象可以通过Document对象获取，而Document对象是通过window对象获取的。
- Document对象中提供了以下获取Element元素对象的函数：
  1. 根据id属性值获取，返回单个Element对象
```xml
var h1 = document.getElementById('h1');
```

  1. 根据标签名称获取，返回Element对象数组
```xml
var divs = document.getElementsByTagName('div');
```

  1. 根据name属性值获取，返回Element对象数组
```xml
var hobbies = document.getElementsByName('hobby');
```

  1. 根据class属性值获取，返回Element对象数组
```xml
var clss = document.getElementsByClassName('cls');
```



## 事件监听

- 事件：HTML事件是发生在HTML元素上的“事情”。比如:
按钮被点击

鼠标移动到元素上

按下键盘按键

- 事件监听：Javascript可以在事件被侦测到时执行代码。
#### 事件绑定

- 方式一：通过 HTML 标签中的事件属性进行绑定
```plaintext
<input type="button" onclick="on()" value="按钮1">
<script>
    function on(){
    alert('我被点击了！');
    }
</script>
```

- 方式二：通过 DOM 元素属性绑定
```plaintext
<input type="button" id="btn" value="按钮2">
<script>
    document.getElementById('btn').onclick=function(){
    alert('我被点击了！');
    }
</script>
```

![](/images/feishu/IKAjbhEkuoi2ujxLPzPcgyoP.png)

# Vue

- Vue是一套前端框架，免除原生Javascript中的DOM操作，简化书写。
- 基于MVVM(Model=View-viewModel)思想，实现数据的双向绑定，将编程的关注点放在数据上。
- 官网：https://v2.cn.vuejs.org/


框架：是一个半成品软件，是一套可重用的、通用的、软件基础代码模型。基于框架进行开发，更加快捷、更加高效。


- 新建HTML页面，引入Vue.js文件
```html
  <script src="js/vue.js"></script>
```

- 在JS代码区域，创建Vue核心对象，定义数据模型
```xml
<script>
  new Vue({
      el: "#app",
      data: {
          message: "Hello Vue!"
      }
  })
</script>
```

-  编写视图
```html
<div id="app">
  <input type="text" v-model="message">
  {{ message }}
</div>
```

- 插值表达式
形式 : {{表达式}}。

内容可是：

## 常用指令



- **指令**：HTML标签上带有v-前缀的特殊属性，不同指令具有不同含义。例如：v-if、v-for...  


- **常用指令**  
| 指令<br> | 作用<br> |
| --- | --- |
| v-bind<br> | 为HTML标签绑定属性值，如设置href、css样式等<br> |
| v-model<br> | 在表单元素上创建双向数据绑定<br> |
| v-on<br> | 为HTML标签绑定事件<br> |
| v-if<br> | 条件性的渲染某元素，判定为true时渲染，否则不渲染<br> |
| v-show<br> | 根据条件展示某元素，区别在于切换的是display属性的值<br> |
| v-for<br> | 列表渲染，遍历存储的元素或者对象的属性<br> |

- **v-bind**
  - `<a v-bind:href="url">传智教育</a>`
  - `<a :href="url">传智教育</a>`
- **v-model**
  - `<input type="text" v-model="url">`
注意事项：通过v-bind或者v-model绑定的变量，必须在数据模型中声明。

- **v-on**
监听事件
`  <input type="button" value="按钮" v-on:click="handle()">`

`  <input type="button" value="按钮" @click="handle()">`

- **v-if**
```plaintext
年龄{{age}}，经判定为：
<span v-if="age <= 35">年轻人</span>
<span v-else-if="age > 35 && age < 60">中年人</span>
<span v-else>老年人</span>
```

- **v-show**
```html
年龄{{age}}，经判定为：
<span v-show="age <= 35">年轻人</span>
```

- **v-for**
```html
<div v-for="addr in addrss">{{addr}}</div>

<div v-for="(addr,index) in addrss">{{(index + 1)}}: {{addr}}</div>
```

```xml
data() {
    ...
    addr: ['北京', '上海', '广州', '深圳', '成都', '杭州']
}
```

## 生命周期

- **生命周期**：指一个对象从创建到销毁的整个过程。
- **生命周期的八个阶段**：每触发一个生命周期事件，会自动执行一个生命周期方法（钩子）。
| 状态<br> | 阶段周期<br> |
| --- | --- |
| beforeCreate<br> | 创建前<br> |
| created<br> | 创建后<br> |
| beforeMount<br> | 挂载前<br> |
| mounted<br> | 挂载完成<br> |
| beforeUpdate<br> | 更新前<br> |
| updated<br> | 更新后<br> |
| beforeDestroy<br> | 销毁前<br> |
| destroyed<br> | 销毁后<br> |

![](/images/feishu/WyAibDMxcofGlgxjqZOc3zH3.png)

- mounted:挂载完成，Vue初始化成功，HTML页面渲染成功。（发送请求到服务端，加载数据)


