# Mindcode 高级函数库

插件将两类内容分开管理：

1. `data/mindustry-v8.json`：从 Mindustry 源码提取的底层 mlog 指令，作为游戏版本事实来源。
2. `data/mindcode-helpers.json`：Mindcode 的高级封装、库函数和项目自定义函数。

以后新增高级函数时，只修改第二个文件，不修改 `src/extension.ts`。

## 字段格式

```json
{
  "name": "claimUnit",
  "signature": "claimUnit(unitType, flagValue)",
  "detail": "寻找指定类型且没有被其他处理器占用的单位，并设置唯一标记。",
  "category": "project-library"
}
```

- `name`：补全和悬停时显示的函数名；必须与 Mindcode 中实际调用的名称一致。
- `signature`：悬停第一行显示的函数签名。
- `detail`：中文作用说明，也可以写注意事项和底层对应指令。
- `category`：分类标签，便于以后做分类筛选；目前不会影响编译。

## 自定义“防抢单位”函数示例

假设你在自己的 Mindcode 库中实现了：

```mindcode
def claimUnit(unitType, flagValue)
    // 绑定单位、检查 @controlled，并写入 flagValue
end;
```

只需要把下面内容追加到 `mindcode-helpers.json` 数组中：

```json
{
  "name": "claimUnit",
  "signature": "claimUnit(unitType, flagValue)",
  "detail": "寻找未被占用的单位，并通过 flag 标记它，减少多个处理器抢同一单位的问题。底层通常组合 ubind、sensor @controlled 和 ucontrol flag。",
  "category": "project-library"
}
```

保存后，在 VS Code 的扩展开发主机中执行 `Developer: Reload Window`，就会出现补全和悬停说明。

## 推荐的库分层

```text
mindustry-v8.json       底层指令：sensor、ucontrol、jump、op……
mindcode-helpers.json   通用高级函数：approach、moveTo、findFreeUnit……
项目自定义项             你的防抢单位、物流、炮塔控制等函数
```

高级函数的说明不代表插件会自动拥有函数实现。它只负责编辑器提示；真正的实现仍然要放在 Mindcode 库文件或当前 `.mnd` 文件中。
