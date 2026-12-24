# 宏观研究 · 美联储

Vercel 项目使用 vercel-macro 分支，根目录为仓库根目录，构建 npm run build，输出 dist。上线前保留 main 的 GitHub Pages。不要把旧版 Pages 构建脚本用于 Vercel。

## 数据
Macro-Data-Hub 的 fed_export.py 生成 api/v1/fed/package.json 和 startup.gz。每次打开或刷新网页时，src/lib/hub.ts 检查清单，按 SHA-256 验证并缓存数据。按需读取的会议文档与指标也须匹配同一清单。校验不通过可刷新重试。首次访问需要网络。浏览器禁用 Cache Storage 时无法离线回退。Vercel 同域转发失败时直连 GitHub。数据更新无需触发 Vercel 部署。

## 验收
npm ci 后运行 npm run typecheck、npm test、npm run build。JSON 导入仅为兼容原有类型与测试，Vite 插件在开发和生产阶段将其替换为运行时取值。只有 web-public 进入静态目录。检查 dist 不含 JSON、历史文件、管理中心和打包的会议文本。上线后核对政策效果、议息分析、历史周期及 2023-02-01 会议详情。核对浏览器网络面板中的 package.json、startup.gz 和会议文档。保留旧站直至验证通过。
