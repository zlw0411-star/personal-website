# 2026-10-30 网站修复与验证

## 修改

- 后台、登录页、文章详情、404 和错误页的普通站内链接改用现有 `SiteLink`，统一走整页导航，避免部分入口仍触发 vinext 软导航错误。新文章保存后的 `router.replace` 保留并通过实际保存验证。
- 配套更新 Next、React、React DOM、React Server DOM、vinext、Vite 和相关构建工具。Zod 升至 4.6.7，连接器预览协议的 record schema 同步使用双参数形式。
- 开发服务器通过 Vite CLI 启动，使用 `--host 127.0.0.1`，修复升级后旧 `--hostname` 参数不再受支持的问题；端口仍为 5173。
- Cloudflare 工具链使用 `@cloudflare/vite-plugin@1.49.0` 和 `wrangler@4.116.0`，保留 Miniflare 4，避免将原有本地状态和验收脚本迁移到 Miniflare 5 测试版。针对传递依赖固定修复后的 sharp、undici、fflate、esbuild；版本由 package-lock.json 固定。
- 增加 canonical、Open Graph 和 Twitter 信息，规范域名集中在 `lib/site-metadata.ts`。站点地图列出固定公开页面与已发布且公开的文章，只查询文章 ID 和更新时间；草稿、私密文章与停用的生活分类不会被列入。
- 增加 robots 声明，管理页面标记 noindex。页脚管理入口跟随原有服务端 origin gate，仅在当前地址允许管理时显示；访问控制与管理员认证保持原有逻辑。
- Worker 响应增加防嵌入、nosniff、来源策略，以及限制 frame-ancestors / base-uri / object-src 的 CSP；没有限制现有脚本或样式加载。网站不能被其他页面作为 iframe 嵌入。
- README 同步当前独立关于页、管理入口和依赖约束的行为。

## 验证

- `npm audit`：0 个受影响包（修复前 26），包含生产和开发依赖；该结果是当日依赖数据库扫描结果。
- TypeScript 类型检查、生产构建、`git diff --check` 通过。修改范围 Lint 为 0 errors，仍有已有图片与整页跳转提示；构建保留上游 sourcemap / chunk 警告。
- 作品集 7 项验证、个人介绍生成、客户端幂等创建、隔离 D1 创建与并发恢复、个人资料重启持久化、8 项媒体 KV 检查均通过。Zod 4 的连接器协议正常/额外字段拒绝/驱动响应样例验证通过。
- `node scripts/verify-hosted-miniflare.mjs`：59/59 通过，包含新增的草稿、私密文章、公开发布及转回私密后 sitemap 边界验证。
- Windows Edge 无头浏览器在独立生产构建与临时 D1/KV 中验证：后台资料导航、文章新建与保存、文章返回列表、404 返回首页、管理入口启用/关闭、robots；全部通过，无页面 JavaScript 错误。
- 在 1440、390、320 三种宽度检查首页、项目、关于及校园卡详情：canonical、Open Graph、安全响应头、无横向溢出、无坏图均通过。
- 本地数据库初始化及开发服务器启动成功，首页、项目和关于页的本地请求均返回 200。

本报告记录本地修复与验证结果；GitHub 同步单独执行，Cloudflare 发布不在本次验证范围内，未修改线上数据库。浏览器截图和详细临时结果位于 Git 忽略的 `outputs/audit/`。未重新验证旧的 Wrangler Dev Proxy 登录问题，也未覆盖 Safari 或所有设备。
