<div align="center">

# 🎬 VeroCut Studio — Editor de Vídeo Profissional no Navegador & Desktop

<p align="center">
  <img src="assets/brand/banner-hero.webp" alt="VeroCut Studio Banner" width="100%">
</p>

[![WebCodecs + WebGPU](https://img.shields.io/badge/Engine-WebCodecs_%2B_WebGPU-00E5FF?style=for-the-badge&logo=googlechrome&logoColor=00E5FF)](https://samucamg.github.io/verocut-studio/)
[![IA Grátis](https://img.shields.io/badge/IA-Groq_Whisper_%2B_Gemini-8B5CF6?style=for-the-badge&logo=openai&logoColor=8B5CF6)](https://samucamg.github.io/verocut-studio/)
[![Docker 1 Comando](https://img.shields.io/badge/Docker-1_Comando-10B981?style=for-the-badge&logo=docker&logoColor=10B981)](#-instalar-em-1-comando-docker)
[![Português BR](https://img.shields.io/badge/Idioma-Portugu%C3%AAs_(BR)-F59E0B?style=for-the-badge)](README.md)
[![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT_%C2%B7_R%24_0-E11D48?style=for-the-badge)](LICENSE)

[🇧🇷 Português](README.md) · [🇺🇸 English](README-en.md) · [📄 Original (OpenReel)](docs/README.openreel.md)

[🚀 **Testar Simulador Interativo ao Vivo**](https://samucamg.github.io/verocut-studio/) &nbsp;·&nbsp; [🛠️ Instalação Profissional na sua VPS](https://tutoria.br5.com.br/) &nbsp;·&nbsp; [📺 Canal Samuca Tutoriais](https://www.youtube.com/@SamucaTutoriais)

</div>

---

## 🚀 O que é o VeroCut Studio?

O **VeroCut Studio** é um editor de vídeo, áudio e imagem gratuito, em **Português (BR)**, que roda **100% no navegador** (via **WebCodecs**, **WebGPU** e **FFmpeg WASM**) ou como **aplicativo Desktop (Electron)** — sem marca d'água, sem assinatura e sem limite de exportação.

Seus arquivos nunca saem do computador durante a edição local. Além disso, o VeroCut Studio integra **legenda automática por IA** em segundos usando sua chave gratuita da **Groq (Whisper large v3 turbo)** ou **100% offline no navegador**, além de assistente inteligente com **Groq** ou **Google Gemini (AI Studio)**.

> ✨ **Quer testar a timeline, cortes inteligentes, legendas IA e renderização paralela na prática?** Acesse o [Simulador Interativo ao Vivo no GitHub Pages](https://samucamg.github.io/verocut-studio/).

---

## 🏛️ Arquitetura & Fluxo do Workspace

Construído como um monorepo `pnpm` (`apps/*` e `packages/*`), o VeroCut Studio combina decodificação nativa, aceleração por GPU no navegador e pipeline modular de áudio e vídeo.

<p align="center">
  <img src="assets/sims/workspace-flow.svg" alt="Fluxo do Workspace VeroCut Studio" width="100%">
</p>

| Componente | Descrição Técnica | Destaques |
| :--- | :--- | :--- |
| **Editor Web (`apps/web`)** | Interface React/Vite com processamento local via **WebCodecs**, **WebGPU** e **FFmpeg WASM**. | Zero upload para edição, formatos 9:16, 16:9 e 1:1 |
| **App Desktop (`apps/desktop`)** | Empacotamento **Electron** com decodificação nativa e offload de exportação. | Máxima performance local e acesso a disco |
| **Motor & Pacotes (`packages/*`)** | `core`, `ui`, `collab`, `agent`, `fxpkg`, `i18n`, `creation-core` e suporte a plugins **VST3/plughost**. | Timeline multifaixa, keyframing, cor e áudio pro |

---

## ✂️ Timeline Multifaixa & Cortes Inteligentes

Edite com precisão de quadros em múltiplas faixas de vídeo, áudio e legendas, com **remoção automática de silêncios**, *ripple delete*, quadros-chave (*keyframes*), correção de cor e efeitos de áudio com normalização **LUFS (ITU-R BS.1770)**.

<p align="center">
  <img src="assets/brand/ai-timeline.webp" alt="Timeline e Inteligência Artificial no VeroCut Studio" width="100%">
</p>
<p align="center">
  <img src="assets/sims/timeline-editor.svg" alt="Simulação da Timeline Multifaixa" width="100%">
</p>
<p align="center">
  <img src="assets/sims/smart-cuts.svg" alt="Cortes Inteligentes e Remoção de Silêncio" width="100%">
</p>

---

## ⚡ Pipeline de Renderização Paralela & Smart Render

Exporte seus projetos com **Smart Render** (passthrough inteligente em trechos sem alteração), **exportação paralela por chunks**, decodificação nativa e exportação dedicada de áudio masterizado (`M4A` / `WAV`).

<p align="center">
  <img src="assets/brand/render-engine.webp" alt="Motor de Renderização VeroCut Studio" width="100%">
</p>
<p align="center">
  <img src="assets/sims/render-pipeline.svg" alt="Pipeline de Renderização Paralela" width="100%">
</p>

---

## 🖼️ Capturas Reais da Interface

Conheça a interface real do VeroCut Studio em Português (BR):

<p align="center">
  <img src="docs/assets/screenshots/tela-inicial.webp" alt="Tela inicial real do VeroCut Studio em português" width="48%">
  <img src="docs/assets/screenshots/editor-legendas.webp" alt="Editor do VeroCut Studio com legenda automática pela Groq" width="48%">
</p>

---

## 🚀 Instalar em 1 Comando (Docker)

```bash
docker run -d --name verocut -p 8080:80 --restart unless-stopped samucamg/verocut-studio:latest
```

Abra **http://localhost:8080** no **Chrome** ou no **Edge**.

Para atualizar:

```bash
docker pull samucamg/verocut-studio:latest
docker rm -f verocut
# e rode o comando de instalação de novo
```

Também há um [`docker-compose.yml`](docker-compose.yml) pronto (`docker compose up -d`).  
A mesma imagem também está no GitHub Container Registry: `ghcr.io/samucamg/verocut-studio:latest` (`amd64` e `arm64`).

> ⚠️ **Importante:** o navegador só libera os recursos avançados de vídeo (`WebCodecs`, `SharedArrayBuffer`) em **`localhost`** ou em **HTTPS**. Para usar na rede ou na internet, coloque HTTPS na frente (Caddy, Traefik, Cloudflare Tunnel), ou solicite a **instalação profissional**.

---

## 🔑 Chaves Grátis de IA (2 Minutos)

| Serviço | Onde criar | Onde colar no VeroCut |
| :--- | :--- | :--- |
| **Groq** (legenda e assistente) | [console.groq.com/keys](https://console.groq.com/keys) | Legendas → *Speech model* → **Nuvem · Groq (chave grátis)** → colar e **Salvar**. Para o assistente: **Conectar IA → Groq** |
| **Google Gemini** (assistente) | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) | **Conectar IA → Google** |

- As chaves ficam **salvas apenas no seu navegador**. Nada é enviado para servidores do VeroCut.
- Sem chave? A legenda automática também funciona **100% local** no navegador (o modelo Whisper é baixado uma única vez).

---

## 🧑‍💻 Rodar a Partir do Código-Fonte

Requer **Node.js 22+** e **pnpm**:

```bash
git clone https://github.com/samucamg/verocut-studio.git
cd verocut-studio
pnpm install
pnpm dev          # http://localhost:5173
```

Build de produção (WASM + Web):

```bash
pnpm build        # arquivos gerados em apps/web/dist
```

---

## 🛠️ Instalação Profissional & Créditos

Quer o VeroCut Studio **no seu domínio, com HTTPS, sua marca e tudo configurado**? Fazemos a instalação na sua VPS, com logo e cores próprias, chaves de IA configuradas e suporte: 👉 **[tutoria.br5.com.br](https://tutoria.br5.com.br/)**

- **Baseado no:** [OpenReel Video](https://github.com/Augani/openreel-video), de Augustus Otu e colaboradores, sob **licença MIT** ([`LICENSE`](LICENSE) · [`NOTICE.md`](NOTICE.md)).
- **Aviso:** "VeroCut Studio" não é afiliado ao OpenReel nem ao CapCut.
- **Links:** [📺 YouTube (@SamucaTutoriais)](https://www.youtube.com/@SamucaTutoriais) · [🌐 Portal (tutoria.br5.com.br)](https://tutoria.br5.com.br/) · [💬 Telegram (@samucamg)](https://t.me/samucamg)

Se o VeroCut Studio te ajudou, deixe uma ⭐!
