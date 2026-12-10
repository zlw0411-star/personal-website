# 当前进度（2026-12-10）

## 状态：已完成并发布

- 已对照七个公开 GitHub 仓库默认分支核对最新提交：新增 `docmind`（`fb9f5fe4205ea76d7113532ed8a38329c451b142`）；航空订票升级到 `64c42c8a43c679216cf610fc740064a65eb692f3`；校园卡与餐饮点餐同步最新文档提交（`a943a816dfc48dac60975b95383cb2a8b06d1b38`、`f1ce1b427a33d8f2ed9f7c729e0bb8f979dd1bb1`）；Desktop Pet、学习资料分析助手、余烬试炼 SHA 未变。
- 更新 `lib/portfolio-data.ts`、`app/page.tsx` 与 `scripts/verify-portfolio.mjs`：新增 DocMind（Spring AI 1.0.0、8 个 `@Tool`、向量 + 中文 BM25 + RRF + `gte-rerank-v2` 混合检索、确定性 JD 匹配、状态化模拟面试与离线评测 CI）；航空订票同步 Java 21 虚拟线程、Spring Boot 3.4、Spring Modulith、钱包/幂等/VIP/选座 `FOR UPDATE` 当前读、RabbitMQ 延时队列、Resilience4j AI 助手与 OpenTelemetry/Prometheus 可观测性。同时同步更新云端 D1 个人简介。
- 已执行 `npm run verify:portfolio`（8/8 通过）、`tsc --noEmit`、改动文件 ESLint 与 `npm run build`；未运行七个来源项目的业务测试。
- 已发布到 <https://lingweiz.cn>，Cloudflare Worker `aboutme` 版本 `54906859-40b0-4d8c-9349-425ea362b68e`。

# 当前进度（2026-12-08）

## 状态：已完成并发布

- 已对照六个公开 GitHub 仓库默认分支核对最新提交：航空订票 `052002dc72e63826ed58d9371da4ee6933aaccc4`、餐饮点餐 `6339c2596dce5b5bbad5b5738cdee9158ef41579`、余烬试炼 `44c4c349b6f4adff343569858c5efa9bdb847434`；校园卡、Desktop Pet、学习资料分析助手 SHA 未变。
- 更新 `lib/portfolio-data.ts`、`app/page.tsx` 与 `scripts/verify-portfolio.mjs`：航空订票补充 Redis 7（航班 Cache-Aside 缓存、分布式锁、JWT `jti` 黑名单与 Lua 滑动窗口限流）、Springdoc OpenAPI、Docker Compose 及 GitHub Actions CI；校园卡补充 `HikariCP` 与 `GitHub Actions` 标签；餐饮点餐补充 Docker Compose 与 GitHub Actions CI；余烬试炼补充首领近身护佑与 1.5 倍经验、AI 躲避与修复及无头浏览器冒烟测试说明；报告生成平台按简历口径补充 SSE 流式增量、`manualEdited` 防覆盖与 pytest 接口自动化测试。同时同步更新云端 D1 个人简介（包含 Redis 7、Docker Compose、CI 及人工智能训练师三级证书）。
- 已执行 `npm run verify:portfolio`（8/8 通过）、`npm run typecheck`、改动文件 ESLint 与 `npm run build`；未运行六个来源项目的业务测试。
- 已发布到 <https://lingweiz.cn>，Cloudflare Worker `aboutme` 版本 `9f893cbb-a51f-46c9-aa86-7eea25609685`。

# 交接进度（2026-10-19）

## 状态：已完成并发布

- 已核对六个公开项目仓库的默认分支：校园卡 `f1a1a063deb353098ed45ae5cd245ba1f230d438`、航空订票 `076986b6260376401431cf4e7371f0462c4741fd`、餐饮点餐 `aa9cd1afaaa50f955de574e68de4720ca6b45207`、Desktop Pet `d08f0d97743c37bb4cf9eccd1fa7e15a0b792e5f`、学习资料分析助手 `44534535179e9fdad4d29ea203a29020e0574815`、余烬试炼 `06bf3d6dd71304f654431173cb8c11e4255ed0d3`。
- 本轮内容重点为余烬试炼首领竞伤、四张地图和新增技能；订票系统 JWT 密钥配置与拒绝占位密钥启动；校园卡仅有脚本变化。餐饮项目旧 SHA 比较接口返回 404，按当前源码复核既有业务范围。桌宠和学习助手 SHA 未变。
- 未运行来源项目的业务测试；测试文件、模拟记录或仓库历史验收结果均不作为本轮通过证明。未改真实 Profile、文章、图片、管理员设置或密钥。
- 作者只读作品集检查 7/7、TypeScript 检查、生产构建通过；本地 HTTP 验收 52/52，线上同一脚本增加订票文案与四地图严格断言后 53/53。
- CUA 实际点击验证项目列表→余烬试炼详情→返回。桌面与 390px 视口下游戏详情无横向溢出，控制台无错误；八个详情由 HTTP 检查覆盖，并非逐页 CUA 浏览器遍历。
- 已发布到 <https://aboutme.lingwei.workers.dev/projects/emberfall-arena>，Cloudflare Worker `aboutme` 版本 `91eb65d4-a9ee-4f33-a045-f7690e222bb3`。
- 本地与线上 Profile hash 未变；未修改真实数据库、图片或账号。未运行来源项目业务测试；仓库中的测试工具或历史模拟结果不作为本轮通过证据。

