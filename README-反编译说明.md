# 语文拼音点读小程序 · 反编译还原说明

- **源缓存**：`C:\Users\rongzhigang\AppData\Roaming\Tencent\xwechat\radium\users\a2f22fecb3bc7c3b194ca26c63566338\applet\packages\wxc501ae2239fdde30\38`
- **最终项目**：`D:\cmm\Project\yuwen-code`（可直接用微信开发者工具导入）
- **中间产物/复用脚本**：`D:\cmm\Project\yuwen-code-work`
- **APPID**：`wxc501ae2239fdde30`
- **最近更新**：2026-12-23，源包由 5 个 wxapkg 增至 12 个（新增 7 个分包），已全量重新解包还原

## 一、还原流程

1. **V1MMWX 解密**：复刻 UnpackMiniApp.exe 算法（PBKDF2-HMAC-SHA1 + AES-CBC + XOR，XOR key 为 APPID 倒数第 2 位 `3`），12 个 wxapkg 共解出 665 个文件。
2. **wxappUnpacker3 解包**：先解主包 `__APP__`，再以 `-s=.../__APP__` 逐个解包 11 个分包；工具适配包括：
   - `wuSandbox.js`：`allowAsync: true`（app-service.js 含 async 语法）
   - `wuJs.js`：沙箱补充 `__wxCodeSpace__` 及 `batchAddCompiledTemplate` / `batchAddCompiledScripts` / `addComponentStaticConfig` / `addTemplateDependencies` / `enableCodeChunk` / `initializeCodeChunk` / `setStyleScope` / `setRuntimeGlobals` / `gdc` 等新版编译器方法
   - `wuWxml.js` / `wuWxss.js` / `wuConfig.js` / `wuRestoreZ.js` 的既有修复
3. **全套经验修复**（`repair_all.py`）：app.json 分包页面重新分配（主包 7 页 + 11 个分包 109 页）、同步 207 个分包静态资源、清理 166 处 vm2 污染、裸名 require 改相对路径、修正 3 处 chunk 越界 require、122 个 VM 模块注入 require shim、静态预加载全部 199 个哈希模块（覆盖率 100%）、crypto-js 转发、关闭 `ignoreDevUnusedFiles`、写入 project.config.json。
4. **新版 WXSS 恢复**（`recover_wxss_full.js`）：从 `page-frame.js` / `app-wxss.js` 提取 `__wxAppCode__['xxx.wxss'] = setCssToHead([...])` 与 `__COMMON_STYLESHEETS__`，内联公共样式，恢复 119 个真实 WXSS（另 1 个 `pages-renzi/pages/renzi/index.wxss` 源码本身为 `setCssToHead([])` 空样式）。
5. **新版 WXML 恢复**（`recover_wxml_new.js` → `recover_wxml_v2.js`）：本包使用 `__wxCodeSpace__.batchAddCompiledTemplate` 编译的 render function 格式。加载 `common.app.js` 自带运行时，注册全部 120 处模板调用（共 121 个模板），用 stub 运行时执行渲染函数捕获 DOM 树并序列化；`recover_wxml_v2.js` 进一步用符号值穿透 `X/Y/Z/gdc`，从渲染函数还原出 `wx:for`、`wx:key` 与 `{{}}` 动态绑定，共 69 处 `wx:for`、830+ 处 `{{}}`，并修复符号算术导致的 `NaN`、动态下标表达式、204 处 `data-*` dataset 属性与条件 class / 条件文本。

## 二、校验结果

| 项 | 结果 |
|---|---|
| JS / JSON | 356 / 122，语法全部通过 |
| WXSS | 120，语法全部通过，组件非法选择器 0 |
| WXML | 121，真实 121，占位 0 |
| 页面四件套 | 116 页齐全，缺文件 0 |
| 哈希模块静态覆盖 | 199 / 199，遗漏 0 |
| 静态 require 命中 | 100%（未命中 0） |
| 静态资源 | png 36、mp3 184、svg 18、gif 2 |
| 项目总文件数 | 958 |

## 三、字体与全局样式修复（2026-12-23 补充）

针对 `Failed to load font .../__pageframe__/css/pinyin.ttf` 及首页/汉字学习 tab 样式缺失：

