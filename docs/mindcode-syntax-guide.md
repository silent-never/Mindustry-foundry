# Mindustry 逻辑语法地图

本项目目前使用 Mindcode 作为高级语言，再编译成 Mindustry Logic（mlog）。目标版本暂定为 Mindustry 8.2。

## 1. 三层概念

- **Mindcode**：变量、函数、条件和循环等高级写法。
- **逻辑函数**：Mindcode 对 mlog 指令的函数化调用，例如 `sensor(...)`、`control(...)`、`print(...)`。
- **mlog**：游戏处理器最终执行的逐行指令，例如 `sensor x cell1 @x`。

## 2. 基本写法

```mindcode
linked message1;
var count = 0;
count += 1;
print("count = ", count);
printflush(message1);
```

常见元素：

- 注释：`// 注释`、`/* 多行注释 */`
- 变量：`var count = 0;`
- 常量：`const limit = 10;`
- 游戏内置值：`@time`、`@unit`、`@health`、`@mono`、`@copper`
- 连接方块：`linked message1;`、`linked cell1, sorter1;`
- 数组：`var values[] = (1, 2, 3);`、`cell1[index]`
- 字符串：`"Hello"`，也支持使用 `$"value = $x"` 插入变量

## 3. 运算符

算术：`+`、`-`、`*`、`/`、`%`、`**`

比较：`<`、`<=`、`>`、`>=`、`==`、`!=`、`===`、`!==`

逻辑和位运算：`and`、`or`、`not`、`!`、`&`、`^`、`|`、`~`、`<<`、`>>`

自增和自减：`x++`、`++x`、`x--`、`--x`

范围：`0 .. 10`（包含结尾）和 `0 ... 10`（不包含结尾）

## 4. 条件和循环

```mindcode
if @health < 50 then
    print("low health");
else
    print("ok");
end;

while @unit == null do
    ubind(@poly);
end;

for var i in 0 ... 10 do
    print(i);
end;

loop
    print("runs forever");
end;
```

还支持 `do ... while`、C 风格 `for`、列表循环、`break`、`continue` 和 `return`。

## 5. 函数

```mindcode
def show(value)
    print(value);
    printflush(message1);
end;

show("Hello");
```

函数可以有参数和返回值，也可以使用 `require` 引入系统库或其他 Mindcode 文件。

## 6. Mindustry 内置逻辑函数类别

- **读取和计算**：`sensor`、`getlink`、`lookup`、`op`、`select`
- **建筑控制**：`control`、`setblock`、`setrule`、`getblock`
- **单位控制**：`ubind`、`ucontrol`、`ulocate`、`radar`
- **处理器和流程**：`jump`、`set`、`wait`、`end`、`stop`
- **输出**：`print`、`printflush`、`message`
- **绘图**：`draw`、`drawflush`、`getlink`
- **世界和规则**：`worldtile`、`spawn`、`weather`、`effect` 等（取决于目标版本）

Mindcode 文档中的“Logic functions”覆盖 mlog 指令；8.2 版本的详细函数表在 `third_party/mindcode/doc/syntax/FUNCTIONS-82.markdown`。

## 7. 系统库

通过 `require` 使用更高级的辅助函数：

```mindcode
require printing;
require math;
require units;
require blocks;
require arrays;
require graphics;
```

常见库包括 `arrays`、`bigarray`、`blocks`、`graphics`、`math`、`printing`、`units` 和 `compatibility`。

## 8. 与 mlog 的关系

Mindcode：

```mindcode
if x > 10 then
    print("large");
end;
```

mlog：

```mlog
jump label1 greaterThan x 10
jump label2 always 0 0
label1:
print "large"
label2:
```

跳转地址和标签由编译器处理，这正是使用 Mindcode 的主要价值。

## 参考文件

- `third_party/mindcode/doc/syntax/SYNTAX-0-BASICS.markdown`
- `third_party/mindcode/doc/syntax/SYNTAX-1-VARIABLES.markdown`
- `third_party/mindcode/doc/syntax/SYNTAX-2-EXPRESSIONS.markdown`
- `third_party/mindcode/doc/syntax/SYNTAX-3-STATEMENTS.markdown`
- `third_party/mindcode/doc/syntax/SYNTAX-4-FUNCTIONS.markdown`
- `third_party/mindcode/doc/syntax/FUNCTIONS-82.markdown`
