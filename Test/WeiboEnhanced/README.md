## iOS Inset Grouped List 导航更新

首页仅列功能区导航；点击进入独立页面，所有分组直接显示，没有任何折叠控件。排序与名称进入独立编辑页，返回不丢草稿。浅灰背景、白色圆角内嵌组、细分隔线、约 50px 同行标签和橙色开关，顶端返回/短标题/全局搜索，底部全局保存。

搜索跨全部功能区与编辑页，点击结果定位原控件，不复制控件；隐藏页面仍完整参与保存。327 个标量与 91 个 typed bool 的原语义映射、受保护项、首次 fine 初始化、32KB 限制均保持。旧配置无需重置，读取不会写入或自动启用已关闭总控。运行脚本、common/schema、API handler、入口和订阅规则不改。

新增 `node inset-ui-tests.js` 验证页面导航、控件唯一可达、无折叠、跨页草稿及保存、搜索跳转返回、非法输入和容量；旧 V5 DOM 的折叠断言改为等价独立页可见性断言，其余断言保留。DOM 测试不代替真机布局验收；本环境浏览器两次导航超时，未取得 390×844 实际截图，不宣称已通过视觉/微博真机验证。

## 开关方向与位置（本次 UI 兼容调整）

内容开关统一：**开启=屏蔽/隐藏/清理，关闭=保留**。原来的 show/preserve/retain/菜单保留值与 typed Visible 字段仅在界面反显、保存反存，存储与响应脚本完全不变；旧配置无需重置或迁移。用户任务与服务默认存储 false，界面为开启屏蔽。隐藏图标不等于隐藏整个模块。

“运行与入口”独立放置“启用增强”“保留设置入口”，保持正向状态语义。“高级兼容”父路由处理控制整个响应的原精简流程，不冒充单个内容模块。三项 fine 模式由编辑自动初始化，不显示为内容开关。标题统一、关注跳转、图标类型及仅保留感兴趣超话属于非屏蔽兼容行为，另组明确标示“开启=执行所述改写”。

位置索引：用户任务与服务=我→用户任务/微博购/短剧/稀缺装扮整卡；任务中心=我→独立任务中心卡片；快捷网格=我→相册、赞/收藏、浏览记录等入口区；详情菜单=博文右上角⋯；首页导航=顶部导航，不是底部导航。组标题与必要的一行位置提示辅助定位，支持位置关键词搜索。尚无真机位置证据的 source 字段统一标“兼容项：具体位置待确认”，不虚构页面位置。界面元数据由 ui-semantics.js 单一 schema 生成；semantic-map.json 为机器可检查完整清单（含存储方向、scope/location/operation）。

本次不修改 API schema、32KB 限制、独立 grid 设置入口、ua/from settings query 或 config analyze；不修改正式版本及其他远端文件。

# 微博增强 V5 紧凑模块设置测试版

**已实现功能完整分类版，非全App所有组件完整支持。** 本地隔离自 V3 `4192ad47d1e33a4d6f8674328be424bca3525dd4`；只开发和发布 `Test/WeiboEnhanced/`，正式文件、原作者 rucu6 署名及 source 基线不变。原生 cardEditor 设置入口现与可隐藏快捷网格解耦（下述规则）。不代表已完成微博 / Quantumult X 实机验收。

## 快捷网格关闭后的设置入口修复

入口不再要求 `100505_-_top8` 存在或非空：主页面须有唯一已知 `profileme_mine`（grid/group/items 数组），以及唯一有效 `100505_-_manage` cardEditor 安全模板。唯一有效且非空快捷网格优先在其后插入；网格隐藏、八格全关、空网格或歧义网格时回退 manage 之前。未知/歧义网格不改写；无模板、歧义模板或关注分页不注入，不凭空生成模板或从用户资料重建。公共图标、展示字段白名单及 browser scheme 保持不变。

`profileMe=false` 仍可独立显示入口；增强总控 `enabled=false` 或 `injectSettingsEntry=false` 仍关闭入口。精细模式只剩受保护资料及 manage 时入口可用，不恢复快捷网格、不恢复已隐藏推广、不改写保存配置。QX 需刷新测试运行脚本 `wb-enhanced-v3.js`（旧兼容名 `wb-enhanced-v2.js` 同步），重新进入微博“我”页；入口修复自身不改变设置页/API/UI。此次任务服务开关还需刷新 `settings-api-v3.js`（V2兼容名同步）并重新读取设置页，无需换订阅地址。

新增 `node entry-independence-tests.js` 运行时 18 组；设置 `WEIBO_HAR=/path/to/capture.har` 后再增加真实 HAR 内存回放 18 组，共 36 组。覆盖网格隐藏/空/八项全关/全部模块关闭、仅资料 manage、route false、无/歧义 manage、分页/异常资料、重复迁移幂等及显式 false；完整响应比较保护账户、动作与相邻字段。HAR 不写入 fixture、不输出 body/query，不代表真机布局与点击已验收。

