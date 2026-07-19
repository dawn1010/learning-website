# CSDN 文章爬取工具

将 CSDN 博客文章批量迁移到个人网站,自动转换为 Markdown 格式。

## 使用方法

### 方式一:按用户名爬取所有文章(推荐)

```bash
node scripts/import-csdn.mjs --user 你的CSDN用户名
```

脚本会自动获取你账号下所有公开文章,逐篇爬取并转换。

### 方式二:爬取指定 URL 列表

创建一个文本文件(如 `urls.txt`),每行一个文章 URL:

```
https://blog.csdn.net/你的用户名/article/details/123456
https://blog.csdn.net/你的用户名/article/details/789012
# 以 # 开头的行为注释,会被忽略
```

然后运行:

```bash
node scripts/import-csdn.mjs --file urls.txt
```

### 方式三:爬取单篇文章

```bash
node scripts/import-csdn.mjs --url https://blog.csdn.net/xxx/article/details/123456
```

## 遇到反爬怎么办

如果出现 HTTP 403、验证码或频繁失败,可提供登录态 Cookie:

1. 在浏览器登录 CSDN
2. 打开开发者工具(F12)→ Network → 刷新页面 → 点击任意请求 → 复制 Request Headers 中的 `Cookie` 值
3. 运行时加上 `--cookie` 参数:

```bash
node scripts/import-csdn.mjs --user 你的用户名 --cookie "uuid=xxx; UserName=xxx; UserToken=xxx; ..."
```

## 输出说明

- 文章保存到 `src/content/posts/` 目录
- 文件名由标题生成 slug(支持中文)
- 每篇文章包含 YAML frontmatter(title/date/tags/summary/draft)
- 正文为 Markdown 格式,代码块保留语言标识

## 示例输出

```
🚀 开始爬取 12 篇文章...

[1/12]
📄 爬取: SpringBoot 自动配置原理
  ✓ 已保存: src/content/posts/springboot-自动配置原理.md
[2/12]
📄 爬取: Redis 五种数据结构
  ✓ 已保存: src/content/posts/redis-五种数据结构.md
...

========================================
✓ 成功: 12 篇
📁 保存目录: D:\learning-website\src\content\posts
```

## 注意事项

- ⚠️ 请只爬取**你自己创作的文章**,尊重他人版权
- 脚本内置 1.5 秒请求间隔,避免触发反爬
- 如失败率较高,请使用 `--cookie` 参数提供登录态
- 图片保留原 CSDN 链接(不下载到本地)
- 爬取完成后,开发服务器会自动热更新显示新文章
