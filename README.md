<p align="center">
  <img src="docs/assets/brand/hero.webp" alt="VeroCut Studio — Edite vídeos grátis. Em português. No navegador. (ilustração)" width="100%"/>
</p>

<p align="center">
  <img src="docs/assets/brand/verocut-logo.svg" alt="Logo do VeroCut Studio" width="88"/>
</p>

<h1 align="center">VeroCut Studio</h1>

<p align="center"><b>Editor de vídeo grátis, em português, que roda no navegador.<br/>Sem marca d'água, sem assinatura e com legenda automática por IA usando chave grátis.</b></p>

<p align="center">
  <a href="#-instalar-em-1-comando-docker"><img src="https://img.shields.io/badge/Docker-1%20comando-7C5CFF?style=for-the-badge&logo=docker&logoColor=white" alt="Instalar com Docker"/></a>
  <img src="https://img.shields.io/badge/Idioma-Portugu%C3%AAs%20(BR)-FF3D9A?style=for-the-badge" alt="Português"/>
  <img src="https://img.shields.io/badge/Pre%C3%A7o-R%24%200-FFB547?style=for-the-badge" alt="Grátis"/>
  <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-0B0B14?style=for-the-badge" alt="MIT"/>
</p>

<p align="center">
  🇧🇷 Português · <a href="docs/README.openreel.md">🇺🇸 Original (OpenReel)</a>
</p>

---

<table>
  <tr>
    <td width="33%" align="center"><img src="docs/assets/brand/feature-legendas.webp" alt="Legenda automática por IA"/><br/><b>Legenda automática por IA</b><br/><sub>Em segundos, com a sua chave grátis da Groq, ou 100% local.</sub></td>
    <td width="33%" align="center"><img src="docs/assets/brand/feature-privacidade.webp" alt="Seus vídeos não saem do computador"/><br/><b>Seus vídeos ficam com você</b><br/><sub>Tudo é processado no navegador. Nada de upload.</sub></td>
    <td width="33%" align="center"><img src="docs/assets/brand/feature-chave-gratis.webp" alt="IA com chave grátis"/><br/><b>IA com chave grátis</b><br/><sub>Groq e Google Gemini (AI Studio), com a chave gratuita de cada serviço.</sub></td>
  </tr>
</table>

<sub>As imagens acima são ilustrações da marca. A interface real está logo abaixo.</sub>

## 🖼️ Capturas reais

**Tela inicial** (escolha o formato: vertical, horizontal ou quadrado):

<p align="center"><img src="docs/assets/screenshots/tela-inicial.webp" alt="Tela inicial real do VeroCut Studio em português" width="100%"/></p>

**Editor com a legenda automática pela Groq** (chave grátis, idioma em português por padrão):

<p align="center"><img src="docs/assets/screenshots/editor-legendas.webp" alt="Editor do VeroCut Studio com o painel de legenda automática pela Groq" width="100%"/></p>

## 🎯 Por que usar

- **Grátis de verdade:** sem marca d'água, sem plano pago e sem limite de exportação.
- **Em português:** interface em PT-BR, automática pelo navegador ou em Configurações → Idioma. Alguns rótulos herdados do original (como as abas *Captions* e *Transcript*) ainda aparecem em inglês.
- **Seus vídeos não saem do seu computador:** todo o processamento acontece no navegador (WebCodecs, WebGPU, FFmpeg WASM).
- **IA com chave GRÁTIS:**
  - **Legenda automática** em segundos com a **Groq** (Whisper large v3 turbo), usando a sua chave grátis.
  - **Assistente de IA** com **Groq** ou **Google Gemini (AI Studio)**, ambos com chave grátis.
  - Sem chave? A legenda também funciona **100% local** (o modelo Whisper é baixado uma vez para o navegador).
- **Recursos profissionais** herdados do OpenReel: linha do tempo com várias faixas, quadros-chave, correção de cor, efeitos de áudio, textos animados, formatos 9:16, 16:9 e 1:1, e muito mais.

## 🚀 Instalar em 1 comando (Docker)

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

A mesma imagem também está no GitHub Container Registry: `ghcr.io/samucamg/verocut-studio:latest` (amd64 e arm64).

> ⚠️ **Importante:** o navegador só libera os recursos de vídeo (WebCodecs, SharedArrayBuffer) em **`localhost`** ou em **HTTPS**. Se você abrir pelo IP de outra máquina (`http://192.168.x.x:8080`), o editor **não vai funcionar**. Para usar na rede ou na internet, coloque HTTPS na frente (Caddy, Traefik, Cloudflare Tunnel), ou peça a **instalação profissional** abaixo.

## 🔑 Chaves grátis (2 minutos)

| Serviço | Onde criar | Onde colar no VeroCut |
|---|---|---|
| **Groq** (legenda e assistente) | [console.groq.com/keys](https://console.groq.com/keys) | Legendas → *Speech model* → **Nuvem · Groq (chave grátis)** → colar e **Salvar**. Para o assistente: **Conectar IA → Groq** |
| **Google Gemini** (assistente) | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) | **Conectar IA → Google** |

- As chaves ficam **só no seu navegador**. Nada é enviado para servidores do VeroCut.
- Na legenda pela Groq, **o áudio do clipe selecionado é enviado à Groq** para transcrever. Para conteúdo sigiloso, use o modelo local.
- Os planos grátis têm limites por minuto e por dia definidos por cada empresa, e o plano grátis do Gemini pode usar os dados enviados para melhorar os produtos do Google. Leia os termos de cada serviço.

## 🧑‍💻 Rodar a partir do código

Requer **Node.js 22+** e **pnpm**.

```bash
git clone https://github.com/samucamg/verocut-studio.git
cd verocut-studio
pnpm install
pnpm dev          # http://localhost:5173
```

Build de produção: `pnpm build` (os arquivos vão para `apps/web/dist`).

## 🛠️ Instalação profissional

Quer o VeroCut Studio **no seu domínio, com HTTPS, sua marca e tudo configurado**? Fazemos a instalação na sua VPS, com logo e cores próprias, chaves de IA configuradas e suporte.

👉 **[tutoria.br5.com.br](https://tutoria.br5.com.br/)**

## 🙏 Créditos e licença

O VeroCut Studio é baseado no **[OpenReel Video](https://github.com/Augani/openreel-video)**, de **Augustus Otu e colaboradores**, distribuído sob a **licença MIT**. O arquivo [`LICENSE`](LICENSE) original foi mantido. Veja [`NOTICE.md`](NOTICE.md) para saber o que foi alterado.

"VeroCut Studio" não é afiliado ao OpenReel nem ao CapCut. CapCut é marca da sua respectiva dona.

## 🔗 Links

- 📺 YouTube: [@SamucaTutoriais](https://www.youtube.com/@SamucaTutoriais)
- 🌐 Portal: [tutoria.br5.com.br](https://tutoria.br5.com.br/)
- 💬 Telegram: [@samucamg](https://t.me/samucamg)

Se o VeroCut te ajudou, deixe uma ⭐!
