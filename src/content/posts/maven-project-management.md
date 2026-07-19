---
title: "Maven 项目管理与构建"
date: 2026-07-19
tags: ["JavaWeb"]
summary: "一款管理和构建java项目的工具 依赖管理 方便快捷的管理项目依赖的资源jar包，避免版本冲突问题 统一项目结构 提供标准、统一的项目结构 /images/feishu/EwnpbInN6oMjrkxbKKRcjxMb.png 项目构建 标"
draft: false
---

一款管理和构建java项目的工具

- 依赖管理
方便快捷的管理项目依赖的资源(jar包)，避免版本冲突问题

- 统一项目结构
提供标准、统一的项目结构

![](/images/feishu/EwnpbInN6oMjrkxbKKRcjxMb.png)

- 项目构建
标准跨平台（Linux、Windows、MacoS)的自动化项目构建方式

![](/images/feishu/CKnNbpsnSoWdScxogw6cje3H.png)

# 概述

- Apache Maven是一个项目管理和构建工具，它基于项目对象模型(POM)的概念，通过一小段描述信息来管理项目的构建。
- 作用:
方便的依赖管理

统一的项目结构

标准的项目构建流程

官网：http://maven.apache.org/

![](/images/feishu/Vsfwbd3f8oAhwbxJFeycCxFY.png)

仓库：用于存储资源，管理各种jar包.

- 本地仓库：自己计算机上的一个目录。
- 中央仓库：由Maven团队维护的全球唯一的。仓库地址：https://repo1.maven.org/maven2/
- 远程仓库（私服）：一般由公司团队搭建的私有仓库
 

# Maven坐标



- **什么是坐标？**
  - Maven中的坐标是资源的唯一标识，通过该坐标可以唯一定位资源位置。
  - 使用坐标来定义项目或引入项目中需要的依赖。


- **Maven坐标主要组成**
  - `groupId`：定义当前Maven项目隶属组织名称（通常是域名反写，例如：com.itheima）
  - `artifactId`：定义当前Maven项目名称（通常是模块名称，例如 order-service、goods-service）
  - `version`：定义当前项目版本号


```plaintext
<groupId>com.itheima</groupId>
<artifactId>maven-project01</artifactId>
<version>1.0-SNAPSHOT</version>
```

# 依赖管理

## 依赖配置



- **依赖**：指当前项目运行所需要的jar包，一个项目中可以引入多个依赖。


- **配置**：
  1. 在 pom.xml 中编写 `<dependencies>` 标签
  1. 在 `<dependencies>` 标签中使用 `<dependency>` 引入坐标
  1. 定义坐标的 groupId、artifactId、version
  1. 点击刷新按钮，引入最新加入的坐标


```plaintext
<dependencies>
    <dependency>
    <groupId>ch.qos.logback</groupId>
    <artifactId>logback-classic</artifactId>
    <version>1.2.3</version>
    </dependency>
</dependencies>
```

注意事项：

## 依赖传递

- 依赖具有传递性
直接依赖：在当前项目中通过依赖配置建立的依赖关系

间接依赖：被依赖的资源如果依赖其他资源，当前项目间接依赖其他资源

- 排除依赖
排除依赖指主动断开依赖的资源，被排除的资源无需指定版本。

![](/images/feishu/WRVRbMf05oWH8FxEGXec7JPs.png)

## 依赖范围

依赖的jar包，默认情况下，可以在任何地方使用。可以通过 `<scope>...</scope>` 设置其作用范围。

**作用范围**：

- 主程序范围有效。（main文件夹范围内）
- 测试程序范围有效。（test文件夹范围内）
- 是否参与打包运行。（package指令范围内）


```plaintext
<dependency>
    <groupId>junit</groupId>
    <artifactId>junit</artifactId>
    <version>4.10</version>
    <scope>test</scope>
</dependency>
```

| scope值<br> | 主程序<br> | 测试程序<br> | 打包（运行）<br> | 范例<br> |
| --- | --- | --- | --- | --- |
| compile（默认）<br> | Y<br> | Y<br> | Y<br> | log4j<br> |
| test<br> | -<br> | Y<br> | -<br> | junit<br> |
| provided<br> | Y<br> | Y<br> | -<br> | servlet-api<br> |
| runtime<br> | -<br> | Y<br> | Y<br> | jdbc驱动<br> |



## 生命周期

Maven的生命周期就是为了对所有的maven项目构建过程进行抽象和统一。



Maven中有3套相互独立的生命周期：

- clean:清理工作。
- default:核心工作，如：编译、测试、打包、安装、部署等。
- site:生成报告、发布站点等
从图片内容看，Maven 有三套独立的生命周期，每套包含多个阶段。帮你分层级整理好了：





-  clean：清理项目
  · pre-clean：执行清理前的工作

  · clean：清理上一次构建生成的文件

  · post-clean：执行清理后的工作

- default：构建项目（核心）
  · validate：验证项目是否正确

  · compile：编译项目的源代码

  · test：使用合适的单元测试框架测试代码（junit）

  · package：将编译后的代码打包（如 jar、war）

  · verify：对集成测试结果进行检查

  · install：将包安装到本地仓库

  · deploy：将包部署到远程仓库

  · （此外还有 initialize、generate-sources、process-sources 等内部细致阶段）

- site：生成项目站点
  · pre-site：执行生成站点前的工作

  · site：生成项目的站点文档

  · post-site：执行生成站点后的工作

  · site-deploy：将站点部署到服务器



具有先后顺序，在同一套生命周期中，当运行后面的阶段时，前面的阶段都会运行。



执行指定生命周期的两种方式：