1. `fix_fonts.py` 从页面 `@font-face` 内嵌的 base64 提取出真实 TTF（11628 字节，`Hanyupinyin_cn`），保存为 `css/pinyin.ttf`，并在新建的 `app.wxss` 中声明全局 `@font-face { font-family: pinyin, Hanyupinyin_cn; ... }`，使 22 个依赖 `font-family: pinyin` 的页面（含汉字学习页）无需网络请求即可正常显示拼音。
2. 移除 `pages-diandu` 下 7 个页面共 8 处指向无效 `/css/pinyin.ttf` 的 `wx.loadFontFace` 调用，消除渲染层网络层错误。
3. 恢复原先遗漏的全局 `app.wxss`（`__APP____app-wxss.js` 中直接 `setCssToHead([...])()` 调用的片段：`.flex-grow-0` / `.kaiti` / `.pinyinfont` / `.container` 等），并补充汉字学习页引用的 `.weui-footer*` 底部样式。
4. 首页 `pages/index/index.wxml` 的学科切换 tab 由静态渲染出的空按钮还原为 `wx:for="{{subjects}}"` 动态模板，运行时按 `subject-chinese` / `subject-math` / `subject-english` 正确着色并显示标题。

## 四、WXML 动态绑定与接口基址修复（2026-12-23 补充）

针对 `pages-hanzi-tools/pages/renzi/renzi`、`pages/gushi/index` 等页面列表显示不全，以及 `http://127.0.0.1:8022/api/book/books` 请求失败：

1. **符号执行版还原器** `recover_wxml_v2.js`：覆盖 `__wxCodeSpace__._$runtimeGlobals` 的 `X/Y/Z/gdc`，用 Proxy 符号对象承载 `D.xxx` 与 `wx:for` 的 `item`，渲染时把所有动态属性、文本、内联 style 转为 `{{...}}`，并在循环体节点上还原 `wx:for` / `wx:key` / `wx:for-item` / `wx:for-index`。全量 121 个模板 0 渲染错误、0 占位、0 `NaN`、标签结构异常 0。`renzi.wxml` 恢复 `wx:for="{{allList}}"` 与 `{{item.renurl}}/{{item.duyin}}/{{item.id}}`、`hidden="{{!showPopup}}"`；`gushi/index.wxml` 恢复 `wx:for="{{sectionList}}"` 与 `{{item.title}}/{{item.desc}}/{{item.bg}}/{{item.url}}`。
2. **接口基址兜底** `fix_api_base.py`：包内 `resolveRuntimeEnvConfig()` 在 `develop` / `trial` / `release` 任意环境下均返回线上 `https://pinyin.nbuu.net/api`（实测 `/api/book/books`、`/api/hanzi-resources/images?ids=0` 均 HTTP 200）。`127.0.0.1:8022` 有两个来源：① 开发者工具把相对路径 `/api/...` 解析到本地服务端口；② 配置模块 `8FF0D31120666E4FE996BB16A56BF977.js` 在 `develop` 环境下把 `httpsUrl` 设成了 `http://127.0.0.1:8022/api`（`trial`/`release` 才是线上地址），导致 `19BE357420666E4F7FD85D7349250A77.js` 拼出绝对本地 URL、绕过 `app.js` 的相对路径拦截。现已在 `app.js` 顶部注入 `wx.request` / `uploadFile` / `downloadFile` 拦截（相对路径与 `127.0.0.1:<port>` 均重写到 `https://pinyin.nbuu.net`），并直接在该配置模块末尾覆盖 `module.exports.httpsUrl = "https://pinyin.nbuu.net/api"`，无需强制切 release。
3. **WXML 编译错误修复**：`fixNaN` 初版把含 `Y()` 调用的编译期字符串表达式误写入 `pages-diandu/pages/lianxi-4/lianxi.wxml`，导致 `unexpected end` 与渲染层 `__route__ is not defined`（点击声母表等跳转时暴露）。已收紧算术表达式提取条件（排除含 `Y(` 与引号的表达式）并修正括号切片。
4. **动态下标表达式修复**：`recover_wxml_v2.js` 的 `Sym.get` 原先把符号下标字符串化为 `{{expr}}` 并拼成 `pinyinList.{{currentTab}}.data` 这类嵌套 Mustache，导致 `fayin.wxml` 报 `Bad attr wx:for-items` 并连带 `__route__ is not defined`。现改为识别 `{{expr}}` 下标并输出 `[expr]`，一并修正 `fayin.wxml`、`shizi.wxml`、`info.wxml` 共 6 处。
5. **dataset 与条件 class 修复**（针对声母表弹框无法关闭、`Setting data field "maxRepeats" to undefined is invalid`）：编译器 `R.d(N,k,v)` 实际生成 `data-<kebab-case(k)>`，先前还原器直接写 `k` 导致全项目 204 处 `data-*` 属性丢失 `data-` 前缀（如 `data-count` 变成 `count`），`dataset.count` 为 undefined；同时 `L(N,"prefix "+Y($A?"a":"b"))` 条件 class 被静态展开，使弹框常驻 `show`。现按 `common.app.js` 运行时语义还原 `data-*`，并从渲染函数源码解析别名/循环参数，把条件 class 还原为 `{{expr ? 'a' : 'b'}}`（含嵌套三元与 `index % 6` 等表达式），另将 3 个拼音页的 `catchtap=""` 改为 `catchtap="noop"` 并补 `noop` 方法。全量 121 个 WXML 校验：嵌套 `{{}}` 0、非法函数调用表达式 0、`NaN` 0、标签结构异常 0。

