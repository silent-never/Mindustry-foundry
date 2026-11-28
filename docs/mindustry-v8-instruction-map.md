# Mindustry v8 指令与高级写法对照

本表以 `third_party/Mindustry/core/src/mindustry/logic/LStatements.java` 和 `LExecutor.java` 为准，源码基线为 `v160.7`。mlog 是处理器直接执行的指令；Mindcode 是更容易阅读的高级写法，编译器会把它转换为 mlog，并自动处理跳转地址。

## 输入、输出和方块

| mlog 指令 | 作用 | Mindcode 对应 |
|---|---|---|
| `read` | 从内存方块读取指定地址的值 | `result = cell1[address]` |
| `write` | 向内存方块指定地址写入值 | `cell1[address] = value` |
| `print` | 把值追加到处理器文本缓冲区 | `print(value)` |
| `printchar` | 按字符值追加字符 | `printchar(value)` |
| `format` | 格式化字符串或数值 | `format(value)` |
| `printflush` | 把文本缓冲区显示到消息方块 | `printflush(message1)` |
| `draw` | 向逻辑显示器绘图缓冲区添加图形 | `draw(command, ...)` |
| `drawflush` | 把绘图缓冲区发送到显示器 | `drawflush(display1)` |
| `getlink` | 按连接编号取得处理器连接的方块 | `block = getlink(index)` |

## 建筑控制与读取

| mlog 指令 | 作用 | Mindcode 对应 |
|---|---|---|
| `sensor` | 读取建筑、单位或其他对象的属性 | `result = sensor(object, property)` 或 `sensor result object property` |
| `control` | 控制建筑的启用、开火、配置、旋转等属性 | `control(type, building, p1, p2, p3, p4)` |
| `radar` | 让雷达方块按条件搜索目标 | `radar(...)` |

## 变量、运算和流程

| mlog 指令 | 作用 | Mindcode 对应 |
|---|---|---|
| `set` | 把一个值赋给变量 | `x = value`、`var x = value` |
| `op` | 执行加减乘除、比较、三角函数等运算 | `x = a + b`、`x = a * b` |
| `select` | 根据条件在两个值中选择一个 | `x = condition ? a : b` 或 `if` 表达式 |
| `lookup` | 按编号或名称查找物品、方块、单位等内容 | `lookup(type, id)` |
| `packcolor` | 把 RGBA 分量打包成颜色值 | `packcolor(r, g, b, a)` |
| `unpackcolor` | 把颜色值拆成 RGBA 分量 | `unpackcolor(r, g, b, a, color)` |
| `jump` | 按条件跳转到另一条指令 | `if`、`while`、`for`、`break` |
| `wait` | 暂停指定秒数 | `wait(seconds)` |
| `setrate` | 设置处理器的执行速率 | `setrate(rate)` |
| `stop` | 停止当前处理器执行 | `stop()` |
| `end` | 结束当前代码段或程序 | `end()` |
| `noop` | 不执行任何操作，占用一条指令 | 通常不直接使用 |

高级语言示例：

```mindcode
var x = 0;
while x < 10 do
    x += 1;
end;
```

编译器会自动生成比较、`jump` 和回跳地址，因此不需要手写行号。

## 单位控制

| mlog 指令 | 作用 | Mindcode 对应 |
|---|---|---|
| `ubind` | 绑定一个指定类型的单位 | `ubind(@poly)` |
| `ucontrol` | 控制当前绑定单位移动、攻击、采矿、运输等 | `ucontrol(command, ...)` |
| `uradar` | 通过当前绑定单位搜索目标 | `uradar(...)` |
| `ulocate` | 查找核心、矿脉、建筑或敌方位置 | `ulocate(...)` |

常见的高级单位库函数还包括 `moveTo`、`approach`、`mine`、`withdraw`、`deposit` 等；它们最终会生成 `ucontrol`、`sensor` 和条件跳转。

## 世界查询和修改

| mlog 指令 | 作用 | Mindcode 对应 |
|---|---|---|
| `query` | 查询指定区域内的建筑或对象 | `query(...)` |
| `getblock` | 读取指定坐标的方块、队伍或旋转 | `getblock(...)` |
| `setblock` | 修改指定坐标的方块、队伍或旋转 | `setblock(...)` |
| `spawn` | 在世界中生成单位 | `spawn(...)` |
| `bullet` | 生成或操作子弹相关对象 | `bullet(...)` |
| `status` | 给单位添加或移除状态效果 | `status(...)` |
| `weathersense` | 读取天气状态 | `weathersense(...)` |
| `weatherset` | 设置天气状态 | `weatherset(...)` |
| `spawnwave` | 生成一波敌人 | `spawnwave(...)` |
| `setrule` | 修改地图规则 | `setrule(...)` |
| `message` | 控制地图消息或消息显示相关行为 | `message(...)` |
| `cutscene` | 控制过场镜头 | `cutscene(...)` |
| `effect` | 在世界坐标生成视觉效果 | `effect(...)` |
| `explosion` | 在世界坐标制造爆炸 | `explosion(...)` |

这些命令通常需要世界处理器权限，普通逻辑处理器可能无法使用或会被游戏规则限制。

## 网络、客户端和标记

| mlog 指令 | 作用 | Mindcode 对应 |
|---|---|---|
| `fetch` | 获取指定队伍的单位、建筑或资源信息 | `fetch(...)` |
| `sync` | 同步变量或客户端状态 | `sync(...)` |
| `clientdata` | 处理客户端数据通道 | `clientdata(...)` |
| `getflag` | 读取全局标志 | `getflag(...)` |
| `setflag` | 写入全局标志 | `setflag(...)` |
| `setprop` | 修改对象属性 | `setprop(...)` |
| `playsound` | 播放音效 | `playsound(...)` |
| `playmusic` | 播放音乐 | `playmusic(...)` |
| `setmarker` | 修改地图标记 | `setmarker(...)` |
| `makemarker` | 创建地图标记 | `makemarker(...)` |
| `localeprint` | 输出本地化文本 | `localeprint(...)` |

## 高级语法和 mlog 的总体对应关系

| 高级写法 | 主要生成的 mlog |
|---|---|
| `var x = 1` | `set x 1` |
| `x = a + b` | `op add x a b` |
| `if condition then ... end` | `jump` 条件分支 |
| `while condition do ... end` | 条件 `jump` 加回跳 |
| `for i in 0 ... n do ... end` | 计数变量、比较和 `jump` |
| `def name(...) ... end` | 标签、参数变量和返回跳转 |
| `break` | 跳转到循环结束位置 |
| `continue` | 跳转到循环条件位置 |
| `sensor(...)` | `sensor` |
| `ucontrol(...)` | `ucontrol` |
| `printflush(...)` | `printflush` |

## 版本注意事项

这份表按 Mindustry v8 源码生成。v7、v8 不同构建版本以及模组可能增加、删除或改变指令。插件应使用源码版本号校准词典，而不是把不同版本的指令混在一起。

源码数据文件：`apps/vscode-mindustry/data/mindustry-v8.json`。
