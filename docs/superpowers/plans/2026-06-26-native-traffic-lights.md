# tauri2-template 系统原生交通灯改造 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 xiaodi 的系统原生交通灯方案套到 tauri2-template，全平台用系统原生窗口装饰/控件，移除前端自绘交通灯。

**Architecture:** 平台 conf 切到 `decorations:true`（macOS 加 Overlay + trafficLightPosition，Windows 加 mica，Linux 原生），毛玻璃保留 Tauri 2 内置 `windowEffects`（不引入 window-vibrancy crate）。前端移除 `MacOSWindowControls`/`WindowsWindowControls` 自绘组件及其 re-export，`TitleBar` 保留为应用工具栏，macOS 左侧 padding 避让系统交通灯。窗口 `title` 设空，系统标题栏只留按钮，应用标题由 TitleBar 独占。

**Tech Stack:** Tauri 2.11、React + TypeScript + Vite、Tauri 2 `windowEffects`。

**Spec:** `docs/superpowers/specs/2026-06-26-native-traffic-lights-design.md`

**关于验证：** 配置 + 前端组件改造，用 `npm run typecheck`、`cargo check`、`npm run rust:clippy`、`npm run tauri:dev` 验证。commit 步骤标为可选，遵循「仅在要求时提交」偏好。

---

## File Structure

| 文件 | 改动 | 职责 |
|---|---|---|
| `src-tauri/tauri.macos.conf.json` | 修改 | macOS：系统原生交通灯 + sidebar 毛玻璃 |
| `src-tauri/tauri.windows.conf.json` | 修改 | Windows：mica 毛玻璃 |
| `src-tauri/tauri.linux.conf.json` | 修改 | Linux：原生装饰 |
| `src/components/titlebar/TitleBar.tsx` | 修改 | 移除自绘控件引用，macOS 加避让 padding |
| `src/components/titlebar/index.ts` | 修改 | 移除自绘控件 re-export |
| `src/components/layout/index.ts` | 修改 | 移除 MacOSWindowControls re-export |
| `src/components/titlebar/MacOSWindowControls.tsx` | 删除 | 自绘交通灯（不再用） |
| `src/components/titlebar/WindowsWindowControls.tsx` | 删除 | 自绘 Windows 按钮（不再用） |
| `src/components/titlebar/WindowControlIcons.tsx` | 删除 | 自绘控件图标（不再用） |

---

### Task 1: 改 `tauri.macos.conf.json`（系统原生交通灯 + sidebar）

**Files:**
- Modify: `src-tauri/tauri.macos.conf.json`

- [ ] **Step 1: 用以下完整内容替换文件**

```json
{
  "$schema": "https://schema.tauri.app/config/2",
  "app": {
    "windows": [
      {
        "title": "",
        "width": 1000,
        "height": 700,
        "minWidth": 1000,
        "minHeight": 700,
        "resizable": true,
        "fullscreen": false,
        "maximized": false,
        "center": true,
        "decorations": true,
        "titleBarStyle": "Overlay",
        "hiddenTitle": true,
        "trafficLightPosition": { "x": 12, "y": 18 },
        "alwaysOnTop": false,
        "transparent": true,
        "shadow": true,
        "dragDropEnabled": true,
        "windowEffects": {
          "effects": ["sidebar"],
          "radius": 12.0,
          "state": "active"
        }
      }
    ]
  }
}
```

- [ ] **Step 2: 校验 JSON 语法**

Run:
```bash
cd /Users/cvte/projects/tauri2-template/src-tauri && python3 -c "import json; w=json.load(open('tauri.macos.conf.json'))['app']['windows'][0]; print('decorations:', w['decorations'], '| titleBarStyle:', w['titleBarStyle'], '| effects:', w['windowEffects']['effects'])"
```
Expected: `decorations: True | titleBarStyle: Overlay | effects: ['sidebar']`

---

### Task 2: 改 `tauri.windows.conf.json`（mica 毛玻璃）

