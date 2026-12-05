<div align="center">

# 🎬 VeroCut Studio — Professional Browser & Desktop Video Editor

<p align="center">
  <img src="assets/brand/banner-hero.webp" alt="VeroCut Studio Banner" width="100%">
</p>

[![WebCodecs + WebGPU](https://img.shields.io/badge/Engine-WebCodecs_%2B_WebGPU-00E5FF?style=for-the-badge&logo=googlechrome&logoColor=00E5FF)](https://samucamg.github.io/verocut-studio/)
[![Free AI](https://img.shields.io/badge/AI-Groq_Whisper_%2B_Gemini-8B5CF6?style=for-the-badge&logo=openai&logoColor=8B5CF6)](https://samucamg.github.io/verocut-studio/)
[![Docker 1 Command](https://img.shields.io/badge/Docker-1_Command-10B981?style=for-the-badge&logo=docker&logoColor=10B981)](#-install-in-1-command-docker)
[![Portuguese BR](https://img.shields.io/badge/Language-Portuguese_(BR)-F59E0B?style=for-the-badge)](README.md)
[![MIT License](https://img.shields.io/badge/License-MIT_%C2%B7_Free-E11D48?style=for-the-badge)](LICENSE)

[🇧🇷 Português](README.md) · [🇺🇸 English](README-en.md) · [📄 Original (OpenReel)](docs/README.openreel.md)

[🚀 **Try Live Interactive Simulator**](https://samucamg.github.io/verocut-studio/) &nbsp;·&nbsp; [🛠️ Professional VPS Installation](https://tutoria.br5.com.br/) &nbsp;·&nbsp; [📺 YouTube (@SamucaTutoriais)](https://www.youtube.com/@SamucaTutoriais)

</div>

---

## 🚀 What is VeroCut Studio?

**VeroCut Studio** is a free video, audio, and image editor in **Portuguese (BR)** that runs **100% in your browser** (powered by **WebCodecs**, **WebGPU**, and **FFmpeg WASM**) or as a **Desktop app (Electron)** — with no watermarks, no subscriptions, and no export limits.

Your media files never leave your computer during local editing. VeroCut Studio also includes **AI auto-captions** in seconds using your free **Groq (Whisper large v3 turbo)** API key or **100% offline in the browser**, plus an AI assistant powered by **Groq** or **Google Gemini (AI Studio)**.

> ✨ **Want to test the interactive timeline, smart cuts, AI captions, and parallel render?** Visit the [Live Interactive Simulator on GitHub Pages](https://samucamg.github.io/verocut-studio/).

---

## 🏛️ Architecture & Workspace Flow

Built as a `pnpm` monorepo (`apps/*` and `packages/*`), VeroCut Studio combines native decoding, browser GPU acceleration, and a modular audio/video pipeline.

<p align="center">
  <img src="assets/sims/workspace-flow.svg" alt="VeroCut Studio Workspace Flow" width="100%">
</p>

| Component | Technical Description | Highlights |
| :--- | :--- | :--- |
| **Web Editor (`apps/web`)** | React/Vite interface with local processing via **WebCodecs**, **WebGPU**, and **FFmpeg WASM**. | Zero-upload local editing, 9:16, 16:9, and 1:1 presets |
| **Desktop App (`apps/desktop`)** | **Electron** build with native decoding and export offload. | Maximum local performance and direct disk access |
| **Core & Packages (`packages/*`)** | `core`, `ui`, `collab`, `agent`, `fxpkg`, `i18n`, `creation-core`, and **VST3/plughost** support. | Multi-track timeline, keyframing, color grading, pro audio |

---

## ✂️ Multi-Track Timeline & Smart Cuts

Edit with frame-level precision across multiple video, audio, and caption tracks, featuring **automatic silence removal**, ripple delete, keyframes, color grading, and **LUFS (ITU-R BS.1770)** audio normalization.

<p align="center">
  <img src="assets/brand/ai-timeline.webp" alt="VeroCut Studio AI Timeline" width="100%">
</p>
<p align="center">
  <img src="assets/sims/timeline-editor.svg" alt="Multi-Track Timeline Simulation" width="100%">
</p>
<p align="center">
  <img src="assets/sims/smart-cuts.svg" alt="Smart Cuts and Silence Removal" width="100%">
</p>

---

## ⚡ Parallel Render Pipeline & Smart Render

Export your projects with **Smart Render** (intelligent passthrough for untouched segments), **parallel chunk export**, native decoding, and dedicated mastered audio export (`M4A` / `WAV`).

<p align="center">
  <img src="assets/brand/render-engine.webp" alt="VeroCut Studio Render Engine" width="100%">
</p>
<p align="center">
  <img src="assets/sims/render-pipeline.svg" alt="Parallel Render Pipeline" width="100%">
</p>

---

## 🖼️ Real Interface Screenshots

Explore the real VeroCut Studio interface:

<p align="center">
  <img src="docs/assets/screenshots/tela-inicial.webp" alt="VeroCut Studio real welcome screen" width="48%">
  <img src="docs/assets/screenshots/editor-legendas.webp" alt="VeroCut Studio editor with Groq auto-captions" width="48%">
</p>

---

## 🚀 Install in 1 Command (Docker)

```bash
docker run -d --name verocut -p 8080:80 --restart unless-stopped samucamg/verocut-studio:latest
```

Open **http://localhost:8080** in **Chrome** or **Edge**.

To update:

```bash
docker pull samucamg/verocut-studio:latest
docker rm -f verocut
# and run the install command again
```

A ready-to-use [`docker-compose.yml`](docker-compose.yml) is also included (`docker compose up -d`), and the image is available on GitHub Container Registry: `ghcr.io/samucamg/verocut-studio:latest` (`amd64` & `arm64`).

> ⚠️ **Important:** Browsers only enable advanced video APIs (`WebCodecs`, `SharedArrayBuffer`) on **`localhost`** or **HTTPS**. For network or internet access, put HTTPS in front (Caddy, Traefik, Cloudflare Tunnel).

---

## 🔑 Free AI Keys (2 Minutes)

| Service | Where to create | Where to paste in VeroCut |
| :--- | :--- | :--- |
| **Groq** (captions & assistant) | [console.groq.com/keys](https://console.groq.com/keys) | Captions → *Speech model* → **Cloud · Groq (free key)** → paste and **Save**. For assistant: **Connect AI → Groq** |
| **Google Gemini** (assistant) | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) | **Connect AI → Google** |

- Keys are **stored locally in your browser only**. Nothing is sent to VeroCut servers.
- No key? Auto-captions also work **100% locally** in the browser (the Whisper model is downloaded once).

---

## 🧑‍💻 Run from Source

Requires **Node.js 22+** and **pnpm**:

```bash
git clone https://github.com/samucamg/verocut-studio.git
cd verocut-studio
pnpm install
pnpm dev          # http://localhost:5173
```

Production build (WASM + Web):

```bash
pnpm build        # output in apps/web/dist
```

---

## 🛠️ Professional Installation & Credits

Want VeroCut Studio **on your own domain, with HTTPS, custom branding, and full setup**? We deploy it on your VPS with your logo, colors, AI keys, and support: 👉 **[tutoria.br5.com.br](https://tutoria.br5.com.br/)**

- **Based on:** [OpenReel Video](https://github.com/Augani/openreel-video) by Augustus Otu and contributors, under the **MIT License** ([`LICENSE`](LICENSE) · [`NOTICE.md`](NOTICE.md)).
- **Disclaimer:** "VeroCut Studio" is not affiliated with OpenReel or CapCut.
- **Links:** [📺 YouTube (@SamucaTutoriais)](https://www.youtube.com/@SamucaTutoriais) · [🌐 Portal (tutoria.br5.com.br)](https://tutoria.br5.com.br/) · [💬 Telegram (@samucamg)](https://t.me/samucamg)

If VeroCut Studio helped you, leave a ⭐!
