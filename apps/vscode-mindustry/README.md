# Mindustry Mindcode Tools（原型）

一个面向 Mindustry Logic 初学者的 VS Code 插件原型：提供 Mindcode 文件识别、基础语法高亮、内置逻辑函数补全，以及调用 Mindcode 编译器生成 `.mlog` 的命令。

## 当前状态

这是第一版骨架，函数提示列表是人工整理的常用项，尚未覆盖所有目标版本/模组函数，也还没有中文搜索面板和错误行解析。

## 使用前提

- 安装 VS Code。
- 安装 Node.js 和 npm。
- 已构建 Mindcode，默认会寻找工作区中的 `third_party/mindcode/toolapp/target/mindcode.jar`。
- 如 JAR 在别处，可在 VS Code 设置 `mindustryMindcode.jarPath` 指定完整路径。

## 开发运行

在本目录打开终端，执行 `npm install` 后执行 `npm run compile`。用 VS Code 打开此插件目录，按 F5 启动扩展开发宿主。在新窗口打开 `.mnd` 文件，通过 `Ctrl+Shift+B` 或命令面板运行 **Mindustry: Compile Mindcode to mlog**。

默认目标为 Mindustry 8.2，可在设置中修改 `mindustryMindcode.target`。
