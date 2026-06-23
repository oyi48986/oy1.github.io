# 夜的向日葵

> Personal archive of night, rain, literature and unfinished self.

这是欧阳一的私人精神档案网站。它不是简历模板，而是一座由文字、雨夜、旅行、音乐、电影、商业判断和野心共同构成的夜间档案馆。

网站只使用原生 HTML、CSS、JavaScript，不需要安装框架或构建工具。

## 项目结构

```text
personal-archive-site/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── night-sunflower.png
```

## 已实现功能

- 固定导航与当前章节高亮
- iPhone / 手机汉堡菜单
- 慢速打字机首页
- Night Mode / Paper Mode 切换与本地记忆
- 精神档案点击展开
- 人生时间线与滚动淡入
- 文字作品分类筛选
- 旧手稿式文章弹窗
- 音乐 / 电影标签页切换
- 城市旅行详情切换
- 商业控制台与进度视觉
- 可点击关键词星图
- 深夜电台随机旁白
- 右侧阅读进度与回到顶部按钮
- 响应式布局与 iPhone 安全区域适配

## 本地运行

最简单的方法：

1. 找到 `index.html`。
2. 双击文件。
3. 浏览器会直接打开网站。

如果使用 VS Code，可以安装 **Live Server** 扩展，右键 `index.html`，选择 **Open with Live Server**。这种方式修改代码后会自动刷新。

## 如何修改

### 修改名字和普通文字

使用文本编辑器打开 `index.html`，搜索：

```text
欧阳一
```

替换为你的名字。页面标题、介绍、时间线和板块正文也都在 `index.html` 中。

### 修改邮箱

打开 `index.html`，搜索：

```text
oyi48986@gmail.com
```

同时修改显示文字和：

```html
href="mailto:oyi48986@gmail.com"
```

### 修改颜色

打开 `style.css`。文件顶部有两组变量：

```css
html[data-theme="night"] { ... }
html[data-theme="paper"] { ... }
```

常用变量：

- `--bg`：页面背景
- `--surface`：板块背景
- `--paper`：旧纸色
- `--text`：主要文字
- `--muted`：次要文字
- `--red`：暗红点缀
- `--moss`：雾绿点缀
- `--gold`：旧金色

### 修改首页图片

把新图片放入 `assets` 文件夹，然后在 `style.css` 中搜索：

```css
assets/night-sunflower.png
```

替换为新文件名。

### 修改作品卡片

打开 `script.js`，修改顶部的：

```js
const WRITINGS = [ ... ];
```

每篇作品包含：

- `title`：标题
- `categories`：分类，可填写多个
- `excerpt`：卡片摘句
- `text`：弹窗正文

### 修改旅行城市

打开 `script.js`，修改：

```js
const CITIES = [ ... ];
```

可编辑城市名称、关键词、想象场景和精神意义。新增一个对象，左侧就会自动多出一张城市按钮。

### 修改关键词

打开 `script.js`，修改：

```js
const KEYWORDS = [ ... ];
```

每项由关键词和解释组成。

### 修改深夜电台句子

打开 `script.js`，修改：

```js
const RADIO_QUOTES = [ ... ];
```

直接增加或删除引号中的句子即可。

## 部署到 GitHub Pages

1. 登录 [GitHub](https://github.com/)。
2. 点击右上角 `+`，选择 **New repository**。
3. 仓库名可以填写 `night-sunflower`。
4. 选择 **Public**，创建仓库。
5. 点击 **Add file → Upload files**。
6. 上传 `index.html`、`style.css`、`script.js`、`README.md` 和整个 `assets` 文件夹。
7. 提交文件后，打开仓库的 **Settings**。
8. 在左侧选择 **Pages**。
9. `Source` 选择 **Deploy from a branch**。
10. Branch 选择 `main`，目录选择 `/ (root)`。
11. 点击 **Save**，等待一到两分钟。

网站地址通常为：

```text
https://你的GitHub用户名.github.io/night-sunflower/
```

注意：入口文件必须名为 `index.html`，文件名大小写必须与代码引用一致。

## 后续扩展

### 加入照片

把图片放入 `assets` 文件夹，在需要的位置加入：

```html
<img src="assets/你的照片.jpg" alt="照片说明">
```

建议先压缩图片，单张尽量控制在 500KB 以内。

### 加入文章详情页

复制一份基础 HTML，命名为：

```text
article-night-sunflower.html
```

在页面中保留导航并加入文章正文，然后把作品卡片从弹窗改为链接。文章较多时，可以建立 `articles` 文件夹统一管理。

### 加入音乐播放器

把拥有使用权的音频放入 `assets/audio`，然后加入：

```html
<audio controls src="assets/audio/music.mp3"></audio>
```

也可以继续使用现有播放器外观，通过 JavaScript 控制原生 `Audio` 对象。发布音乐前请确认版权许可。

### 加入更多主题

参考 `style.css` 中的 `data-theme` 写法，新增一组 CSS 变量，再在 `script.js` 的主题模块中增加切换逻辑即可。