6. **属性表达式括号成员访问修复**（针对 `pages/index/index.wxml` 报 `Bad attr class: unexpected token .`）：`recover_wxml_v2.js` 把运行时的 `X(...)` / `Y(...)` 包装函数直接替换为普通括号，产出 `(item).id`、`((item).word).length` 这类 WXML 编译器拒绝的表达式。现已在 `toWxmlExpr` 中剥离纯标识符/成员路径外的冗余括号，并用 `fix_wxml_parens.js` 批量修正 20 个 WXML 共 36 处表达式（同时校验 121 个 WXML 的 Mustache 语法，异常 0）；首页 tab 的 `aria-label` 也恢复为 `{{item.title}}{{item.current ? '，当前已选中' : '，打开小程序'}}`。

7. **表达式内 XML 实体修复**（针对 `pages/ziyuan/ziyuan.wxml` 报 `Bad attr class: unexpected ';' at pos13`）：`escapeXml` 原先把 Mustache 表达式中的字符串引号一并转义为 `&quot;`，而 WXML 编译器解析 `{{...}}` 时不解码 XML 实体，直接把 `&quot;` 中的 `;` 当作非法 token（pos13 即该分号）。现改为分段转义：静态文本做 XML 转义，Mustache 内的字符串字面量统一改为单引号（如 `guide==='account' ? 'account-panel' : ''`）。`fix_wxml_entities.js` 已批量修正 10 个 WXML 共 19 处；全量 121 个 WXML 属性级与表达式语法校验异常 0。

8. **条件分支（wx:if / wx:elif / wx:else）还原 v3**（针对 `pages_book/pages/home/index` 一直显示「正在整理书架…」）：新版编译器把条件块编译为 `B(condVar, fn)` + `fn` 内的 `if(condVar===1)…else if…else` 分支链，v2 渲染器无条件执行 `fn` 且符号数据在布尔判断中恒为真，导致所有条件块被静态固化成首分支（加载中）。新增 `recover_wxml_v3.js`：从 `condVar=<三元条件链>` 解析各数值对应的条件表达式，逐分支重写源码强制 `condVar` 取值并分别渲染，再按 `wx:if / wx:elif / wx:else` 组装；对嵌套分支通过 BFS 自动补齐祖先分支激活条件，并解析 `$A` 别名与循环变量映射。书架页现完整恢复 `wx:if="{{loading}}"` / `wx:elif="{{error}}"` / `wx:elif="{{!books.length}}"` / `wx:else` 的书籍网格（含封面图与占位封面）。同步用 v3 重新还原了另外 11 个此前被固化在加载态的页面：`pages-lexicon/pages/list`、`pages-renzi/pages/lianxi/{info,lianxi,spell,unitlist}`、`pages-renzi/pages/lianxi-4/lianxi`、`pages-renzi/pages/xiaoxue/{course,nianji}`、`pages_book/pages/{book/index,match-units/index,reader/index}`。全量 121 个 WXML 表达式校验异常 0。

