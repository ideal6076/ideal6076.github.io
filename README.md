# 曹效喜 个人主页

数据驱动、可在线修改的学术个人主页。

## 目录结构
```
index.html    页面骨架（一般无需改动）
style.css     样式（颜色/字体/布局，可改）
data.js       ★ 所有内容都在这里：论文、项目、荣誉、个人信息
script.js     渲染脚本（一般无需改动）
assets/       证件照等图片
```

## 如何修改内容（重点）
**所有文字内容都在 `data.js` 一个文件里**，改完保存刷新页面即可，不用碰 HTML。

### 1) 添加一篇新论文（已发表）
打开 `data.js`，找到 `publicationsPublished: [`，在数组里复制一个现有对象：
```js
{
  title: "论文英文标题",
  journal: "期刊名",
  year: "2026",
  badges: [["SSCI Q1", "ssci"], ["ABS 4*", "abs"]],   // 徽章类型：ssci / sci / cssci / abs
  meta: "IF=?.? · 被引 ? · 第一作者"                  // 其他说明
},
```
- 工作论文加到 `publicationsWorking: [` 数组。
- 没有徽章就写 `badges: []`。
- 咨政报告加 `report: true`（会变底色高亮）。

### 2) 修改基本信息 / 研究方向 / 项目 / 荣誉
对应 `info` / `research` / `projects` / `honors` 数组，照葫芦画瓢改文字即可。

### 3) 更新任职（如换单位）
改 `profile.role`（职务）、`profile.affiliation`（单位），并在 `education` 数组顶部加一条工作经历。

## 发布方式
- **GitHub Pages（推荐，链接干净无品牌）**：把本目录推送到 `你的用户名.github.io` 仓库，访问 `https://你的用户名.github.io`。
- **CloudStudio / 任意静态托管**：直接上传整个目录，`index.html` 为入口。
- 注意：若用 GitHub Pages 且仓库名含下划线，需加 `.nojekyll` 文件（本目录已兼容）。

## 本地预览
直接用浏览器打开 `index.html` 即可；或起一个本地服务器：
```
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```