**Files:**
- Modify: `src-tauri/tauri.windows.conf.json`

- [ ] **Step 1: 用以下完整内容替换文件**

```json
{
  "$schema": "https://schema.tauri.app/config/2",
  "app": {
    "windows": [
      {
        "title": "",
        "width": 1000,
        "height": 700,
        "minWidth": 1000,
        "minHeight": 700,
        "resizable": true,
        "fullscreen": false,
        "maximized": false,
        "center": true,
        "decorations": true,
        "alwaysOnTop": false,
        "transparent": true,
        "shadow": true,
        "dragDropEnabled": true,
        "windowEffects": {
          "effects": ["mica"],
          "state": "active"
        }
      }
    ]
  }
}
```

- [ ] **Step 2: 校验 JSON 语法**

Run:
```bash
cd /Users/cvte/projects/tauri2-template/src-tauri && python3 -c "import json; w=json.load(open('tauri.windows.conf.json'))['app']['windows'][0]; print('transparent:', w['transparent'], '| effects:', w['windowEffects']['effects'])"
```
Expected: `transparent: True | effects: ['mica']`

---

### Task 3: 改 `tauri.linux.conf.json`（原生装饰）

**Files:**
- Modify: `src-tauri/tauri.linux.conf.json`

- [ ] **Step 1: 用以下完整内容替换文件**

```json
{
  "$schema": "https://schema.tauri.app/config/2",
  "app": {
    "windows": [
      {
        "title": "",
        "width": 1000,
        "height": 700,
        "minWidth": 1000,
        "minHeight": 700,
        "resizable": true,
        "fullscreen": false,
        "maximized": false,
        "center": true,
        "decorations": true,
        "alwaysOnTop": false,
        "transparent": false,
        "shadow": true,
        "dragDropEnabled": true
      }
    ]
  }
}
```

- [ ] **Step 2: 校验 JSON 语法**

Run:
```bash
cd /Users/cvte/projects/tauri2-template/src-tauri && python3 -c "import json; w=json.load(open('tauri.linux.conf.json'))['app']['windows'][0]; print('decorations:', w['decorations'], '| transparent:', w['transparent'])"
```
Expected: `decorations: True | transparent: False`

---

### Task 4: 改 `TitleBar.tsx`（移除自绘控件 + macOS 避让 padding）

**Files:**
- Modify: `src/components/titlebar/TitleBar.tsx`

- [ ] **Step 1: 用以下完整内容替换文件**

```tsx
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { usePlatform, type AppPlatform } from '@/hooks/use-platform'
import {
  TitleBarLeftActions,
  TitleBarRightActions,
  TitleBarTitle,
} from './TitleBarContent'
import { LinuxTitleBar } from './LinuxTitleBar'

interface TitleBarProps {
  className?: string
  title?: string
  /**
   * Force a specific platform for development/testing.
   * Only works in development builds.
   */
  forcePlatform?: AppPlatform
}

/**
 * Cross-platform title bar component.
 *
 * Window controls (traffic lights / min-max-close buttons) are provided by
 * the native window decorations (decorations: true in each platform config).
 * - **macOS**: native traffic lights overlay the top-left; this bar pads left
 *   to avoid overlapping them.
 * - **Windows**: native title bar provides controls on the right; this bar
 *   renders app actions + title below it.
 * - **Linux**: native decorations provide controls; this bar is toolbar only.
 *
 * Use `forcePlatform` prop in development to test other platform layouts.
 */
export function TitleBar({ className, title, forcePlatform }: TitleBarProps) {
  const { t } = useTranslation()
  const displayTitle =
    title ?? t('titlebar.default', { version: __APP_VERSION__ })
  const detectedPlatform = usePlatform()

  // In development, allow forcing a platform for testing
  const platform =
    import.meta.env.DEV && forcePlatform ? forcePlatform : detectedPlatform

  // Linux uses native decorations, so render just the toolbar
  if (platform === 'linux') {
    return <LinuxTitleBar className={className} title={displayTitle} />
  }

  // Windows: native controls on the right; this bar holds app actions + title
  if (platform === 'windows') {
    return (
      <div
        data-tauri-drag-region
        className={cn(
          'relative flex h-10 w-full shrink-0 items-center justify-between border-b',
          className
        )}
      >
        {/* Left side - Actions */}
        <div className="flex items-center pl-2">
          <TitleBarLeftActions />
        </div>

        {/* Center - Title */}
        <TitleBarTitle title={displayTitle} />

        {/* Right side - Actions */}
        <div className="flex items-center pr-2">
          <TitleBarRightActions />
        </div>
      </div>
    )
  }

  // macOS (default): native traffic lights overlay the top-left;
  // pad left so app actions don't sit under them.
  return (
    <div
      data-tauri-drag-region
      className={cn(
        'relative flex h-10 w-full shrink-0 items-center justify-between border-b',
        className
      )}
    >
      {/* Left side - Actions (padded past native traffic lights) */}
      <div className="flex items-center pl-[76px]">
        <TitleBarLeftActions />
      </div>

      {/* Center - Title */}
      <TitleBarTitle title={displayTitle} />

      {/* Right side - Actions */}
      <div className="flex items-center pr-2">
        <TitleBarRightActions />
      </div>
    </div>
  )
}
```