# 交接进度（2026-10-16）

## 当前状态：游戏双模式介绍已同步并发布

- 余烬试炼已对照最新 GitHub 提交 `2cf4a3430a985424effc32b4cad490c254eeb2bc` 更新：经典远程/近战刀战、鼠标定向与按住连斩、三刀技、近战 AI、独立刀光与残影反馈。
- 更新项目列表摘要和游戏详情，保留原 slug、GitHub 链接、技术栈及首页精选顺序。仍明确为 1 玩家 + 11 本地 AI，不新增在线多人或未经核验的试玩地址。
- 新增双模式与战斗/视觉边界检查，只读作品集检查 7/7、TypeScript、改动文件 ESLint 和生产构建通过。隔离 Miniflare 与线上 Edge 检查均通过，包含八个详情的完整功能/实现/范围文案及手机布局，未捕获未处理 JS 异常。
- 已发布 <https://aboutme.lingwei.workers.dev/projects/emberfall-arena>，Worker 版本 `22b75433-58b5-4279-b92d-c9f7b1b64202`。未修改游戏源码或网站真实数据，未运行游戏业务测试。依据与边界见 [作品集同步记录](docs/portfolio-sync.md)。

## 首轮同步（2026-10-16 白天）

- 已对照六个公开 GitHub 仓库的默认分支与实现更新项目文案：校园卡、航空订票、餐饮点餐、桌宠、学习资料分析助手，并新增余烬试炼。核对提交与依据见 [作品集同步记录](docs/portfolio-sync.md)。
- 五个旧案例不再误标“源码暂未公开”，加上新增游戏共六个 GitHub 源码入口；完整列表共八个案例。
- 首页精选为校园卡、航空订票、学习资料分析助手，两个 Java 全栈项目仍在前；机械臂保留在完整列表中。
- 新增只读 `npm run verify:portfolio`，6/6 通过；TypeScript、生产构建通过。首页及项目详情返回链接补齐 `SiteLink` 普通锚点，避免固定 vinext 版本的软导航问题。
- 已通过隔离 Miniflare 生产构建与线上 Edge 无头浏览器检查：桌面首页到列表、八个详情及标题元数据、六个源码链接、返回跳转、390px 手机布局与精选卡跳转、未知项目和未启用管理页 404，未捕获未处理 JS 异常。
- 已发布至 <https://aboutme.lingwei.workers.dev>，Worker 版本 `3de95f74-1dee-4704-90b4-b53c7ac8df5d`。本次未迁移或修改真实 Profile、文章、图片、密码及管理配置，未重新执行其他项目的业务测试。

## 历史记录（以下保留原始上下文，不代表当前发布状态）

> **2026-10-15 更新：已部署上线。** Worker `aboutme`，地址 `https://aboutme.lingwei.workers.dev`，
> 数据在云端 D1（亚太区域）与 KV；两项资源的真实 ID 只保存在本机被 Git 忽略的 `.env.deploy` 中，不写入仓库。
> 本地 10 篇文章与个人资料已同步到云端。部署与日常发布步骤见 [DEPLOY.md](DEPLOY.md)。
>
> 本轮改动：
> - **图片存储 R2 → KV**（R2 需要绑国际卡，KV 包含在免费计划内）：新增 [lib/server/media-store.ts](lib/server/media-store.ts) 适配层，
>   改动三个媒体路由与构建配置；新增 KV 专项验证与本地图片搬迁脚本。隔离生产验收 55/55 通过。
> - **修复站内点击不跳转**：根因是 vinext `1.0.0-beta.5` 客户端软导航在点击时抛
>   `TypeError: e is not a function`（业务代码无关）。公开页面站内链接改用普通 `<a>`
>   （见 [components/public/SiteLink.tsx](components/public/SiteLink.tsx)，集中说明原因），
>   已用无头浏览器在线上与本地验证 6 个跳转步骤全部正常且无 JS 异常。
>   后台管理界面的 `next/link` 未改（生产后台默认关闭）；升级 vinext 至 1.2.0 后可整体换回。
> - 已知限制：`workers.dev` 在中国大陆被 DNS 污染且 SNI 封锁，国内访客需自备代理；
>   绑定自有域名（免备案，Cloudflare 代理 IP 实测可达）即可解决。

## 历史：2026-10-11 Sites 暂停状态

- 生产相关改动的 typecheck 与 build 已通过。公网发布及相关验收按用户要求暂停；Sites 已注册但尚未发布（`live` 为空、版本为 0），不会继续发布或迁移。
- 本地 D1/R2 内容尚未迁移。最近一次隔离生产 HTTP QA 有 7 项断言、6 项通过，管理员 CRUD 子验收失败，原因尚待定位；没有重跑 QA。
- 用户本地服务器 PID 21064 保持运行，本轮未停止。

