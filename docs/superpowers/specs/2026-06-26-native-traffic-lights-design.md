# tauri2-template 系统原生交通灯改造 设计

- 日期：2026-06-26
- 状态：待实现
- 目标：把 xiaodi 项目的系统原生交通灯方案套到 tauri2-template，全平台用系统原生窗口装饰/控件，移除前端自绘交通灯。

## 1. 背景

tauri2-template 现状为**前端自绘交通灯**：macOS `decorations:false` + `windowEffects:hudWindow` + `MacOSWindowControls.tsx` 自绘红黄绿圆点；Windows `WindowsWindowControls.tsx` 自绘按钮；Linux 原生装饰。毛玻璃用 Tauri 2 内置 `windowEffects`（底层即 window-vibrancy，项目未直接依赖该 crate）。

xiaodi 项目用**系统原生交通灯**：macOS `decorations:true` + `titleBarStyle:"Overlay"` + `hiddenTitle:true` + `trafficLightPosition`，交通灯 tooltip 跟随系统语言。

## 2. 改造范围（全平台）

| 平台 | 改造后 |
|---|---|
| macOS | `decorations:true` + `titleBarStyle:"Overlay"` + `hiddenTitle:true` + `trafficLightPosition:{x:12,y:18}` + `windowEffects.effects:["sidebar"]` |
| Windows | `decorations:true` + `transparent:true` + `windowEffects.effects:["mica"]` |
| Linux | `decorations:true`（系统原生装饰，无 vibrancy/mica） |

- 毛玻璃**保留 Tauri 2 `windowEffects`**，**不引入** window-vibrancy crate（底层已是，重复无益）。
- 3 个平台 conf 的窗口 `title` 改为 `""`（系统标题栏不显示标题文字，macOS 本就 hiddenTitle；Windows/Linux 系统标题栏只留按钮），应用标题由 `TitleBar` 独占。
- `TitleBar` 组件保留为应用工具栏（left/center/right actions + 标题 + drag region），移除自绘交通灯引用；macOS 左侧 padding 避让系统交通灯。
- `window-commands.ts` 的 `window-close/minimize/fullscreen/toggle-maximize` 等命令**保留**（命令面板 + ⌘W/⌘M 快捷键仍用，只是不再由交通灯触发）。
- `capabilities/default.json` 已含 `core:window:allow-start-dragging` + 各 window 操作权限，**不动**。
- Rust 端 `lib.rs` **不动**（无交通灯代码，毛玻璃靠 windowEffects 配置）。

## 3. 文件改动

### 3.1 `src-tauri/tauri.macos.conf.json`
- `decorations`: false → true
- 新增 `titleBarStyle: "Overlay"`、`hiddenTitle: true`、`trafficLightPosition: { x: 12, y: 18 }`
- `windowEffects.effects`: `["hudWindow"]` → `["sidebar"]`
- `title`: → `""`

### 3.2 `src-tauri/tauri.windows.conf.json`
- `transparent`: false → true
- 新增 `windowEffects: { effects: ["mica"], state: "active" }`
- `title`: → `""`

### 3.3 `src-tauri/tauri.linux.conf.json`
- `decorations`: false → true
- `title`: → `""`

### 3.4 `src/components/titlebar/TitleBar.tsx`
- macOS 分支：移除 `<MacOSWindowControls />`，左侧加 padding（`pl-[76px]`）避让系统交通灯，保留 left actions + title + right actions + `data-tauri-drag-region`
- Windows 分支：移除 `<WindowsWindowControls />`，保留 left actions + title + right actions + drag region
- Linux 分支（`LinuxTitleBar`）：不动
- 移除对 `MacOSWindowControls` / `WindowsWindowControls` 的 import

### 3.5 删除文件
- `src/components/titlebar/MacOSWindowControls.tsx`
- `src/components/titlebar/WindowsWindowControls.tsx`
- `src/components/titlebar/WindowControlIcons.tsx`（仅含 macOS/Windows 控件图标，无其他引用）

## 4. 验证

1. `cd src-tauri && cargo check` —— Rust 编译（应无改动影响，确认无报错）
2. `npm run typecheck` —— 前端 TS 类型检查（确认删除组件后无残留引用）
3. `npm run tauri:dev` —— 启动应用，肉眼确认：
   - macOS：系统原生交通灯在左上 (12,13)；hover tooltip 跟随系统中文；sidebar 毛玻璃；TitleBar 标题居中、左侧避让交通灯；头部可拖动
   - 命令面板 ⌘W / ⌘M 关闭/最小化仍工作（window-commands 保留）
4. `npm run rust:clippy` —— Rust lint 无警告

## 5. 不做的事（YAGNI）

- 不引入 window-vibrancy crate（windowEffects 已能实现同效果）
- 不改 Rust `lib.rs` setup
- 不动 `LinuxTitleBar.tsx`
- 不动 `capabilities/`、`window-commands.ts` 命令逻辑
- 不做 Windows/Linux 实机验证（无环境时仅 macOS 验证）