9. **汉字消消乐首页加载态修复**（针对 `pages_book/pages/match-home/index` 一直显示「正在准备字卡…」）：同样由 v2 静态展开条件块导致，用 `recover_wxml_v3.js` 重还原后恢复 `wx:if="{{loading}}"` / `wx:elif="{{error}}"` / `wx:elif="{{!books.length}}"` / `wx:else` 的 12 个年级字卡网格（`wx:for="{{books}}"`，含 `grade`、`semester`、`count`、`numeral`、`color`）。另用 Node 模拟微信运行时验证：`pages-renzi/pages/xiaoxue/nianji` 的 `onLoad` 会请求 `https://pinyin.nbuu.net/api/book/legacy/grades/1-1` 并正确解密得到 30 课、`loading` 置为 false；`pages_book/pages/match-home/index` 请求 `/api/book/match/books` 得到 12 个年级、`loading` 置为 false。若开发者工具中仍停留在旧加载文案，请点击「重新编译」或清除编译缓存后再试。

10. **全量固化加载态清零**（针对 `pages_book/pages/match-game/index` 一直显示「正在打乱字卡…」）：继续用 `recover_wxml_v3.js` 重还原，并修补两处 v3 渲染器缺陷——`callCb` 改为按形参名映射 `T/E/B/F/J`（修复 7 参数模板转发回调 `B is not a function`），以及在沙箱提供子模板查找函数 `I`（修复 `I is not defined`）。本次共恢复 12 个页面：
    - `pages_book/pages/match-game/index`：`wx:if="{{loading}}"` / `wx:elif="{{error}}"` / `wx:elif="{{!total}}"` / `wx:else` 的完整游戏界面（字卡网格 `wx:for="{{tiles}}"`、进度条、成功页、已配对收集区、音乐与难度按钮）。
    - `pages-radicals/templates/radicals-catalog` 及引用它的 `pages-radicals/pages/{learn,practice}/index`：恢复 208 行完整目录（阶段卡片、周计划、单元字卡网格、练习菜单入口），替换原先写死的「正在打开学习课程…」。
    - `pages-lexicon/pages/{detail,fill,practice,word-practice}/index`、`pages-radicals/components/radical-writer/index`、`pages-radicals/pages/{detail,session}/index`、`pages-diandu/pages/jiexi/jiexi`。
    - 扫描确认仅剩 `pages-renzi/pages/renzi/index`（原始中转页，模板本身只有「正在进入汉字学习…」并由 `onLoad` 跳转）仍无条件分支。全量 121 个 WXML 条件指令 295 处，表达式/实体/括号成员访问/配对异常均为 0。

11. **汉字宝典组词点读文字错位修复**（针对 `pages-hanzibaodian/pages/hanzibaodian/article` 组词格文字与田字格错位）：原始样式按「单字格」设计（`.art-word-cell{width:84rpx}`，宽屏 `56px`），而组词数据每格含两个音节/两个汉字，导致文字溢出格子、与邻词错位。在 `article.wxss` 与 `content.wxss` 末尾追加覆盖规则：`.hzbdArticle .art-word-cell{width:auto;min-width:84rpx}`（宽屏 `min-width:56px`），拼音行与汉字行 `display:flex` 居中且 `white-space:nowrap`，使单元格按内容自适应、上下严格对齐。同时从 `pages-hanzibaodian/pages/hanzi2pinyin/shizi.wxss` 提取唯一的 `@font-face pinyinfont`（176KB woff2）补入这两个页面样式，并在 `app.wxss` 为 `.kaiti` 补楷体回退链 `kaitionlink,"Kaiti SC",STKaiti,KaiTi,serif`，避免字体缺失造成的字距偏移。

12. **JS 顶层重复声明修复（2026-12-24 补充）**：微信开发者工具按 ES module 严格模式编译 JS。反编译拆分/合并编译模块时，多个模块各自携带的 Babel `_instanceof` 辅助函数 `function a(b, a)` 被放进同一文件顶层，与同文件的 `_typeof` 辅助 `var a = function(a){...}` 或另一份同名函数冲突，报 `Identifier 'a' has already been declared`（如 `012CB3D520666E4F674ADBD2EC5BF977.js:296`）。新增 `yuwen-code-work/fix_dup_decls.js`：将每份文件的首份 helper 改名为 `__decomp_instanceof`、删除其余重复定义，并同步改写 `!a(c, Error)` 调用点；共处理 130 个文件、删除 33 份重复 helper、更新 125 处调用。以 acorn `sourceType:'module'` 全量校验 356 个 JS：严格模式语法错误 0、helper 残留 0。若后续重新解编译或重新执行 `repair_all.py`，需再运行一次 `node yuwen-code-work/fix_dup_decls.js`。