## 本地界面调整

- 已适配固定版本 `49ce16c0dd1b382edc1ec2cef6120345776d19b9` 的 React Resume Template Hero、About、Section、ResumeSection、TimelineItem，以及 Header/Footer 结构；MIT 许可文本保存在 vendor 目录。首页改为米白背景的图文布局，动态 Profile 简介与真实头像只展示一次；经历以保留真实发布日期的时间线呈现。原创场景 SVG 文件保留，但首页不再引用；没有复用模板作者的示例资料或图片。
- 公共导航只在共享页头出现一次，并按首页、经历、生活及详情类别显示当前栏目。手机导航入口持续可见，长文本可换行；补充跳转正文与焦点样式，并为首页介绍、经历概览和经历列表增加轻量滑入。渐入只移动位置、不淡化正文；无 JavaScript、初始化失败或启用 reduced motion 时内容保持可见。
- 最终 TypeScript 检查、Sites 生产构建和 `git diff --check` 均通过；root 执行的 35 项只读 HTTP 检查全部通过，Profile 与公开经历 API 响应指纹前后相同，本轮没有数据库写入。首页首次加载受旧模块解析错误缓存影响，更新时间触发热重载后检查通过，未重启服务器。
- 浏览器自动预览不可用，手机视觉、实际点击和动效效果尚未验收。公网发布、内容迁移及此前生产 QA 仍暂停；上方记录的生产 QA 管理 CRUD 失败尚未查明，不视为已解决。用户本地服务器 PID 21064 保持运行。

本轮按 6-luna 分工完成只读检查和定向修复，之后由 root 审查。修复隐藏未填写的默认 bio/about，按约定保留可编辑昵称占位；其他修复涵盖生成来源与计数、后台列表正文负载、编辑器选区状态、富文本标题与列表编号，以及 IPv6 Host 解析。完整回看见 [AUDIT.md](AUDIT.md)。

## 已完成与验证

- 生成结果按经历与生活约 3:1 的篇幅比例取材；换行不计入权重，预算不足时只有省略号的摘录不计为来源。经历概览只使用经历，预览列出实际来源数并提示省略记录。
- 后台列表在数据库查询时投影正文以外字段，详情继续返回正文；生成来源计数对应实际进入结果的记录。
- `verify-profile-storage.mjs` 的隔离 D1 验收通过，覆盖四类联系方式读写、重启持久化和清空。
- `verify-admin.mjs` 与 `verify-life.mjs` 的本地 HTTP 验收通过，覆盖随机自有 fixture 的 CRUD、权限、图片、no-store、HEAD、登出和会话重放；另确认列表不含 `body`、详情含正文。
- 生成 HTTP fixture 以 10 条私密经历验证了 8 条实际来源、0 条生活来源、2 条省略；匿名请求返回 401，公开列表不含 fixture，每条详情返回 404，敏感来源状态元数据和经历:生活 3:1 权重元数据保留。公开 SSR fixture 另验证开发/生产预览中的列表 start=5、正文 h2–h4、页面单个 h1；fixture 均已删除。公开页、遗留地址重定向和开发匿名管理登录页已验证。
- 此前本地生产预览中公开页返回 200；4 个管理页面和 10 个 API 方法全部返回 404，生产模式管理入口关闭已验证。这是本地预览结果，不代表 Sites 已发布。临时本地预览遇到 worker 热重启中断（503/超时），按明确中断提示重试后方法病例通过；稳定性留待观察，未将其归为权限缺陷或浏览器验收。
- 真实 profile 前后指纹未变化；未运行会修改真实 profile 的 `verify-local.mjs`。HTTP 脚本清理自身的测试记录、图片和会话。
- 纯生成逻辑测试、TypeScript 类型检查和生产构建均在最后修改后通过。

## 尚待验收与改进

- 公网支持准备项（当前暂停）：公开页页脚始终显示“管理内容”入口，README 已补充 Sites HTTPS、云端 D1/R2、服务端管理员配置和通过管理员 API 迁移正文的说明；尚未部署到 Sites，也尚未迁移内容。
- Edge 自动化环境缺少 `browser-service.mjs`，浏览器交互、未保存内容返回提示和手机布局未完成验收。
- 有更多内容后再评估分页；媒体清理需考虑草稿引用和其他编辑标签仍在使用的图片。
- 全新空库当前没有首次管理员密码初始化 CLI，管理员登录采取 fail-closed；需要恢复时使用已有备份。
- 多标签同时编辑没有版本冲突检测，后保存内容可能覆盖先保存内容。
- 跨设备恢复需备份 `.wrangler/state/`，单独备份 GitHub 源码不能恢复 D1/R2 内容。

用户本地服务器 PID 21064 保持运行，本轮未停止。不要运行会写真实 profile 的验收脚本。密码、哈希和真实资料不应写入仓库；本地数据备份与恢复说明见 [README.md](README.md)。
