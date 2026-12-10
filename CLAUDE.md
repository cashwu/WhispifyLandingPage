# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Whispify 官方網站與 Landing Page。Whispify 是一款本地端影片字幕轉錄與翻譯工具，支援 macOS 與 Windows。

## Tech Stack

- 純靜態 HTML 網站，無 build system、無 npm dependencies
- **CSS**: Tailwind CSS (CDN)，共用設定在 `theme.js`、`theme.css`
- **共用 JS**: `site.js`（`defer` 載入），目前負責 footer 版權年份：`data-current-year` 元素會自動填入今年
- **JS**: Vanilla JavaScript (inline `<script>`)
- **部署**: Firebase Hosting
- **語言**: 繁體中文為主，品牌名與技術術語使用英文

## Site Structure

| 檔案 | 用途 |
|------|------|
| `index.html` | 首頁（功能介紹、定價、平台支援） |
| `download.html` | 下載與安裝指南 |
| `releases.html` | 版本更新歷史 |
| `faq.html` | 常見問題 |
| `privacy.html` | 隱私權政策 |

圖片資源（`.webp`）直接放在根目錄。

## Architecture Patterns

### Platform Tabs

`download.html` 與 `releases.html` 使用相同的 platform tab 機制：
- 兩組 content div：`platform-macos` / `platform-windows`（download）或 `releases-macos` / `releases-windows`（releases）
- Tab 按鈕使用 `.platform-tab-btn` class，透過 `active` class 控制狀態
- 預設顯示 macOS，Windows 內容加 `hidden` class

### URL Hash Navigation

- `releases.html#v1.0.8` → macOS 版本，滾動到對應 `<details>` 並展開
- `releases.html#win-v1.0.0` → 切換到 Windows tab 並滾動到對應元素
- `download.html#win` → 切換到 Windows 安裝指南

Windows 版本的 hash 統一使用 `win-` 前綴來判斷平台。

### Scroll Animations

使用 Intersection Observer API 實現滾動觸發動畫，搭配 `.animate-in` class 與 `delay-*` 變體控制入場時序。

### Design System

- 淺色主題，配色採用 [Catppuccin Latte](https://catppuccin.com/palette/)，只有淺色版
- 共用樣式：Tailwind 設定在 `theme.js`（`ctp-*` 色票），共用 CSS 與 `--ctp-*` 變數在 `theme.css`；各頁 `<style>` 只放頁面專用樣式
- 背景 Base `#eff1f5`／Mantle `#e6e9ef`；文字 Text `#4c4f69`、次要文字 Subtext1／Subtext0
- 強調色：Mauve `#8839ef`（主）、Sapphire `#209fb5`（輔）、Peach `#fe640b`（特價、警示）；按鈕漸層用 Mauve → Blue，白字對比才夠
- 淺色底上的小字不要直接用 Sapphire／Peach／Green／Yellow，改用 `ctp-*-ink` 加深色
- 卡片為白色半透明底加 Surface0 細邊框與柔和陰影

## Conventions

### Release Notes

macOS 與 Windows 版本號獨立，各自有自己的 latest version。發佈新版本時需同時更新兩個頁面：

**`releases.html`**：
1. 將目前的 latest card 內容搬到 previous releases 區塊（用 `<details>` 包裹）
2. 更新 latest card 為新版本內容
3. macOS latest card 有 `id="v{version}"`，Windows latest card 有 `id="win-v{version}"`
4. Previous releases 的 `<details>` 使用相同 id 規則
5. Previous releases 區塊 id 為 `releases-macos-prev` / `releases-windows-prev`

**`download.html`**：
1. 更新對應平台的下載連結與版本號

### Commit Messages

使用 `feat:` / `fix:` / `chore:` 前綴，英文撰寫。

## Deployment

靜態檔案直接部署到 Firebase Hosting，無需 build 步驟。域名為 `whispifyapp.com`。
