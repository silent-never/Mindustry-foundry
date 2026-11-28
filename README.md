# Mindustry 工具工作区

这是一个用于学习和规划 Mindustry 蓝图设计器与逻辑编译工具的工作区。

## 目录说明

- `apps/blueprint-designer/`：蓝图设计器的规划与后续实现。
- `apps/logic-workbench/`：逻辑编译器工作台的规划与后续实现。
- `third_party/mindcode/`：学习或集成上游 Mindcode 项目的位置（目前为空）。
- `learning/mindcode-notes/`：记录安装、语法、编译流程和学习心得。
- `examples/`：保存可公开分享的示例逻辑与蓝图。
- `assets/`：项目自有图片、图标等资源。
- `docs/`：整体设计、开发和新手操作说明。

## 先从下载 Mindcode 开始

推荐用 Git 克隆，这样以后可以方便更新。以下步骤在 Windows PowerShell 中操作：

1. 安装 Git for Windows：<https://git-scm.com/download/win>。安装时保持默认选项即可。
2. 打开 PowerShell，进入本工作区：

   ```powershell
   cd D:\Data\Git\Mindustry
   ```

3. 下载 Mindcode 到预留目录：

   ```powershell
   git clone https://github.com/cardillan/mindcode.git third_party/mindcode
   ```

4. 下载完成后，在文件管理器中打开 `third_party\mindcode`，查看项目的 `README.md`。它会说明 Mindcode 自身的构建和运行方式。

> 克隆会把仓库文件下载到指定文件夹。Mindcode 是上游项目；我们先把它放在 `third_party/mindcode`，便于学习和单独更新。后续是否改成自己的分支或复制代码，再根据实际开发需求决定。

如果 PowerShell 提示找不到 `git`，通常是 Git 尚未安装；安装后重新打开 PowerShell 再试。

## VS Code 插件新手指南

请从 [VS Code 新手指南](docs/getting-started-vscode.md) 开始，练习文件位于 xamples/mindcode/hello.mnd。

