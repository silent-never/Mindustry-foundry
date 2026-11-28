# Mindcode 上手记录

已确认仓库位于 `third_party/mindcode/`，克隆成功。上游仓库提供中文 README：`third_party/mindcode/README_zh.markdown`。

## 我们发现了什么

Mindcode 同时包含高级逻辑语言 Mindcode 和蓝图定义语言 Schemacode。Schemacode 可以从文本定义生成 `.msch` 蓝图，也可以把 Mindcode 或 mlog 代码和处理器、链接方块一起放进蓝图。因此，后续蓝图工具的设计可以先研究它的 Schemacode 和 Schematics Builder，避免重复造已有能力。

## 最简单的体验顺序

1. 先打开上游中文说明：`third_party/mindcode/README_zh.markdown`。
2. 不安装开发环境也可以先试在线版：<https://mindcode.herokuapp.com/>。用示例代码编译，观察 Mindcode 如何变成 mlog。
3. 想离线编译时，按上游文档安装 Eclipse Temurin Java 25，并从 GitHub Releases 下载 `mindcode.jar`。注意：仅克隆源码并不等于已经安装/构建了命令行工具。
4. 命令行文档：`third_party/mindcode/doc/syntax/TOOLS-CMDLINE.markdown`。
5. IDE 集成文档：`third_party/mindcode/doc/syntax/TOOLS-IDE-INTEGRATION.markdown`。
6. 学完逻辑后再看 Schemacode：`third_party/mindcode/doc/syntax/SCHEMACODE.markdown`。

## Git 术语小抄

- `clone`：首次把 GitHub 仓库和历史记录下载到本机。
- `pull`：之后获取上游的新改动。
- `third_party/mindcode`：目前作为上游原项目保留。先不要直接在这里做自己的产品改动；将来可以通过 fork 或独立项目来维护扩展。

## 学习记录

（补充你试过的步骤、输入、输出截图或遇到的问题。）
