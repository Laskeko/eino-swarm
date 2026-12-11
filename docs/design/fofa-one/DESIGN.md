---
name: "ZWAI Obsidian & Glass"
description: "A monochrome black-and-white design system rooted in FOFA's obsidian-and-alabaster palette, elevated with Google Gemini & Antigravity frosted glassmorphism and ambient shader depth."
---

## Overview

**ZWAI Obsidian & Glass** pairs the stark, high-contrast authority of **FOFA** (`en.fofa.info`)—deep midnight obsidian (`#040C1F`) and crisp alabaster (`#FFFFFF` / `#FAF9FF`)—with the luminous, spatial craft of **Google Gemini** and **Antigravity**.

Designed for a desktop AI agent workspace (`zwai`), the interface balances two modes:
- **Spatial Glass & Shader Home:** A calm, atmospheric entry canvas where a subtle real-time WebGL/Canvas shader field breathes behind frosted glass (`backdrop-blur`), framing the central command composer without visual noise.
- **High-Precision Agent Workspace:** Dense, scannable markdown streams, sub-agent status cards, and inspector tabs rendered with crisp hairline borders, tabular monospace telemetry, and zero decorative clutter.

## Colors

The palette is anchored in **FOFA's black-and-white polarity** (`#040C1F` obsidian and `#FFFFFF` pure white), punctuated sparingly by **FOFA Cyan** (`#00E5FF`) and **Cobalt** (`#0066FF`) for active focus states, shader highlights, and live agent indicators.

- **Monochrome Dominance:** 90%+ of every screen uses pure neutrals—obsidian, slate, and alabaster—so content, code, and agent outputs command full attention.
- **Mode-Specific Polarity:** Light mode pairs `#FAF9FF` / `#FFFFFF` frosted surfaces with `#171B27` obsidian ink; dark mode pairs `#040C1F` / `#070E1D` midnight surfaces with `#FFFFFF` / `#DDE5FF` crisp light ink.
- **Semantic Restraint:** Cyan and cobalt appear only on primary focus rings, active navigation indicators, and ambient shader accents.

