# 关于我 · 个人作品集

一个简洁的中文个人网站，展示项目案例、个人介绍与联系方式，并保留公开文章和受管理员认证保护的内容管理页。已部署到 Cloudflare Workers，使用云端 D1/KV；本地开发使用独立模拟器。浏览器 `localStorage` 不保存网站内容。

## 模板来源与二创

前台 Hero、About、内容分区，以及页头导航和页脚结构适配自 [React Resume Template](https://github.com/tbakerx/react-resume-template)，固定上游版本为 `49ce16c0dd1b382edc1ec2cef6120345776d19b9`。首页使用米白背景和蓝绿色点缀，展示动态 Profile、精选项目与个人介绍；项目页按大学期间、实习期间和工作期间分组展示案例。页面继续使用本站动态 Profile/项目数据，没有复用模板作者的示例资料或图片。原 SVG 场景文件保留在仓库中，但首页不再引用。许可范围和来源文件见 [第三方声明](THIRD_PARTY_NOTICES.md) 与 [MIT 许可文本](vendor/react-resume-template/LICENSE)。

## 本地运行

需要 Node.js 22.13 或更新版本。首次准备依赖和本地数据库：

```sh
npm ci
npm run setup:local
```

启动开发服务器：

```sh
npm run dev
```

打开 <http://127.0.0.1:5173>。开发服务器绑定到 `127.0.0.1:5173`；管理页仅在本地开发服务器开放，访客只能浏览，修改内容还需管理员登录。生产构建不开放管理 API。停止服务器按 `Ctrl+C`。

Windows 用户也可以双击项目根目录的 `启动网站.cmd`。它会在缺少依赖时安装依赖、准备本地数据库，然后启动开发服务器；终端会显示首页和管理页地址。此启动方式不会自动打开浏览器。

`npm start` 使用生产构建进行本地预览，默认只能浏览网站内容，管理 API 保持关闭。只有显式配置下文所列的托管环境变量后，生产管理 API 才会开放。编辑内容请使用 `npm run dev` 或 `启动网站.cmd`。

## 公网部署（Cloudflare Workers）

本站已部署到 Cloudflare Workers：Worker `aboutme`，地址 `https://lingweiz.cn`，数据在云端 D1（亚太）与 KV。**部署手册见 [DEPLOY.md](DEPLOY.md)**，包含从注册账号、建资源到发布、回滚、内容同步的完整步骤；日常改完代码后用 `npm run build` 加 `npm run deploy:cf` 重新发布。

### Sites 公网环境

Sites 项目已注册，但公网部署最终走的是 Cloudflare Workers（见上）。

部署到 Sites 时，网站通过 HTTPS 提供访问，并使用云端 D1/KV 保存网站数据。公开页面只需要公开内容；不要把内容数据库或迁移数据提交到 Git。需要迁移正文时，通过网站管理员 API 导入，迁移数据独立于源码仓库管理。

生产环境默认关闭管理功能。需要启用时，在 Sites 的服务端 runtime 配置 `SITE_ADMIN_ENABLED=true`，并将 `SITE_ORIGIN` 设置为网站的精确 origin（包含协议和域名，不带路径）；浏览器端不读取管理密钥或这些服务端变量。“管理内容”入口仅在当前 origin 允许管理时显示，真正的访问控制仍由服务端 gate 和管理员密码认证执行。

首次在空云端数据库启用管理员认证时，在服务端 secret 中设置 `SITE_INITIAL_SECURITY`，其值为带盐密码哈希记录。该初始化只在 security 表为空时写入；如果表中已有管理员密码，则不会覆盖。请勿把 secret 或哈希记录写入 Git、公开页面或部署说明。设置完成后，可通过 `/admin` 登录并使用管理员 API 导入正文。

尚未部署或迁移时，不应将本地预览描述为公网服务；启用公网管理还需在 Sites runtime 完成上述配置，并使用管理员 API 独立迁移内容。

## 页面与内容填写

主导航包含「首页」「项目」和「关于」。首页展示个人资料、精选项目和个人介绍；项目页将案例按「大学期间」「实习期间」和「工作期间」分组，并提供各项目的详细介绍。旧 `/experience` 地址会转到大学期间的项目列表；`/about` 是独立的个人介绍和联系方式页面。在管理页编辑的个人资料会显示在网站中。

公开页面提供 canonical、Open Graph 和 Twitter 分享信息；`/sitemap.xml` 包含公开页面、项目详情和已发布且公开的文章，草稿、私密文章及管理页面不会列入。`/robots.txt` 声明站点地图并禁止抓取管理和 API 路径。规范域名集中维护在 `lib/site-metadata.ts`，更换公网域名时需同步更新。站内普通链接统一使用 `SiteLink`，公开页面、后台和错误页均使用整页导航。

依赖通过 `package-lock.json` 固定。Cloudflare 工具链保留 Miniflare 4（`@cloudflare/vite-plugin@1.49.0` / `wrangler@4.116.0`），避免在本次修复中迁移到 Miniflare 5 测试版的存储与脚本接口。`package.json` 对 sharp、undici、fflate 和旧 esbuild 引用的 overrides 用于修复传递依赖告警；调整工具链或删除这些约束时，请重跑依赖扫描与隔离持久化验证。

管理页仍可维护学习与工作经历文章，供内容管理和资料整理使用。项目页的案例卡片和「大学期间」「实习期间」「工作期间」分组来自项目数据；修改项目介绍请更新 `lib/portfolio-data.ts`。

项目介绍按 2026-12-10 的 GitHub 默认分支核对并更新：新增 DocMind（Spring AI 1.0.0 + Agentic RAG + 混合检索 + 状态化模拟面试）公开项目；航空订票系统升级至 Java 21 虚拟线程、Spring Boot 3.4、Spring Modulith、钱包/幂等/VIP/选座 `FOR UPDATE` 当前读、RabbitMQ 延时队列、Resilience4j AI 助手与 OpenTelemetry 可观测性；校园卡与餐饮点餐同步最新文档核对 SHA，其余公开仓库核对 SHA 未变。首页精选仍为校园卡、航空订票和学习资料分析助手。版本和依据见 [作品集同步记录](docs/portfolio-sync.md)；文案由代码维护，不会自动跟随其他仓库更新。

只读检查作品集数据、公开链接与精选配置（不访问数据库或模型服务）：

```sh
npm run verify:portfolio
```

个人资料可添加多种联系方式（邮箱、电话、链接或文字说明），旧邮箱和链接仍会继续显示。管理页可从选中的经历记录整理个人介绍和经历概览。预览会显示实际进入结果的来源数量和因篇幅或缺少可摘录文字而省略的条目；来源供你检查。结果是从文章摘要或正文摘出的草稿，不会自动写回个人资料，也不会补造未记录的信息。富文本中的图片、代码和链接地址不参与摘录。

后台内容列表和生成来源选择器只读取列表需要的字段，不加载富文本正文；点开单篇文章后才读取正文用于编辑。列表仍展示分类、标题、摘要、状态、可见范围和更新时间。

本地开发服务器绑定到本机；本地管理 API 要求独立的管理员登录会话。现有管理员密码及登录机制继续使用；旧生活安全表和历史迁移保留，用于兼容已有数据库。`/life`、`/admin/privacy`、`/api/life/*` 和 `/api/admin/life-password` 均已停用并返回 404。不要将开发服务器端口转发或暴露到局域网或互联网。

## 验证本地 API

本地页面检查、已停用生活路由的 404 检查、TypeScript 类型检查和生产构建均已通过。生产构建直接由 Miniflare 加载的隔离验收通过 59 项检查，覆盖管理员鉴权、内容与媒体 CRUD、公开/私密访问、个人资料及文章/图片重启持久化、登出复放、错误密码锁定及站点地图的公开/草稿/私密文章边界，可用 `node scripts/verify-hosted-miniflare.mjs` 重跑。该路径不经过 Wrangler Dev Proxy。

另一条隔离验收通过 Wrangler Dev Proxy 启动同一生产构建，但管理员登录 POST 返回 503，响应称 Worker 在请求期间重启。只读生命周期记录没有捕获登录窗口内的 reload/error 事件，因此触发原因仍未知。管理员登录通过直接 Miniflare 对照，但 Wrangler 代理模式验收仍未完成。这是上线前的隔离验收记录，不代表当前公网 Worker 的故障，也不能据此宣称公网管理功能已通过验收。生产管理功能仍默认关闭。相关隔离报告保存在各自 `.sites-runtime/hosted-qa-*` 和 `.sites-runtime/hosted-miniflare-*` 目录。

Profile 联系方式与摘录逻辑可在不启动网站、不写入数据库的情况下检查：

```sh
node --experimental-strip-types scripts/verify-profile-generation.mjs
```

新建文章的响应丢失恢复可用模拟 fetch 检查固定创建编号、原请求重试和后续编辑：

```sh
node --experimental-strip-types scripts/verify-entry-create-client.mjs
```

服务端幂等创建、并发请求、媒体引用、重启恢复与旧 POST 调用可在脚本创建并清理的临时 D1 中检查，不连接网站正在使用的数据库：

```sh
node scripts/verify-entry-create-idempotency.mjs
```

该脚本以纯内存样例验证个人介绍生成会排除遗留生活分类。`scripts/verify-hosted-local.mjs` 检查托管构建及停用路由，并在隔离本地运行时中使用临时数据；它不是纯内存检查。管理员登录相关验收仍受上文所述运行时重启 503 阻塞。

Profile 的 D1 读写与重启持久化可用独立临时数据库验证；脚本只在 `.sites-runtime/profile-storage-<随机ID>/` 创建并删除自己的验收数据，不访问网站正在使用的 D1/KV：

```sh
node scripts/verify-profile-storage.mjs
```

服务器运行时执行完整验证。脚本只清理它自己生成的文章和图片；它会临时修改个人资料和头像，并在结束时恢复原值。验证期间请暂停编辑网站内容，避免恢复操作覆盖你的同时修改：

```sh
node scripts/verify-local.mjs
```

也可以分两次运行验证重启后的持久化：先准备脚本自己的私密文章和图片，重启开发服务器，再检查并清理：

```sh
node scripts/verify-local.mjs --prepare-persistence
# 重启开发服务器
node scripts/verify-local.mjs --check-persistence
```

本地验收脚本通过标准输入读取管理员密码，不从文件、环境变量或命令行参数读取。例如 PowerShell 可用 `$password | node scripts/verify-admin.mjs`，不要把真实密码写入脚本或日志。`verify-admin.mjs` 只创建并清理带随机标识的测试文章和图片，不修改个人资料或密码；不要在运行时并行编辑这些测试内容。`verify-local.mjs` 会临时修改个人资料和头像并恢复原值，相关说明见上方。

## 备份与恢复

开发服务器停止后，复制整个 `.wrangler/state/` 目录即可备份本地 D1 数据和 KV 图片。恢复时先停止服务器，再将备份内容放回 `.wrangler/state/`，然后重新运行 `npm run dev`。不要在服务器运行时复制状态目录。`.sites-runtime/` 主要保存本地工具状态，也可能包含手动导出的数据库备份；网站正常运行数据以 `.wrangler/state/` 为准。历史生活保护、管理员登录和个人资料工具的迁移及备份文件保留作恢复参考；停用生活功能不会删除旧表或记录。若在没有 `life_security` 数据的全新数据库上应用管理员迁移，管理员密码不会被初始化；请从已有备份恢复数据，不提供公开的密码初始化接口。`.vinext/` 保存开发服务器状态；清理本地目录前请保留需要的备份。
