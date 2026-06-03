---
name: Tauri React Template
description: 电池已装好的 Tauri v2 桌面应用模板，精准、沉稳、有品味
colors:
  ink-black: oklch(0.205 0 0)
  near-white: oklch(1 0 0)
  muted-surface: oklch(0.97 0 0)
  muted-ink: oklch(0.556 0 0)
  border-light: oklch(0.922 0 0)
  destructive: oklch(0.58 0.22 27)
  mint-glass: oklch(0.52 0.16 162)
  deep-mineral-blue: oklch(0.52 0.18 260)
  dusk-indigo: oklch(0.48 0.16 280)
typography:
  display:
    fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(1.25rem, 3vw, 1.75rem)'
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: 'Geist Mono, ui-monospace, SF Mono, monospace'
    fontSize: '0.875em'
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: '0.375rem'
  md: '0.5rem'
  lg: '0.625rem'
  xl: '0.875rem'
spacing:
  xs: '4px'
  sm: '8px'
  md: '16px'
  lg: '24px'
  xl: '32px'
  '2xl': '48px'
components:
  button-primary:
    backgroundColor: '{colors.ink-black}'
    textColor: '{colors.near-white}'
    rounded: '{rounded.md}'
    padding: '8px 16px'
  button-secondary:
    backgroundColor: '{colors.muted-surface}'
    textColor: '{colors.ink-black}'
    rounded: '{rounded.md}'
    padding: '8px 16px'
  button-ghost:
    backgroundColor: transparent
    textColor: '{colors.ink-black}'
    rounded: '{rounded.md}'
    padding: '8px 16px'
  card:
    backgroundColor: '{colors.near-white}'
    rounded: '{rounded.xl}'
    padding: '24px'
  input:
    backgroundColor: transparent
    textColor: '{colors.ink-black}'
    rounded: '{rounded.md}'
    padding: '8px 12px'
---

# Design System: Tauri React Template

## 1. Overview

**Creative North Star: "原生工坊"**

这不是一个会大声宣告自己存在的设计系统。它像一间安静的工坊——工具趁手、光线正好、一切都摆在它该在的位置。使用者走进来，不用思考"这个界面怎么用"，因为每个交互都遵循桌面原生应用的惯例，每个元素都在它被期待出现的地方。

设计服务于效率，但效率不需要牺牲质感。系统采用 OKLCH 色彩空间，提供 4 套可切换的配色方案 + 中性默认方案。亮/暗双模式通过 `.dark` class 驱动，所有语义 token 都能平滑过渡。

**Key Characteristics:**

- 桌面原生：默认箭头光标、禁用文本选择、阻止弹性滚动、原生窗口控件
- 中性为底，色彩点睛：默认灰阶方案适配任何场景，4 套 accent 方案按需选用
- 交互温润：hover 状态有微妙过渡，阴影只在浮层出现且 blur ≤ 8px
- 安静：系统字体栈，无装饰性元素，模板本身不抢占使用者产品的视觉注意力

系统明确拒绝：Electron 网页套壳感、SaaS 仪表盘的卡片堆砌、过度设计的渐变与玻璃拟态、极客终端审美。

## 2. Colors

默认采用中性灰阶方案，4 套可选配色方案替换 primary/accent 色相，其余 token 跟随。

### Primary

- **墨石 (Bone Black)** — `oklch(0.205 0 0)`：主操作色。按钮实心底色、主要文字色。不偏冷不偏暖的纯粹近黑，在亮色模式下提供清晰对比，在暗色模式下作为底色。
- **薄荷玻璃 (Mint Glass)** — `oklch(0.52 0.16 162)`：Supabase 方案主色。干净清爽的翡翠绿，用于 primary 按钮、链接、聚焦环、图表序列。亮色模式下饱和度为 0.16，暗色模式下提升至 0.18 以补偿对比度。
- **深蓝矿物 (Deep Mineral Blue)** — `oklch(0.52 0.18 260)`：Linear 方案主色。沉稳有层次的蓝，不刺眼，适合长时间注视的工具界面。
- **暮霭靛 (Dusk Indigo)** — `oklch(0.48 0.16 280)`：Stripe 方案主色。傍晚天空般的靛紫，安静有深度，精致不媚俗。

