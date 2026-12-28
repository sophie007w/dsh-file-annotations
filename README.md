# 文件批注 · DeepSeek Harness

在右侧打开文件，选中原文、表格或页面区域，把问题直接放进对话框。连续添加多条引用，写一次总要求，再用 Harness 的发送按钮提交。回看历史消息时，点击引用卡片可重新打开原文。

**社区测试版 0.1.0-alpha.4**　适配 DeepSeek Harness **0.4.0-rc.1**，实测平台为 macOS。非官方插件。其他版本可能无法加载。

## 安装

1. 使用匹配版本的 Harness。打开「插件 → 添加插件」，输入本仓库的 GitHub 地址。首次试用建议用独立配置和非敏感样本。
2. 确认插件来源与版本，按 Harness 提示完成安装和重启。也可下载代码压缩包并解压，添加包含 package.json 的本地目录。
3. 在对话输入框工具栏找到「文件批注」。停用或移除请使用 Harness 插件管理。

命令行可使用指定的测试配置。下面的命令安装到独立的 `demo` 配置。已知可信提交时，建议在仓库名后加 `#` 和完整提交号。

```sh
dsh plugin --profile demo add github:sophie007w/dsh-file-annotations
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