```yaml
colors:
  fofa-obsidian: "#040C1F"
  fofa-white: "#FFFFFF"
  fofa-cyan: "#00E5FF"
  fofa-cobalt: "#0066FF"
  light:
    primary: "#171B27"
    on-primary: "#FFFFFF"
    primary-container: "#DEE2F2"
    on-primary-container: "#171B27"
    secondary: "#0055D7"
    on-secondary: "#FFFFFF"
    secondary-container: "#DAE1FF"
    on-secondary-container: "#003FA4"
    tertiary: "#006979"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#D7F6FF"
    on-tertiary-container: "#004D5A"
    error: "#9F403D"
    on-error: "#FFFFFF"
    error-container: "#FFDAD7"
    on-error-container: "#752121"
    background: "#FAF9FF"
    on-background: "#171B27"
    surface: "#FAF9FF"
    surface-dim: "#E9EDFF"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F3FF"
    surface-container: "#E9EDFF"
    surface-container-high: "#E1E8FF"
    surface-container-highest: "#D9E2FF"
    on-surface: "#171B27"
    surface-variant: "#E4E2E5"
    on-surface-variant: "#424654"
    outline: "#727785"
    outline-variant: "#C2C6D6"
    inverse-surface: "#040C1F"
    inverse-on-surface: "#FFFFFF"
    inverse-primary: "#C2C6D6"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFFFFF"
    on-primary: "#040C1F"
    primary-container: "#2C303D"
    on-primary-container: "#EDF0FF"
    secondary: "#759AFF"
    on-secondary: "#001C53"
    secondary-container: "#00358C"
    on-secondary-container: "#DAE1FF"
    tertiary: "#49D7F4"
    on-tertiary: "#00363F"
    tertiary-container: "#004E5B"
    on-tertiary-container: "#D7F6FF"
    error: "#EE7D77"
    on-error: "#490106"
    error-container: "#7F2927"
    on-error-container: "#FFDAD7"
    background: "#040C1F"
    on-background: "#FFFFFF"
    surface: "#070E1D"
    surface-dim: "#040C1F"
    surface-bright: "#0A1935"
    surface-container-lowest: "#040C1F"
    surface-container-low: "#081328"
    surface-container: "#0A1935"
    surface-container-high: "#0E2244"
    surface-container-highest: "#152B52"
    on-surface: "#EDF0FF"
    surface-variant: "#171B27"
    on-surface-variant: "#A4ABBF"
    outline: "#5F75A6"
    outline-variant: "#293041"
    inverse-surface: "#FFFFFF"
    inverse-on-surface: "#040C1F"
    inverse-primary: "#171B27"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A technical geometric pairing built for bilingual (English + CJK) clarity and code telemetry:
- **Display & Headlines (`Red Hat Text`):** Crisp geometric proportions with tight tracking (`-0.02em`) for Gemini-style greetings and section headers.
- **Body & UI (`Instrument Sans`):** High-legibility neo-grotesque for prompts, sidebar trees, and agent responses.
- **Telemetry & Code (`Red Hat Mono`):** Tabular-numeral monospace for model IDs (`FOFA-MODEL-V1.0`), IP addresses, timestamps, and agent logs.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 52px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

A **Fluid Desktop App Shell** anchored on a strict **4px / 8px spatial grid**:
- **Persistent Left Sidebar (`260px`):** Frosted translucent rail holding primary navigation (`新对话`, `搜索对话`, `项目`, `对话`, `定时`) and collapsible project/task trees.
- **Main Stage (`1fr`):** Centered atmospheric canvas on the Home screen (`max-w-[760px]` composer stage) or full-height reading stream in active conversations.
- **Right Inspector (`320px`, contextual):** Appears in active agent sessions for `代理 / 文件 / 追踪 / 记忆 / 工作记录`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **Antigravity-style Layered Glassmorphism** rather than heavy drop shadows:
- **Primary Glass Surfaces:** Translucent fills (`bg-light-surface-container-lowest/75 dark:bg-dark-surface-container/65`) paired with `backdrop-blur-xl` and a razor-thin specular `1px` border (`border-light-outline-variant/40 dark:border-white/10`).
- **Shader Grounding:** On the Home screen, a slow, organic monochrome-and-cyan mesh shader sits at `z-0` behind the frosted sidebar and floating glass composer (`z-10`), giving tactile depth without hurting text contrast.
- **Shadow Restraint:** Use soft, wide ambient shadows (`0 20px 50px rgba(4, 12, 31, 0.12)`) only on the floating command composer and popover menus.

## Shapes

Generous, Gemini-inspired curvature balanced with crisp technical edges:
- **Command Composer & Action Pills:** `24px` (`rounded-xl`) for the multi-line prompt dock and `9999px` (`rounded-full`) for quick-action suggestion chips and model selectors.
- **Agent Cards & Modals:** `16px` (`rounded-lg`) for sub-agent status cards and inspector panels.
- **Sidebar Items & Controls:** `12px` (`rounded-md`) for navigation rows, dropdowns, and icon buttons.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is fluid, weightless, and restrained—evoking Antigravity's zero-friction responsiveness:
- **Interactive Feedback:** `120ms` ease-out transitions on `transform`, `opacity`, and `background-color` for buttons, chips, and sidebar rows.
- **Surface Entry:** `240ms` decelerating curve (`cubic-bezier(0.2, 0, 0, 1)`) for menus, inspector drawers, and floating glass panels.
- **Ambient Shader Drift:** Slow, continuous `24s` organic wave motion at ultra-low contrast on the Home canvas, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, technical, and calm. Concise Chinese UI labels matching the user's domain (`直接对话`, `新对话`, `默认思考`, `完整权限`, `FOFA-MODEL-V1.0`).
- **Action Labels:** Verb-first, outcome-oriented (`从多角度调研`, `过一遍文件`, `拆开大任务`).
- **Telemetry:** Always format model identifiers, IP addresses, timestamps, and task counts in `tabular-nums` monospace.

## Local implementation

The desktop fork uses `frontend/src/styles/fofa-one-tokens.css` for the FOFA theme and `frontend/src/styles/fofa-one-workspace.css` for layout. The two files, shared React components and the bundled original shader are the local editing surface. This document records the starting design from Stitch on 2026-12-11. New iterations can be made in this branch.

Select the FOFA palette in Settings → General to see both appearances. Projects, conversations, schedule rows and account names come from the running app. The chart palette uses cyan, cobalt, sky blue, indigo and teal, with amber and coral for attention and risk. The Latin font files are bundled with their OFL notices so the desktop can render offline.


### 首页

直接对话首页的标题只显示原问候语，标题栏和正文共用一层背景。输入框下方以图标和短标签显示本机与项目。新草稿可选择已有项目，已创建的会话显示所属项目。

### 本地继续修改

`python3 tools/build_fofa_one_macos.py` 使用当前分支构建 `bin/FOFA One UI.app`。通过 Finder 或 `open "bin/FOFA One UI.app"` 启动，应用使用单独的资料目录。首次启动沿用 Zwai 的账号和模型配置流程。

开发时可以新建一个本地演示资料目录，使用 Zwai 自带的离线模型预览界面。这个命令在仓库根目录执行。

```sh
preview_dir="$(mktemp -d)"
printf 'product:\n  mode: local\nui:\n  palette: fofa\n  locale: zh\n' > "$preview_dir/config.yaml"
go run ./cmd/zwai web --mock --data-dir "$preview_dir"
```