### Neutral

- **近白 (Near White)** — `oklch(1 0 0)`：亮色模式下的页面底色、卡片底色、popover 底色。纯粹白色，不做 warm-tinted 纸张效果。
- **微灰 (Muted Surface)** — `oklch(0.97 0 0)`：次要操作底、选中态背景、侧边栏底色。与近白的亮度差仅为 0.03，微妙但可分辨。
- **中灰 (Muted Ink)** — `oklch(0.556 0 0)`：辅助文字、placeholder、禁态文字。与近白背景的对比度约 5.3:1，满足 AA 级正文要求。
- **浅灰 (Border Light)** — `oklch(0.922 0 0)`：边框、分割线、输入框描边。不喧宾夺主的边界线。
- **警示红 (Destructive)** — `oklch(0.58 0.22 27)`：删除、危险操作。统一的红色调，不随方案切换。

### Named Rules

**The Ghost Border Rule.** 暗色模式下的 border 和 input 描边使用 `oklch(1 0 0 / 10%)` 透明度而非固定色值。这确保边框在任何暗色背景上都自然融入，不会出现明显的灰框。

**The Accent Chameleon Rule.** 4 套方案的 primary 色相各不相同，但饱和度和亮度保持在同一感知区间（L 0.48–0.52，C 0.16–0.18）。切换方案不改变视觉重量，只改变色彩性格。

## 3. Typography

**Display/UI Font:** system-ui 栈（-apple-system → Segoe UI → Roboto → sans-serif）
**Mono Font:** Geist Mono（→ ui-monospace → SF Mono → monospace）

**Character:** 不引入第三方 Web 字体。系统原生字体栈确保每个平台上都是用户最熟悉的字型——macOS 上 San Francisco，Windows 上 Segoe UI，Linux 上 Roboto。桌面应用应该看起来像桌面应用。

### Hierarchy

- **Display** (700, clamp(1.25rem, 3vw, 1.75rem), 1.2): 窗口标题、对话框标题。桌面应用不需要巨大标题，max 控制在 1.75rem（28px）。
- **Body** (400, 16px, 1.6): 正文、菜单项、标签。行高 1.6 确保多行中文舒适可读，单行英文也不显松散。最大行长 75ch。
- **Mono** (400, 0.875em, 1.5): 代码、快捷键（`Cmd+K`）、技术数据。使用相对字号，在正文 16px 下为 14px。

### Named Rules

**The Two-Weight Rule.** 只用 400（Regular）和 700（Bold）两个磅重。不用 500/600/800/900。限制就是节奏感——两个磅重已经足够建立清晰的层级对比（≥1.25 倍大小差 + 400→700 的粗细跳变）。

## 4. Elevation

系统采用"低调微影"策略。大面积平面通过背景亮度差区分层级（侧边栏 `oklch(0.985 0 0)` vs 主内容区 `oklch(1 0 0)`），阴影仅用于浮层组件。

### Shadow Vocabulary

- **卡片阴影** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): 仅用于 Card 组件，极轻的一抹，把卡片从背景上轻微抬起。
- **浮层阴影** (由 Radix/Dialog popover 组件的默认 shadow 处理): 对话框、下拉菜单、tooltip。模糊半径 ≤ 8px。

### Named Rules

**The Flat-By-Default Rule.** 所有 surface 在静态时是平的。阴影只在浮层（dialog、dropdown、tooltip）出现，作为"此元素脱离了文档流"的状态信号，而非装饰。

## 5. Components

### Buttons

**手感:** 温润细腻。hover 时背景色平滑过渡（150ms ease-out），无位移、无放大、无阴影变化。

