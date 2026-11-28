"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const fallbackBuiltins = [
    ['sensor', 'sensor(result, object, property)', '读取建筑、单位或处理器属性。'],
    ['control', 'control(type, building, value, p2, p3, p4)', '控制建筑或处理器。'],
    ['ucontrol', 'ucontrol(command, ...args)', '向当前绑定单位发出控制命令。'],
    ['ubind', 'ubind(unitType)', '绑定一个指定类型的单位。'],
    ['ulocate', 'ulocate(kind, enemy, ore, outX, outY, found, building)', '查找建筑、矿物或单位位置。'],
    ['lookup', 'lookup(contentType, result, id)', '按编号查找游戏内容。'],
    ['radar', 'radar(target1, target2, target3, order, sort, building)', '按条件搜索附近目标。'],
    ['print', 'print(value)', '向处理器显示区输出文本。'],
    ['printflush', 'printflush(messageBlock)', '刷新显示器内容。'],
    ['draw', 'draw(command, ...args)', '向画板写入绘图指令。'],
    ['flush', 'flush(display)', '把绘图缓冲发送到显示器。'],
    ['wait', 'wait(seconds)', '暂停指定秒数。'],
    ['stop', 'stop()', '结束当前逻辑执行。'],
    ['packcolor', 'packcolor(r, g, b, a)', '将颜色分量打包为颜色值。'],
    ['setrule', 'setrule(rule, value)', '设置规则（需目标版本支持）。'],
    ['fetch', 'fetch(result, content, team, index)', '获取指定队伍的单位、建筑或资源信息。']
];
const chineseDescriptions = {
    sensor: '读取建筑、单位或其他对象的属性。',
    control: '控制建筑的启用、开火、配置、旋转等属性。',
    ucontrol: '控制当前绑定单位移动、攻击、采矿、运输等。',
    ubind: '绑定一个指定类型的单位。',
    ulocate: '查找核心、矿脉、建筑或敌方位置。',
    radar: '让雷达方块按条件搜索目标。',
    print: '把值追加到处理器的文本缓冲区。',
    printflush: '把文本缓冲区显示到消息方块。',
    draw: '向逻辑显示器的绘图缓冲区添加图形。',
    drawflush: '把绘图缓冲区发送到显示器。',
    getlink: '按连接编号取得处理器连接的方块。',
    wait: '暂停处理器指定的秒数。',
    setrule: '修改地图规则，需要目标版本和权限支持。',
    bullet: '设置子弹属性，通常配合射击或炮塔控制使用。',
    clientdata: '向客户端发送或读取客户端相关数据。',
    cutscene: '控制单位或镜头的过场动画效果。',
    effect: '在指定位置生成视觉特效。',
    end: '结束当前处理器程序的执行。',
    explosion: '在指定位置创建一次爆炸。',
    fetch: '按队伍和索引获取单位、建筑或资源对象。',
    format: '使用格式字符串生成文本。',
    getblock: '读取指定坐标处的方块或方块属性。',
    getflag: '读取处理器的全局标志值。',
    jump: '按条件跳转到指定逻辑行；高级 Mindcode 通常用 if/while 替代。',
    localeprint: '按本地化键输出文本。',
    lookup: '按类型和编号查找游戏内容对象。',
    makemarker: '创建一个世界标记或图形标记。',
    message: '向消息方块写入或修改消息内容。',
    noop: '不执行实际操作，常用于占位或状态机。',
    op: '执行数学、比较、逻辑或字符串运算。',
    packcolor: '把 RGBA 分量打包成一个颜色值。',
    playmusic: '播放指定音乐。',
    playsound: '在指定位置播放声音。',
    query: '查询地图、单位或建筑相关信息。',
    read: '从内存方块读取指定地址的值。',
    select: '根据条件从两个值中选择一个。',
    set: '给变量赋值。',
    setblock: '修改指定坐标处的方块、队伍或旋转方向。',
    setflag: '设置处理器的全局标志值。',
    setmarker: '修改已有世界标记的属性。',
    setprop: '设置对象或建筑的属性。',
    setrate: '设置处理器或逻辑执行速率。',
    spawn: '在指定位置生成一个单位。',
    spawnwave: '生成一波敌人。',
    status: '给单位添加或移除状态效果。',
    sync: '同步处理器之间的变量或执行状态。',
    unpackcolor: '把颜色值拆分为 RGBA 分量。',
    uradar: '让当前绑定单位搜索附近目标。',
    weathersense: '读取天气是否启用或剩余时间。',
    weatherset: '启用或禁用指定天气。',
    write: '向内存方块指定地址写入值。',
};
// 这些名称不是独立的 mlog 顶层指令，而是 Mindcode 对 ucontrol/radar
// 等指令提供的高级封装，或是对应指令的子命令。因此它们不会出现在
// LStatements.java 的顶层语句列表中，需要单独提供补全和悬停说明。
const helperBuiltins = [
    ['approach', 'approach(x, y, radius)', '让当前绑定单位移动到指定坐标附近；底层对应 ucontrol approach。'],
    ['moveTo', 'moveTo(building)', '让当前绑定单位移动到建筑附近；相当于读取建筑坐标后调用 approach。'],
    ['within', 'within(x, y, radius)', '判断当前绑定单位是否已经进入指定坐标的半径范围。'],
    ['itemTake', 'itemTake(source, item, amount)', '让当前绑定单位从建筑取出指定物品；底层对应 ucontrol itemTake。'],
    ['itemDrop', 'itemDrop(target, amount)', '让当前绑定单位向建筑投放物品；底层对应 ucontrol itemDrop。'],
    ['flag', 'flag(value)', '设置当前绑定单位的标记值，常用于多个处理器协调单位。'],
    ['move', 'move(x, y)', '让当前绑定单位移动到坐标；底层对应 ucontrol move。'],
    ['target', 'target(x, y, shoot)', '让当前绑定单位瞄准指定坐标，并选择是否开火。'],
    ['mine', 'mine(x, y)', '让当前绑定单位在指定坐标采矿。'],
    ['build', 'build(x, y, block, rotation, config)', '让当前绑定单位建造或修理建筑。'],
    ['payDrop', 'payDrop()', '让当前单位把携带的建造材料投放到建筑附近。'],
    ['payTake', 'payTake()', '让当前单位从建筑附近拾取建造材料。'],
    ['dropItem', 'dropItem()', '让当前单位丢弃当前携带的物品。'],
    ['pickup', 'pickup()', '让当前单位拾取附近物品或单位。'],
    ['boost', 'boost(enabled)', '开启或关闭当前单位的助推飞行。'],
    ['pathfind', 'pathfind(type)', '设置当前单位的寻路类型。'],
    ['idle', 'idle()', '让当前单位进入空闲状态。'],
    ['approachAngle', 'approachAngle(x, y, radius, angle)', '从指定角度接近目标坐标。'],
    ['println', 'println(value)', '向文本缓冲区输出值并换行。'],
    ['printNumber', 'printNumber(value)', '以适合阅读的数字格式输出数值。'],
    ['findLinkedBlocks', 'findLinkedBlocks(title, message, linkMap...)', '扫描处理器连接的建筑并按类型保存引用。'],
    ['waitForFreeUnit', 'waitForFreeUnit(message, title, unitType, timeout)', '等待指定类型的空闲单位。'],
    ['checkUnit', 'checkUnit()', '检查当前单位是否死亡或失去处理器控制。'],
    ['stopProcessor', 'stopProcessor()', '停止指定处理器的运行。'],
    ['findFreeUnit', 'findFreeUnit(unitType, initialFlag)', '寻找一架未被其他处理器控制的指定类型单位。'],
    ['findClosestUnit', 'findClosestUnit(x, y, unitType, initialFlag)', '寻找距离指定坐标最近的指定类型单位。'],
    ['noControlWithin', 'noControlWithin(x, y, radius)', '判断范围内是否没有被当前处理器控制的单位。'],
    ['fill', 'fill(array, value)', '把数组中的元素全部设置为指定值。'],
    ['reverse', 'reverse(array)', '反转数组元素顺序。'],
    ['bubblesort', 'bubblesort(array, maxToMin)', '使用冒泡排序整理数组。'],
    ['setAlpha', 'setAlpha(color, alpha)', '修改打包颜色的透明度。'],
    ['packHsv', 'packHsv(hue, saturation, value, alpha)', '把 HSV/A 分量打包成颜色值。'],
    ['displaySize', 'displaySize(display)', '读取逻辑显示器的尺寸。'],
    ['rotateLeftSmall', 'rotateLeftSmall()', '把小型显示器内容向左旋转 90 度。'],
    ['rotateRightSmall', 'rotateRightSmall()', '把小型显示器内容向右旋转 90 度。'],
    ['upsideDownSmall', 'upsideDownSmall()', '把小型显示器内容旋转 180 度。'],
    ['rotateLeftLarge', 'rotateLeftLarge()', '把大型显示器内容向左旋转 90 度。'],
    ['rotateRightLarge', 'rotateRightLarge()', '把大型显示器内容向右旋转 90 度。'],
    ['upsideDownLarge', 'upsideDownLarge()', '把大型显示器内容旋转 180 度。'],
    ['scaleDisplay', 'scaleDisplay(x, y)', '调整显示器绘图坐标的缩放比例。'],
];
const parameterAliases = {
    read: ['result', 'memory', 'address'],
    write: ['value', 'memory', 'address'],
    print: ['value'],
    printchar: ['character'],
    printflush: ['messageBlock'],
    drawflush: ['display'],
    getlink: ['result', 'linkIndex'],
    sensor: ['result', 'object', 'property'],
    control: ['type', 'building', 'value1', 'value2', 'value3', 'value4'],
    radar: ['target1', 'target2', 'target3', 'sort', 'sortOrder', 'result'],
    set: ['variable', 'value'],
    op: ['result', 'left', 'right'],
    select: ['result', 'condition', 'whenTrue', 'whenFalse'],
    wait: ['seconds'],
    lookup: ['result', 'contentType', 'id'],
    ubind: ['unitType'],
    ucontrol: ['command', 'value1', 'value2', 'value3', 'value4', 'value5'],
    uradar: ['target1', 'target2', 'target3', 'sort', 'sortOrder', 'result'],
    ulocate: ['kind', 'enemy', 'ore', 'outX', 'outY', 'found', 'building'],
    getblock: ['result', 'x', 'y', 'property'],
    setblock: ['block', 'x', 'y', 'team', 'rotation'],
    spawn: ['unitType', 'x', 'y', 'rotation', 'team', 'result'],
    status: ['effect', 'unit', 'duration'],
    weathersense: ['result', 'weather'],
    weatherset: ['weather', 'enabled'],
    setrule: ['rule', 'value', 'value1', 'value2', 'value3', 'value4'],
    effect: ['effect', 'x', 'y', 'sizeOrRotation', 'color', 'data'],
    explosion: ['team', 'x', 'y', 'radius', 'damage', 'air', 'ground'],
};
function loadMindustryBuiltins(extensionPath) {
    const file = path.join(extensionPath, 'data', 'mindustry-v8.json');
    const helperFile = path.join(extensionPath, 'data', 'mindcode-helpers.json');
    try {
        const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
        let helperManifest = helperBuiltins.map(([name, signature, detail]) => ({ name, signature, detail }));
        try {
            helperManifest = JSON.parse(fs.readFileSync(helperFile, 'utf8'));
        }
        catch {
            // 保留内置后备列表，避免用户只复制插件源码而漏掉数据文件时失效。
        }
        const statements = manifest.statements
            .filter(item => item.name !== '#')
            .map(item => {
            const parameters = parameterAliases[item.name] ?? item.parameters;
            return {
                name: item.name,
                signature: `${item.name}(${parameters.join(', ')})`,
                detail: `${chineseDescriptions[item.name] ?? 'Mindustry v8 内置逻辑指令。'}\n\n类别：${item.category ?? 'general'}；执行器：${item.executor ?? 'none'}`,
                snippet: `${item.name}(${parameters.map((parameter, index) => `\$\{${index + 1}:${parameter}\}`).join(', ')})`,
            };
        });
        const access = manifest.access.map(item => ({
            name: `@${item.name}`,
            signature: `@${item.name}`,
            detail: `Mindustry v8 built-in access value${item.parameters.length ? `; parameters: ${item.parameters.join(', ')}` : ''}`,
            snippet: `@${item.name}`,
        }));
        const helpers = helperManifest.map(({ name, signature, detail }) => ({
            name,
            signature,
            detail,
            snippet: `${name}($0)`,
        }));
        return [...statements, ...helpers, ...access];
    }
    catch {
        return fallbackBuiltins.map(([name, signature, detail]) => ({ name, signature, detail, snippet: `${name}($0)` }));
    }
}
function activate(context) {
    const builtins = loadMindustryBuiltins(context.extensionPath);
    const builtinByName = new Map(builtins.map(item => [item.name, item]));
    const provider = vscode.languages.registerCompletionItemProvider('mindcode', {
        provideCompletionItems() {
            return builtins.map(({ name, signature, detail, snippet }) => {
                const item = new vscode.CompletionItem(name, vscode.CompletionItemKind.Function);
                item.detail = signature;
                item.documentation = new vscode.MarkdownString(detail);
                item.insertText = new vscode.SnippetString(snippet);
                return item;
            });
        }
    }, ...'abcdefghijklmnopqrstuvwxyz'.split(''));
    const hover = vscode.languages.registerHoverProvider('mindcode', {
        provideHover(document, position) {
            const range = document.getWordRangeAtPosition(position, /@?[A-Za-z_][A-Za-z0-9_-]*/);
            if (!range)
                return undefined;
            const name = document.getText(range);
            const item = builtinByName.get(name);
            if (!item)
                return undefined;
            const markdown = new vscode.MarkdownString();
            markdown.appendCodeblock(item.signature, 'mindcode');
            markdown.appendMarkdown(`\n\n${item.detail}`);
            markdown.isTrusted = false;
            return new vscode.Hover(markdown, range);
        }
    });
    const compile = vscode.commands.registerCommand('mindustryMindcode.compile', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== 'mindcode') {
            vscode.window.showWarningMessage('请先打开一个 .mnd Mindcode 文件。');
            return;
        }
        await editor.document.save();
        const config = vscode.workspace.getConfiguration('mindustryMindcode');
        const configuredJar = config.get('jarPath', '');
        const workspace = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
        const candidates = new Set();
        if (workspace)
            candidates.add(workspace);
        // In Extension Development Host, users often open only the extension subfolder.
        // Walk upward from both the workspace and this extension to find the repository root.
        for (const start of [workspace, context.extensionPath]) {
            if (!start)
                continue;
            let current = start;
            while (true) {
                candidates.add(current);
                const parent = path.dirname(current);
                if (parent === current)
                    break;
                current = parent;
            }
        }
        const discoveredJar = [...candidates]
            .map(root => path.join(root, 'third_party', 'mindcode', 'toolapp', 'target', 'mindcode.jar'))
            .find(candidate => fs.existsSync(candidate));
        const jar = configuredJar || discoveredJar;
        if (!jar || !fs.existsSync(jar)) {
            vscode.window.showErrorMessage(`找不到 Mindcode JAR：${jar ?? '未打开工作区'}。请先构建 Mindcode，或在设置中指定 jarPath。`);
            return;
        }
        const input = editor.document.uri.fsPath;
        const output = path.join(path.dirname(input), `${path.basename(input, path.extname(input))}.mlog`);
        const target = config.get('target', '8.2');
        const terminal = vscode.window.createTerminal('Mindustry Mindcode');
        terminal.show();
        const quoted = (s) => `'${s.replace(/'/g, "''")}'`;
        terminal.sendText(`& ${quoted(process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin', 'java.exe') : 'java')} -jar ${quoted(jar)} cm ${quoted(input)} -o ${quoted(output)} -t ${quoted(target)}`);
        vscode.window.showInformationMessage(`已启动编译。输出文件：${output}`);
    });
    context.subscriptions.push(provider, hover, compile);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map