## 安装与配置

测试订阅 URL 保持不变：

`https://raw.githubusercontent.com/Zz1xuan/ONE/main/Test/WeiboEnhanced/WeiBo.conf`

在 QX 更新测试重写，停用其它微博重写，不要同时启用正式与测试订阅。确认重写、MITM 主机生效，从微博“我”页面原生管理入口进入“微博增强设置”。也可在 QX 接管的浏览器打开 `https://api.weibo.cn/minis-enhanced-v2/settings`。这是本地重写虚拟页面，不是公网网站。

运行文件名仍使用 `wb-enhanced-v3.js` / `settings-api-v3.js`，V2 文件名为相同内容兼容别名；页面是 V5。保留现有订阅地址、虚拟入口、存储键与 schemaVersion=3，避免旧用户配置丢失。

## 按用途分类

1. 总览与运行状态：增强总控、原生设置入口、读取及保存状态。
2. 我的页面：精细模式、模块/网格显示排序文字、红点、实验图标隐藏。
3. 首页与关注流：导航精细模式、导航/子分组、推荐频道整块隐藏、实验默认关注页、推荐/关注流展示。
4. 发现搜索与热搜：头部、更多频道、横幅、工具、热词、导航图标和卡片装饰。
5. 博文详情与操作菜单：新旧菜单、各状态文字、详情频道装饰。
6. 评论：旧/新评论总控、源字段保留。
7. 消息私信：素材、清理按钮显示、提醒展示、消息反馈菜单。
8. 视频：现有全屏、详情、连播处理；不假装提供未支持视频首页编辑。
9. 发布与启动：发布器分组、首页发布/红包入口、快捷操作整块、反馈菜单。
10. 开屏广告：SDK、预加载、缓存开屏字段。
11. 共享外观与内容清理：头像/装饰、商品/热评、投票，标明跨首页/详情/评论等范围。
12. 高级兼容：通用页面、个人主页相关旧兼容控制；不冒充未观测个人主页编辑器。

实际模块优先：通过首页进入“我的”后全部直接显示，直接列出已支持的 11 个固定模块与 8 个快捷网格；另有“用户任务与服务”一行，默认开启（屏蔽），关闭后保留已确认的任务服务整卡（用户任务、微博购、短剧、稀缺装扮），不拆分 tab，也不影响独立的“任务中心”。该卡没有顶层 itemId，仅在 `category=card`、`data.card_type=236`、固定 WBox 应用/页面及完整 channels/card_list 结构同时成立时识别；其他未知 236 卡保留。首次编辑该开关自动开启 fineProfile，总控或 profileMe 的既有关闭状态不被覆盖。每行中文名称 + 右侧 iOS 风格 switch，基础行高 50px。资料和更多功能受保护，说明集中显示。菜单、导航、发布等进入独立功能页面；不把所有 schema 控件同时塞进首屏。单项技术详情、重复“开启＝…”及主界面技术键全部移除。

### 开关语义与位置

普通内容行统一为开启=屏蔽/隐藏/清理，关闭=保留。只通过独立 `ui-semantics.js` 元数据及 `toChecked` / `fromChecked` 两个互逆函数在界面与现有值之间转换；配置 schema、API、存储布尔方向及响应脚本语义均不变，旧配置无需重置。`showProfileTaskServices` 的旧值 false 因此显示为勾选（屏蔽），而 typed visible、菜单保留及 source preserve 映射均在首绘、草稿依赖和保存走同一转换。任务卡与独立任务中心、快捷网格入口与仅隐藏图标分别标注；顶部导航注明不是底部导航；详情菜单注明博文右上角。无证据的 source-only 项标“兼容项：具体位置待确认”，父路由另标覆盖整页响应。总控“启用增强”和入口“保留设置入口”保持正向状态语义；fine 模式自动处理并从常规开关列表隐藏。排序、改名仅作用于顺序与文案。

排序使用“排序与名称”进入独立编辑页的上移 / 下移按钮，按钮带可访问名称；改名输入只在编辑时显示。每个 typed 编辑槽唯一归属，不重复渲染排序、名称、显示三套完整长列表。327 个旧/新增 bool 与全部 21 个 typed 字段仍保留能力，接口总控、旧菜单保留开关及 236 个 source 细项集中放在统一“高级兼容”，独立导航页直接显示。统一搜索仅在真实生成的控件中匹配，可直接定位高级页；尚未实现的建议/频道不生成假控件。

### 首次编辑与兼容