13. **补齐 `@babel/runtime/regenerator` 基础库模块（2026-12-24 补充）**：主包 JS 中包含 `regeneratorRuntime` 依赖，开发者工具编译时会注入 `require("@babel/runtime/regenerator")`，而反编译产物仅有 `@babel/runtime/helpers/typeof.js`，导致 `module '@//babel/runtime/regenerator.js' is not defined`。从微信开发者工具自带基础库 `define("@babel/runtime/regenerator.js", ...)` 提取标准实现（6470 字节），改写为 CommonJS 模块后写入 `@babel/runtime/regenerator.js` 与 `@/babel/runtime/regenerator.js`，覆盖两种可能的作用域解析路径。Node 验证其 `wrap/mark/async/isGeneratorFunction` 均正常；全量 358 个 JS 严格模式语法校验 0 错误。

14. **恢复全部页面/组件 JSON 的 usingComponents（2026-12-24 补充）**（针对 `pages-hanzi-tools/pages/bihua/bihua` 报 `hanzi-writer-view with id hz-writer not found`）：新版编译器把页面/组件配置保存在 `__wxCodeSpace__.addComponentStaticConfig('<path>',{...})`，反编译初期只生成了标题等字段，丢失了全部 `usingComponents`，导致 `<hanzi-writer-view>`、`<maparea>`、`<radical-writer>` 等自定义组件被当成普通标签，`selectComponent("#hz-writer")` 返回 null。新增 `yuwen-code-work/restore_json_configs.py`：从 12 个 wxapkg 的原始解包 JS 及目标目录 JS 中按括号平衡解析全部 120 条静态配置，去除 `glassEaselCompatible` 后写回对应 `.json`（含补建 `pages-radicals/components/radical-writer/index.json`）。共恢复 45 处 `usingComponents`：`bihua` 与 `look-img/hanziImg`、`radical-writer` 的 `hanzi-writer-view`，`pages-radicals/pages/{detail,session}` 的 `radical-writer`，40 个 `dupinyin` 拼音页的 `maparea`，首页的 `my-top-tip`。全量校验所有组件引用路径均存在，0 失效。重新解编译时需再运行 `python yuwen-code-work/restore_json_configs.py`。

15. **VM 解释器 instanceof 裸名调用回归修复（2026-12-24 补充）**（针对 `pages-hanzibaodian/vendor/pinyin-pro.js:8042` 报 `ReferenceError: a is not defined`）：`__TENCENT_CHAOS_VM` 解释器操作码 `a(n[k[++m]], n[k[++m]])` 原本引用顶层 Babel `_instanceof` helper `function a(b, a)`，第 12 条 `fix_dup_decls.js` 把它改名为 `__decomp_instanceof` 后，只替换了 `!a(c, Error)`，遗漏了 VM 操作码中的裸名调用，导致运行到 `instanceof` 字节码时抛错（`pinyin-pro.js` 的 DEBUG 行号即由此映射表生成，并非真实缺失的 vendor 文件）。新增 `yuwen-code-work/fix_vm_instanceof.js`：全量匹配 `a(<reg>, <reg>)` 形式的 VM 操作码并改写为 `__decomp_instanceof(<reg>, <reg>)`，共修复 30 个文件、58 处调用；同时在 `fix_dup_decls.js` 中补入同一替换规则，防止重新解编译后再次引入。校验：358 个 JS 裸名 helper 调用残留 0、严格模式语法错误 0。若后续重新解编译，依次执行 `fix_dup_decls.js` 与 `fix_vm_instanceof.js`（或直接运行已更新的 `fix_dup_decls.js`）。

