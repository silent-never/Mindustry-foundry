# Mindustry VS Code 工具路线图

## 当前基线

- Mindustry 源码已下载到 `third_party/Mindustry/`。
- Mindcode 已构建到 `third_party/mindcode/toolapp/target/mindcode.jar`。
- Mindcode 的 `mimex-data` 子模块已初始化，否则内置逻辑数据会缺失。
- VS Code 插件位于 `apps/vscode-mindustry/`。
- 插件已经支持 `.mnd` 文件识别、基础高亮、补全和编译命令。
- v8 源码提取器已经生成 `apps/vscode-mindustry/data/mindustry-v8.json`。
- 当前源码基线是 Mindustry `v160.7`。

## 阶段一：稳定源码数据（当前阶段）

目标：让插件的词典完全来自 Mindustry 源码。

- [x] 提取逻辑语句名称和执行器类。
- [x] 提取 `LAccess` 内置变量、传感器和控制属性。
- [x] 记录源码版本和来源文件。
- [ ] 从 `LStatements.java` 提取每条指令的参数顺序和数量。
- [ ] 提取 `LAccess` 的参数、对象属性和权限信息。
- [ ] 将 v8 数据拆成 `statements`、`access`、`content`、`enums` 四个可查询类别。

## 阶段二：VS Code 补全和帮助

目标：输入指令时能看到准确的参数和说明。

- [x] 使用源码生成的词典提供补全。
- [ ] 补全中显示参数模板，例如 `sensor(result, object, property)`。
- [ ] 对 `@health`、`@unit` 等内置值显示来源和用途。
- [ ] 增加悬停说明（鼠标放到指令上显示帮助）。
- [ ] 增加“搜索 Mindustry 指令”命令。
- [ ] 按 v7/v8 和处理器类型筛选可用指令。

## 阶段三：编译与诊断

目标：可靠地把 `.mnd` 编译成 `.mlog`。

- [x] 调用 Mindcode JAR 编译。
- [x] 生成旁边的 `.mlog` 文件。
- [ ] 把编译器错误解析成 VS Code 红色波浪线。
- [ ] 将 Java、JAR 和目标版本改为插件设置项。
- [ ] 提供“复制 mlog 到剪贴板”命令。
- [ ] 提供 v8.2、v8.1、v7.0 等目标选择。

## 阶段四：自己的高级语言层

目标：在 Mindcode 之上形成适合初学者的 C/C++ 风格写法。

- [ ] 确定文件扩展名和语言名称。
- [ ] 设计变量、函数、循环和条件的中文教程。
- [ ] 设计与 Mindcode 的兼容边界。
- [ ] 先编译成 Mindcode，再交给 Mindcode 生成 mlog。
- [ ] 暂不重复实现完整 mlog 编译器。

## 阶段五：蓝图工具

目标：在逻辑工具稳定后处理蓝图。

- [ ] 使用 Mindustry 源码确认 v8 蓝图编码。
- [ ] 解析 `.msch` 的建筑、配置和处理器链接。
- [ ] 支持蓝图字符串导入和导出。
- [ ] 支持将 Mindcode 嵌入处理器并生成蓝图。

## 现在的下一步

1. 关闭扩展开发窗口后，用提升权限在 `apps/vscode-mindustry` 执行 `npm.cmd run compile`。
2. 按 F5 重新打开扩展开发宿主。
3. 在 `.mnd` 文件中测试 `sensor`、`ucontrol`、`@health` 和 `@unit` 补全。
4. 继续完成阶段一的参数提取；完成后再做悬停帮助。
