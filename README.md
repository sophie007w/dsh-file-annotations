# <img src="assets/icon.png" width="40" alt=""> DeepNote · 文件批注

适用于 DeepSeek Harness 的社区插件。

**在右侧选原文、写批注，在左侧一次发给 AI。** 每条引用都带上文件名、位置、原文或选区信息和你的问题。插件不改动原文件。

[复制给 Agent 安装](#复制给-agent-安装) · [手动安装](#手动安装) · [使用说明](使用说明.md)

## 实际使用效果

审一份推广方案时，可以分别圈出「15%」「30 万元」和「7 天内」。右侧的黄色编号对应左侧的三条蓝色引用。写一次总要求，点 Harness 的发送按钮就能一起提问。

![右侧推广方案中的三处高亮，对应左侧输入框里关于转化率、税费和复盘时间的三个问题](assets/batch.png)

| 选中「30 万元」，写下问题 | 发送前，点击蓝色引用修改问题 |
| --- | --- |
| ![写批注面板显示所选金额、文件名、章节和具体位置，点击引用到对话即可加入输入框](assets/note.png) | ![点开第 2 条批注，补充按渠道列出税费的要求，也可以定位原文](assets/review.png) |

<details>
<summary><strong>发送后，怎样从历史消息回到原文？点击查看桌面端实测</strong></summary>

点自己已发消息里的引用卡片，右侧会重新打开文件，短暂高亮引用的「30 万元」。原文件无法访问或版本有变化时，插件会提示你重新核对。

![点击左侧历史消息中的预算引用，右侧文件高亮对应的 30 万元](assets/history.png)

</details>

以上为 Harness 实机截图，使用示例文档和本地模拟历史消息。

**DeepNote 0.1.0**　适配 DeepSeek Harness **0.4.0-rc.1**。macOS 已实测。Windows 盘符和中文路径已通过模拟测试，尚待真机复核。其他 Harness 版本可能无法加载。

## 安装与升级

在「插件 → 添加插件」输入 `https://github.com/sophie007w/dsh-file-annotations`，或从 [GitHub 正式版](https://github.com/sophie007w/dsh-file-annotations/releases/tag/v0.1.0) 下载源码压缩包，解压后在「添加插件」中选择含 package.json 的文件夹。如需内置升级，请先确认 [npm 上的 dsh-deepnote](https://www.npmjs.com/package/dsh-deepnote) 已上架且指向本仓库，再通过 npm 安装。当 Harness 检测到更高且兼容的正式版本时，「已安装」列表会显示蓝点。点开 **DeepNote · 文件批注**，核对目标版本，点击「升级到…」并确认，按提示重启。已经是最新版时不会显示升级按钮。

**从旧版迁移一次**　如果安装的是 sophie007w 发布的 `dsh-file-annotations` 测试版，请先保存未发送的内容，先确认能取得新版，再核对来源，在插件管理中移除旧插件，按上面的方法添加 DeepNote。原文件和已发消息不需要迁移。旧引用能否定位取决于原会话、原件版本和位置记录。不要同时启用新旧插件。npm 上的 `dsh-file-annotations` 属于另一位作者。

**Windows 用户**　alpha.4 及更早版本在打开工作目录文件或从对话卡片直接打开 Word 时，可能误报无权访问或文件有变化。请按上面的步骤更新，无需管理员权限。

### 复制给 Agent 安装

点击下方代码框右上角的复制按钮，把整段话发给能操作你电脑的 Agent。

```text
请帮我在当前使用的 DeepSeek Harness 中安装或升级「DeepNote · 文件批注」。
官方项目地址为 https://github.com/sophie007w/dsh-file-annotations
npm 包名是 dsh-deepnote。不要安装 npm 上的 dsh-file-annotations。

1. 核对当前配置、Harness 版本和 npm 包的仓库归属。0.1.0 适配 Harness 0.4.0-rc.1。
   若 npm 尚未上架，请改用上述 GitHub 仓库的 v0.1.0 源码安装，说明此方式后续须手动升级。
   如果来源或兼容性无法确认，请停下告诉我原因，不要自动升级 Harness。
2. 已通过 npm 安装 dsh-deepnote 时，检查兼容的正式版并使用原生升级功能。
   如果已有本项目旧版或通过 GitHub、本地安装，请先提醒我保存未发送内容，
   确认新版可用，经我确认后再移除旧版并安装新版。其他作者的插件不要动。
3. npm 已上架时，首次安装请在「插件 → 添加插件」使用 npm 包 dsh-deepnote。
   如需重启请提醒我保存工作。无法操作当前客户端时给出具体步骤。
4. 告诉我安装的版本，确认已启用且对话输入框工具栏有「文件批注」。
   请不要修改我的文档或替我发送消息。
```

### 手动安装

1. 确认 npm 已上架后，打开「插件 → 添加插件」，输入 `dsh-deepnote@0.1.0`，核对来源后安装。版本刚发布时，镜像可能稍晚同步。
2. 按 Harness 提示重启。在插件页确认名称和版本，在对话输入框工具栏找到「文件批注」。
3. 若通过 GitHub 仓库、解压文件夹或压缩包安装，不能依靠上述 npm 蓝点升级。要切换安装来源，请先保存工作，核对并移除本项目旧版。

命令行用户可使用单独的测试配置。

```sh
dsh plugin --profile demo add dsh-deepnote@0.1.0
```

## 使用

- 从已提交的文件卡片或「文件批注」打开工作目录文件、上传附件、AI 交付文件。
- 选中文字后点「仅引用」，或写好批注按 ⌘ / Ctrl + 回车。引用立即出现在输入框里。点击引用可编辑或定位，点 × 移出。插件不自动发送。
- 支持 Markdown、PDF、Word、Excel 和 PowerPoint 的现代文件格式。Excel 通过坐标网格复核，Word 支持按原文段落选择。HTML 为静态结构与区域的实验性支持。
- 框选默认仅带位置和说明。需要配图时勾选截图，发送前核对输入框中的上传状态。
- 历史定位要求原会话、可访问的同一版本文件和新版引用格式。停用插件后仍可按文本阅读。

详见[使用说明](使用说明.md)。

## 数据边界

插件仅为读取、定位和摘录而访问当前会话的文件记录及授权文件，不改写原件，不建立长期批注库。原生输入框和消息记录由 Harness 管理。引用的相对路径或文件名、位置、选中文本、意见及版本校验值会成为消息内容。勾选的图片进入宿主上传流程。安装本地插件会授予代码在客户端内运行的能力，请先查看代码并只使用可信版本。

## 构建和验证

仓库已含前端入口 `client.js`，不需要安装时构建。无新增运行依赖。开发环境使用 Node.js 24。修改源码后执行

```sh
node scripts/build.mjs
node --check client.js
node --test tests/*.test.mjs
npm pack --offline --ignore-scripts
```

自动检查覆盖引用位置、消息解析、会话隔离和写入失败等。界面自动化仅在单独的 Harness 测试配置和合成样本中执行，另需浏览器、Playwright 和测试文件。网页端已核对三类来源与五种文档的 15 个基础组合。历史消息测试使用合成的本机用户消息，未向在线模型发请求。未验证所有系统、模型收图、网络中断或账号切换。

[Harness 官方安装指引](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) · [社区插件](https://github.com/topics/dsh-plugin)
