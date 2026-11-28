# 从零使用 Mindustry Mindcode Tools（新手版）

这个工作区包含两类东西：

- `third_party/mindcode/`：下载的 Mindcode 上游项目和刚刚构建好的编译器。
- `apps/vscode-mindustry/`：我们正在制作的 VS Code 插件原型。
- `examples/mindcode/hello.mnd`：用于第一次练习的 Mindcode 示例。

## 第一次运行插件

### 1. 安装 Node.js（若电脑已有可跳过）

打开 Node.js 官方网站 https://nodejs.org/ 下载 Windows LTS 安装包，使用默认选项安装。安装后关闭并重新打开 PowerShell，输入：

```powershell
node --version
npm --version
```

两条命令都显示版本号，就可以继续。Java 和 Maven 已经准备好，无需重新安装。

### 2. 安装插件开发依赖

在 PowerShell 逐条执行：

```powershell
cd D:\Data\Git\Mindustry\apps\vscode-mindustry
npm install
npm run compile
```

第一次 `npm install` 会联网下载 TypeScript 和 VS Code 插件开发所需依赖。出现错误时把末尾报错发来即可。

### 3. 启动插件测试窗口

在同一个目录运行：

```powershell
code .
```

VS Code 打开插件文件夹后，按 **F5**。会打开一个新的 VS Code 窗口（扩展开发宿主），这就是插件的试用窗口。

### 4. 打开练习代码

在新窗口中选择 **File（文件）→ Open File（打开文件）**，打开：

```text
D:\Data\Git\Mindustry\examples\mindcode\hello.mnd
```

编辑器右下角应显示 Mindcode 语言模式。输入 `sensor`、`ucontrol` 或 `print` 后可查看补全建议。

### 5. 编译成 mlog

在 `hello.mnd` 编辑器中按 **Ctrl+Shift+B**，或者按 **Ctrl+Shift+P** 打开命令面板，搜索并选择：

```text
Mindustry: Compile Mindcode to mlog
```

插件会打开名为 `Mindustry Mindcode` 的终端运行编译器，并在源文件旁生成 `hello.mlog`。如果出现“找不到 Mindcode JAR”，请确认已经成功构建上游 Mindcode；默认 JAR 位置是：

```text
D:\Data\Git\Mindustry\third_party\mindcode\toolapp\target\mindcode.jar
```

如需修改目标游戏版本：打开 VS Code 设置，搜索 `Mindustry Mindcode`，修改 **Target**。当前默认是 `8.2`。

## 认识几个文件

- `.mnd`：你编写的 Mindcode 源文件。
- `.mlog`：Mindcode 编译输出；复制其内容到游戏逻辑处理器即可。
- `src/extension.ts`：插件功能代码。
- `syntaxes/mindcode.tmLanguage.json`：语法高亮规则。
- `package.json`：插件命令、设置和文件类型声明。

## 当前原型的范围

这还是早期原型：常用函数补全是手工整理的小列表，暂时没有完整覆盖所有游戏版本、模组函数或自动显示中文帮助。等最小流程跑通后，可以继续增加完整指令目录、搜索面板、错误定位和一键复制。