说明：移除了 `MacOSWindowControls` / `WindowsWindowControls` 的 import 与使用；macOS 分支左侧 `pl-[76px]` 避让系统交通灯；Windows 分支移除右侧自绘控件。

---

### Task 5: 改 `titlebar/index.ts`（移除自绘控件 re-export）

**Files:**
- Modify: `src/components/titlebar/index.ts`

- [ ] **Step 1: 用以下完整内容替换文件**

```ts
// Main title bar component
export { TitleBar } from './TitleBar'

// Shared content components
export {
  TitleBarContent,
  TitleBarLeftActions,
  TitleBarRightActions,
  TitleBarTitle,
} from './TitleBarContent'

// Platform-specific components (generally not needed externally)
export { LinuxTitleBar } from './LinuxTitleBar'
```

说明：移除了 `MacOSWindowControls`、`WindowsWindowControls`、`MacOSIcons`、`WindowsIcons` 的 re-export。

---

### Task 6: 改 `layout/index.ts`（移除 MacOSWindowControls re-export）

**Files:**
- Modify: `src/components/layout/index.ts`

- [ ] **Step 1: 用以下完整内容替换文件**

```ts
export { TitleBar } from '../titlebar/TitleBar'
export { LeftSideBar } from './LeftSideBar'
export { RightSideBar } from './RightSideBar'
export { MainWindowContent } from './MainWindowContent'
export { MainWindow } from './MainWindow'
```

说明：移除了 `MacOSWindowControls` 的 re-export（第 6 行）。

---

### Task 7: 删除自绘控件文件

**Files:**
- Delete: `src/components/titlebar/MacOSWindowControls.tsx`
- Delete: `src/components/titlebar/WindowsWindowControls.tsx`
- Delete: `src/components/titlebar/WindowControlIcons.tsx`

- [ ] **Step 1: 删除 3 个文件**

Run:
```bash
cd /Users/cvte/projects/tauri2-template && rm src/components/titlebar/MacOSWindowControls.tsx src/components/titlebar/WindowsWindowControls.tsx src/components/titlebar/WindowControlIcons.tsx
```
Expected: 无输出。

- [ ] **Step 2: 确认无残留引用**

Run:
```bash
cd /Users/cvte/projects/tauri2-template && grep -rn "MacOSWindowControls\|WindowsWindowControls\|WindowControlIcons\|MacOSIcons\|WindowsIcons" src/ --include="*.ts" --include="*.tsx" 2>/dev/null || echo "no references"
```
Expected: `no references`

---

### Task 8: 前端类型检查

- [ ] **Step 1: 跑 typecheck**