- **Shape:** `rounded-md` (0.5rem / 8px)。
- **Primary:** 实心 `bg-primary text-primary-foreground`，hover 时 primary 亮度降低 10%。
- **Secondary:** `bg-secondary text-secondary-foreground`，比 primary 轻一级。
- **Ghost:** 透明底，hover 时出现 accent 背景色。
- **Outline:** 带 border 的白底/透明底，hover 时出现 accent 背景。
- **Destructive:** 警示红色底 + 白色文字，hover 略暗。
- **Sizes:** default (h-9 / 36px), sm (h-8 / 32px), lg (h-10 / 40px), icon (size-9 / 36px)。

### Cards

- **Shape:** `rounded-xl` (0.875rem / 14px)，比按钮的 8px 略柔和。
- **Background:** `bg-card`，亮色模式为 `oklch(1 0 0)`，暗色模式为 `oklch(0.205 0 0)`。
- **Shadow:** 极轻 `shadow-sm`，仅用于区分层次。
- **Border:** `border` (1px solid)，确保在无阴影环境下（暗色模式、低对比度屏幕）仍有视觉边界。
- **Internal Padding:** `px-6 py-6`（24px 内边距）。

### Inputs / Fields

- **Style:** `bg-transparent border rounded-md`。透明背景 + 底部描边感。
- **Focus:** `ring` 色 2px outline + 2px offset，仅在键盘聚焦时出现（`:focus-visible`）。
- **Disabled:** `opacity-50 pointer-events-none`。
- **Placeholder:** `text-muted-foreground`，与背景对比 ≥ 4.5:1。

### Navigation (Sidebar)

- **Background:** `bg-sidebar`，比主内容区深/浅半调。
- **Active Item:** `bg-sidebar-accent text-sidebar-accent-foreground`。
- **Border:** `border-r border-sidebar-border` 或 `border-l`，单侧分隔。

### Command Palette

- **Style:** overlay 浮层，通过 cmdk 库渲染。`bg-popover` 底色 + `border` + `shadow`。
- **Search Input:** 顶部固定，透明底无边框，placeholder 文字为 muted-foreground。
- **List Items:** hover 时为 accent 背景，选中态有 primary 左侧标记。
- **Keyboard Badge:** `<kbd>` 组件，mono 字体，内边距紧凑。

### Glass Surface

- **Style:** `bg-[var(--glass-bg)] backdrop-blur-[20px] saturate-[1.2]`。
- **Border:** `border-[var(--glass-border)]`，与玻璃面自然融合。
- **Usage:** 仅用于 Quick Pane（macOS 浮动面板），不是全局装饰性材质。

## 6. Do's and Don'ts

### Do:

- **Do** 使用语义 token（`bg-background`，`text-foreground`），不使用原始色值（`bg-white`，`text-gray-900`）
- **Do** 保持桌面原生交互惯例：默认箭头光标、禁用文本选择、阻止弹性滚动
- **Do** 用 OKLCH 定义颜色，保持感知均匀
- **Do** 接受 `className` prop 并用 `cn()` 合并，让组件可扩展
- **Do** 让阴影只在浮层出现，且 blur ≤ 8px
- **Do** 用 `getState()` 在回调中读取 Zustand 状态，避免不必要的重渲染

### Don't:

- **Don't** 使用 `border-left` 或 `border-right` 大于 1px 的彩色侧边条装饰
- **Don't** 使用渐变文字（`background-clip: text` + gradient）
- **Don't** 使用玻璃拟态作为全局默认材质风格
- **Don't** 堆砌相同尺寸的 icon + heading + text 卡片阵列
- **Don't** 每个 section 前面都放一个 tiny uppercase eyebrow（"ABOUT"、"FEATURES"）
- **Don't** 使用 01 / 02 / 03 数字标记作为每个 section 的默认装饰
- **Don't** 让 heading 文字溢出容器——测试每个断点的实际文案长度
- **Don't** 把 `border: 1px solid` 和 `box-shadow` 叠在同一个元素上作为装饰
- **Don't** 在卡片 / 输入框上使用 ≥ 24px 的 border-radius
- **Don't** 出现"streamline / empower / supercharge / seamless / cutting-edge"等营销词
- **Don't** 让页面看起来像 Electron 网页套壳、SaaS 仪表盘、过度设计的工具、或极客终端