- 无操作时 fineProfile / fineTabs / fineMenus 仍为旧配置值，默认关闭；读取不会改写配置。
- UI checked 表示屏蔽/隐藏，unchecked 表示保留。模块/网格默认显示状态按相反布尔绘制；旧字段 preserve=true 显示为未勾选。首次 fine 初始化使用相同的 checked 转换，旧配置默认值与实际处理效果不变。
- 模块显隐、排序或改名的首次编辑会自动开启对应 fine 模式，并先初始化有限白名单的 visible 映射为旧有效显示，再应用本次改变；保留已有显式 false，避免一项编辑意外恢复其它已知推广模块。其他选项不动，未知动态模块仍默认保留。首页精细模式仍尊重旧 homeExtend 推广导航清理及显式保留开关。
- 已保存的精细模式使用显式配置；关掉精细模式可恢复旧清理，清空改名可恢复原文；恢复默认仍为完整默认设置并需确认。
- 从原始 response 构建显隐/排序，可恢复原清理删除的已返回模块；不补造服务端未返回的项目。无网格响应也可编辑存在的模块；多个重复网格的歧义响应保守退回旧流程。
- 总开关或父路由关闭集中提示，并提供“启用所需处理”；不会擅自改写用户的 false。消息反馈菜单依赖保留推广父卡片，提示集中显示且不自动恢复推广消息。保存确认仍提示未满足依赖，不把存储成功等同于功能已生效。
- 固定模板中文名据审计 HAR 的 itemId 与显示文字核对；活动类用明确模块名，名称可能随服务端变化。没有文章内容、用户名称或真实账户 fixture。会员等级/图标隐藏仅为外观字段处理，不是会员权益解锁。

### 布局修复

旧页面每行叠加解释、依赖与独立 details，占高约 150px；默认 details 元素通用 margin/padding 又进入行内。现不生成任何行内 details，row 使用不换行 flex，文本 child `min-width:0`、`flex:1 1 0`，switch 固定 48×29px 且不收缩；编辑区单独占行，不挤开 switch。底部保存条和正文均预留 safe-area。技术键、源字段证据及局限保留在本 README / schema 文件，不占普通模块行。

## V4 新增与修复

- M03：模块文字补到已观测 `header.title.content`，不改主资料用户名/身份。
- M04：已知网格 `image.iconUrl` 可整槽隐藏；原图默认，实验外观，不接收任何 URL。任意图标替换/预置替换尚未开放。
- T03：隐藏 `homeHot.recommendCategory.pageDatas` 推荐频道管理整块，保留我的频道。不按个性化 ID/标题做逐项编辑。
- T04：实验“优先关注默认页”，仅当剩余导航确有 `pageDataType=homeFeed` 且 `pageId=homeFeed` 时，将 `defaultPageId` 引到该页；不存在则不改。不修改语义未确认的 `feed_default`，实际落地效果待真机，仍为 partial。
- H01 / D03：热搜与详情频道装饰图标显示控制，只删已观测 `titleInfo.icon/iconDark`，不删除频道、不改选择引用/转评赞内容。
- H03：热搜 card_type 4/6 的图标/箭头展示隐藏，保留榜单项目顺序和内容；源清理过滤开关仍独立。
- N02：三种已观测消息父菜单类型补排序和文字（`noticeMenuOrder` / `noticeMenuLabels`），同类型变体共同变化，未知项稳定保留，scheme/action/state 不变。**本 HAR 的这些菜单位于被旧清理移除的推广父卡片内；须显式开启统一高级兼容中的 `retain__2_messageflow_notice_393` 才能显示，不自动恢复推广消息。**

47 候选现为 **20 implemented / 25 partial / 2 deferred**。详见 coverage.md / candidate-coverage.json；所有47项均复核，partial 未支持部分逐项保留，不改称 complete。

仍 deferred：H05 搜索建议（HAR有数组，但静态reject先拦且无严格运行路由，不新增无效控件）；S07 视频首页频道（虽有3频道，但同为video类型，flowId缺确认语义，不按标题猜）。M04/T03/T04/H01/D03由deferred扩为有限partial，不表示完整频道管理、任意图标或默认页全支持。底栏只有空模板、个人主页缺捕获，均不开放假控件。未开放任意 URL/scheme、真实权益身份改写、业务动作自动化、榜单内容或排序。

## 保存与兼容

精细模式默认关闭，旧模式沿用原清理。任务服务整卡开关 `custom.showProfileTaskServices` 默认 false：这是对先前精细模式把遗漏推广误当未知模块恢复的定点修复，旧精细配置更新后该卡默认隐藏；明确开启才从当次原始响应恢复完整卡片，不生成服务端未返回的内容，不修改其中商品、任务、反馈参数。fineProfile 关闭时该开关不改变旧清理，其余未知模块继续保护。固定存储键 `minis.weibo.enhanced.config.v3`；缺失时只读原 V2 配置，显式 false/order/labels 无损，新字段仅补默认，不删除旧键。GET/运行不写偏好，保存只写 V3。损坏配置不静默覆盖。

