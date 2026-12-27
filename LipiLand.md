# LipiLand · iGEM 2027

功能脂肪酸生物制造主题的中英文 Wiki 原型。LipiLand 为暂定项目名，页面尚未填入项目正文、队伍名称和研究数据。

## 预览

直接用浏览器打开 `index.html`，或在当前目录执行 `python3 -m http.server 8000 --bind 127.0.0.1` 后打开 <http://127.0.0.1:8000/>。无需安装前端依赖。点击右上角切换中英文，按 `/` 搜索栏目，按 Esc 关闭。

## 编辑

- `pages.js` 集中管理栏目和正文。每个页面有唯一的英文标识、英文标题和中文标题。保留已有标识即可保留书签。
- 将 `articles` 中对应标识的 `en` 和 `zh` 字段填入各语言版本的 HTML。仅使用团队审核过的静态内容。未填时显示待更新。
- `index.html` 是页面结构，`style.css` 控制配色和响应式排版，`wiki.js` 负责导航、搜索、语言切换和页面渲染。
- `wordmark.svg` 为定制字标，`sprout.svg` 为酵母图标，`meadow.webp` 为使用 OpenAI 内置图像生成工具制作的背景插画。
- 确定正式名称后，同步修改字标、页面标题、页脚和脚本中的项目名称。

## 交付范围

当前是独立静态原型，使用哈希路由和本地资源。正式参赛前应核对当届的 [iGEM Wiki 要求](https://competition.igem.org/deliverables/team-wiki)，再将所需页面迁移到指定路径，补充素材归属、许可、官方仓库链接和队伍资料。

## 设计参考

- [Heidelberg 2024](https://2024.igem.wiki/heidelberg/) 的分组导航与首页叙事
- [Toulouse-INSA-UPS 2024](https://2024.igem.wiki/toulouse-insa-ups/) 的角色与主题场景
- [Vilnius-Lithuania 2024](https://2024.igem.wiki/vilnius-lithuania/) 的湿实验、干实验和社会实践分区

页面未使用以上队伍的源码或插画。