Run:
```bash
cd /Users/cvte/projects/tauri2-template && npm run typecheck
```
Expected: 无错误输出，退出码 0。若报 `Module '"./MacOSWindowControls"' has no exported member` 之类，说明有遗漏引用，回到 Task 5/6 检查 re-export 清理。

---

### Task 9: Rust 编译检查

- [ ] **Step 1: cargo check**

Run:
```bash
cd /Users/cvte/projects/tauri2-template/src-tauri && cargo check --color never 2>&1 | tail -5
```
Expected: `Finished` 字样，无 error。Rust 端无代码改动，应直接命中缓存秒过。

- [ ] **Step 2: clippy**

Run:
```bash
cd /Users/cvte/projects/tauri2-template && npm run rust:clippy 2>&1 | tail -5
```
Expected: 无 warning，退出码 0。

---

### Task 10: 运行验证

- [ ] **Step 1: 启动 tauri dev（后台）**

Run:
```bash
cd /Users/cvte/projects/tauri2-template && npm run tauri:dev
```
Expected: Vite 启动 + Tauri 编译 + 窗口弹出。

- [ ] **Step 2: 肉眼确认（macOS）**

逐项核对：
1. 窗口左上角是**系统原生交通灯**（红黄绿圆点，非自绘），位置约 (12,13)。
2. 鼠标悬停交通灯，tooltip 显示**中文**（"关闭"/"最小化"/"进入全屏"，跟随系统 zh-Hans）。
3. 窗口背景是 **sidebar 毛玻璃**（透出桌面，跟随系统明暗）。
4. TitleBar 顶部条：左侧 app actions 不被交通灯遮挡（有 ~76px 左 padding），中间标题居中，右侧 actions。
5. 按住 TitleBar 空白区可拖动窗口。
6. 命令面板 ⌘W 关闭、⌘M 最小化仍工作（window-commands 保留）。

- [ ] **Step 3: 退出 dev**

终端 `Ctrl+C` 退出。

---

### Task 11（可选）：git 提交

> 仅在你需要时执行。遵循「仅在要求时提交」偏好，默认跳过。tauri2-template 是 git 仓库，若在默认分支请先开分支。

- [ ] **Step 1: 查看改动并提交**

Run:
```bash
cd /Users/cvte/projects/tauri2-template
git status
git add -A
git commit -m "refactor: switch to native window controls, remove custom traffic lights"
```
Expected: 提交成功，含 3 个 conf 改动 + TitleBar/index 改动 + 3 个删除文件。

---

## Self-Review

**1. Spec coverage：**
- macOS 系统原生交通灯（spec §2/§3.1）→ Task 1 ✓
- Windows mica（§3.2）→ Task 2 ✓
- Linux 原生（§3.3）→ Task 3 ✓
- 窗口 title 设空（§2）→ Task 1/2/3 各自 `title:""` ✓
- TitleBar 移除自绘控件 + macOS padding（§3.4）→ Task 4 ✓
- 删除自绘组件文件（§3.5）→ Task 7 ✓
- re-export 清理（index.ts / layout/index.ts）→ Task 5/6 ✓（spec 未显式提但删除必需，补上）
- window-commands 保留（§2）→ 不改，无 task（正确）✓
- capabilities 不动（§2）→ 不改，无 task ✓
- 验证（§4）→ Task 8/9/10 ✓
- YAGNI（§5）→ 无 window-vibrancy、无 Rust 改动 ✓

**2. Placeholder scan：** 无 TBD/TODO；每个代码步骤含完整文件内容；命令含 expected output。✓

**3. Type consistency：** `TitleBar` props（className/title/forcePlatform）与原文件一致；`TitleBarLeftActions/TitleBarTitle/TitleBarRightActions` 导出名与 `TitleBarContent.tsx` 一致；`AppPlatform` 类型沿用；`data-tauri-drag-region` 保留。conf 字段名（`titleBarStyle`/`hiddenTitle`/`trafficLightPosition`/`windowEffects`）与 Tauri 2 schema 一致。✓