请求、合并、持久化与 UI 统一 UTF-8 32768 字节上限；本地最大合法 schema（每个 typed map/order 全填、24 emoji文字）21398字节。32768精确边界成功，32769拒绝且零写。**这是软件边界验证，不保证 QX 真机容量。** reset 走完整保存及服务端确认回绘路径。

settings 允许 ua/from 参数，config 无query并保留 `script-analyze-echo-response`，严格HTTPS host/path统一门控。未知路径不处理。静态 DOMAIN/reject 不受页面开关/总控控制；source 已知问题见 known-source-bugs.md，未借本次功能扩展静默改变。

## 可复现验证

Node.js 构建输入与 Acorn 8.14.1/MIT副本在本目录：

```sh
node refresh-schema.js
node build.js --release
node tests.js
node custom-tests.js
node endpoint-tests.js
node route-tests.js
node observable-endpoint-tests.js
node v3-tests.js
node v4-tests.js
node config-boundary-tests.js
node release-tests.js
```

本地额外 HAR 测试（不发布 HAR/fixture/真实响应）：

```sh
WEIBO_HAR=/path/to/capture.har node v4-har-tests.js
```

基础115、隔离源操作236、端点8组、路由311、可观测端点67、V3 41、V4 14、配置边界6、发布11均通过。236隔离测试不是236全端点覆盖；196源细项仍缺真实HAR可观测变化证据。

HAR仅内存：122 API JSON响应默认回放0失败，11接口19响应原定制断言；新增10项控制/依赖断言实际改变111展示槽，完整响应与期望比较验证相邻字段未变。消息菜单特意测试父卡片保留依赖，防止被过滤吞掉后误判。

V5 新增 DOM 8 组通过：行内两个子元素、无单项 details/重复说明，327bool 与全部 typed 槽唯一覆盖，11模块/8格、默认四格、受保护入口、按需编辑、首次 fine 初始化/false/其他选项保留，排序改名独立、dirty/读取/保存/reset、真实项搜索及高级按需展开、32768 字节合法边界与超限拒绝。运行：在仓库外安装 linkedom，并设置 NODE_PATH 后执行 `node v5-ui-tests.js`（不提交 node_modules）。DOM 为结构/行为测试，不是浏览器排版引擎。

V5 runtime 5 组通过：9 可隐藏模块及全部八格分别隐藏/恢复、不虚构缺失项，排序改名只影响目标文字和序列，业务动作/账户/相邻字段保持，关闭总控/父控保留原数据，旧模式四格与无网格兼容。V5 HAR 18 组通过：9 模块 + 8 网格显隐恢复以及排序改名，使用完整响应期望比较保护相邻字段；HAR 仅内存读取，`WEIBO_HAR` 环境变量传入本地文件，不发布 HAR 或真实凭据 fixture。

开发阶段曾成功打开 390×844 WebView 并取得截图，确认为真实单行 switch；之后会话中断，最终修改（工具行定位/总览总控/模块顺序）仅有 DOM 回归证据，最终全页 320px/390px 排版不冒充视觉验收。尚未进行微博/QX 真机验证。

## 任务服务整卡专项回归

`node task-services-tests.js` 为 19 组合成运行时/API持久化回归；`WEIBO_HAR=/path/to/capture.har WEIBO_PROFILE_COUNT=2 node task-services-tests.js` 在新增抓包两份个人页响应上合计 30 组。`NODE_PATH=/path/to/node_modules node task-services-ui-tests.js` 为 4 组DOM回归，验证我的区域单行开关、默认隐藏、自动初始化、旧 false/order/labels、总控保护及保存回读。仅发布合成测试，不发布HAR或真实fixtures。已有所有schema/DOM/边界/运行时回归继续通过。

新增HAR中一份个人页响应是未清理形态，另一份含本项目增强设置入口与精简网格，明确为改写产物，不能把注入入口当服务器模块。两份均有同一无 itemId 的任务服务模板；整响应两态比较只允许目标整卡变化。关闭fineProfile、无目标、其他appid/page/category/card_type、不完整结构、未知分页均不扩大匹配；重复处理与隐藏快捷网格后的入口回退仍通过。尚未做QX/微博真机验收。

## 仍须真机验收

QX POST持久化及32KB容量、原生cardEditor入口点击/布局、页面视觉、缓存与重新进入页面联动、实验图标隐藏布局、默认页与feed_default关系、提醒tab数值的真实语义。implemented只表示本地能力范围，不代表这些限制已解除。