16. **汉字宝典列表页芯片切换与单字垂直居中修复（2026-12-24 补充）**（针对 `pages-hanzibaodian/pages/hanzibaodian/list` 点击 `bd-chip` 无反应、`bd-char` 文字未垂直居中）：
    - 原始编译模板 `R.d(N,"index",m+1,!0)` 中第 4 参数 `!0` 表示数字类型；`recover_wxml_v2.js` 的 `R.d` 忽略该参数，符号对象 `m` 参与 `+1` 时被字符串化为 `{{index}}1`，`dataset.index` 成为 `"01"/"11"/...` 字符串，被 `leftMenuClick` 中的 `Number.isInteger` 判定为 false 直接 return。已将 `list.wxml` 改为 `data-index="{{index + 1}}"`，并在 `recover_wxml_v2.js` / `recover_wxml_v3.js` 的 `R.d` 中按第 4 参数还原数字表达式，防止重解编译复发。
    - `.bd-char` 垂直不居中的原因：`<navigator class="bd-card">` 是 `inline-flex` 容器，`align-items:center` 对齐的只是子元素 `<text>` 的**行盒**；汉字字形在行盒内的位置由字体的 ascent/descent 与 `line-height` 决定，并不等于行盒几何中心。而 `.kaiti` 引用的 `kaitionlink` 字体未随包内置（原始 `app.wxss` 即 `font-family:kaitionlink!important`，无 `@font-face`、也无 `wx.loadFontFace` 加载），开发者工具回退到系统楷体/宋体，其 ascent/descent 比例差异把行盒中心与字形视觉中心的偏差放大；此外 `<text>` 内容前后的换行缩进空白也会干扰行盒尺寸。
    - 最终修复：`.kaiti` 改为 `kaitionlink,"Kaiti SC",STKaiti,KaiTi,serif!important`；`list.wxml` 将 `<text class="bd-char">{{item.name}}</text>` 压成单行消除空白节点；`.bd-card` 增加 `position:relative`，`.bd-char` 改为 `position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); line-height:1; white-space:nowrap; text-align:center`，以字形盒子几何中心严格对齐卡片中心，不再依赖 flex 行盒基线或字体度量。宽屏 `@media (min-width:600px)` 下的 `font-size:44px` 自动适配。全项目扫描 `data-*` 同类表达式还原错误仅此 1 处，已消除。

17. **汉字宝典组词点读拼音/汉字垂直居中修复（2026-12-24 补充）**（针对 `pages-hanzibaodian/pages/hanzibaodian/article` 中 `.art-word-character` 与 `.art-word-pinyin` 文字未垂直居中）：与第 16 条同源——`.art-word-pinyin`（`height:56rpx; line-height:52rpx`）、`.art-word-character`（`height:84rpx; line-height:84rpx`）都是 `position:relative` 的田字格/四线三格容器，内部 `<text>` 带换行缩进空白，且带声调的 `pinyinfont` 与回退楷体的 ascent/descent 与容器 `line-height` 不一致，flex 居中只对齐 `<text>` 行盒而非字形盒子，导致视觉偏移。修复：`article.wxml` 将两个 `<text>` 压成单行消除空白节点；`article.wxss` 与 `content.wxss` 末尾追加 `.hzbdArticle .art-word-pinyin text, .hzbdArticle .art-word-character text { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); line-height:1; white-space:nowrap; text-align:center; z-index:1 }`，以文字盒子几何中心严格对齐格子中心（优先级高于原有的 `.art-word-cell text { position:relative }`），宽屏 `@media (min-width:600px)` 自动适配。校验：两个 WXSS 花括号平衡、WXML 单行文本已生效。

## 五、已知限制

1. **JS 为字节码 VM 形态**：`__TENCENT_CHAOS_VM` 包装，可运行但非原始可读源码。
2. **少数条件 class 仍可能静态展开**：`wx:if` 分支已由 v3 还原器按条件链恢复（见第四节第 8 条），其余未做 v3 重跑的页面中极少数条件 class 仍可能固定为某一分支；其中首页学科 tab 已手工恢复为 `{{item.current ? 'subject-current' : ''}}`。
3. **线上接口依赖**：首页/书本列表等数据来自线上 `https://pinyin.nbuu.net/api`，离线环境无法加载动态内容。

## 六、导入方式

微信开发者工具 → 导入项目 → 选择 `D:\cmm\Project\yuwen-code` → AppID 填 `wxc501ae2239fdde30` 或使用测试号。项目已关闭域名校验（`urlCheck: false`）。
