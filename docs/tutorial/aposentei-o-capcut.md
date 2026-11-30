<p align="center"><img src="../assets/brand/thumb-aposentei-capcut.webp" alt="Aposentei o CapCut: R$ 0" width="100%"/></p>

# Aposentei o CapCut: editor de vídeo grátis, em português, com legenda automática

Neste tutorial você instala o **VeroCut Studio** (editor de vídeo open source que roda no navegador) e faz um vídeo vertical com **legenda automática por IA**, sem pagar nada.

**Tempo:** cerca de 10 minutos. **Custo:** R$ 0.

---

## 1. Instalar (1 comando)

Você precisa do **Docker Desktop** (Windows/Mac) ou do Docker (Linux).

```bash
docker run -d --name verocut -p 8080:80 --restart unless-stopped samucamg/verocut-studio:latest
```

Abra **http://localhost:8080** no **Chrome** ou no **Edge**. A interface já abre em português.

> ⚠️ Use `localhost` (no próprio PC) ou um endereço **HTTPS**. Abrir pelo IP de outra máquina (`http://192.168.x.x`) não funciona, porque o navegador bloqueia os recursos de vídeo fora de um contexto seguro.

## 2. Criar a chave grátis da Groq (legenda em segundos)

<p align="center"><img src="../assets/brand/feature-chave-gratis.webp" alt="Chave grátis" width="70%"/></p>

1. Entre em **[console.groq.com/keys](https://console.groq.com/keys)** e faça login (dá para usar a conta Google).
2. Clique em **Create API Key**, dê um nome (ex.: `verocut`) e copie a chave (começa com `gsk_`).
3. Pronto. O plano gratuito da Groq tem limites de uso por minuto e por dia.

**Opcional, para o assistente de IA:** crie também uma chave grátis do Gemini em **[aistudio.google.com/apikey](https://aistudio.google.com/apikey)**.

## 3. Primeiro vídeo vertical

1. Na tela inicial, clique em **Vertical (TikTok, Reels, Shorts)**.
2. Arraste o seu vídeo para a área de mídia e depois para a **linha do tempo**.
3. Corte com a **Ferramenta Lâmina (B)** e apague os trechos que não quer.

## 4. Legenda automática

<p align="center"><img src="../assets/brand/feature-legendas.webp" alt="Legenda automática" width="70%"/></p>

1. Clique no clipe na linha do tempo e abra **Texto e legendas → Captions**.
2. Em **Modelo de fala**, escolha **Nuvem · Groq (chave grátis)**.
3. Cole a sua chave `gsk_…` e clique em **Salvar**.
4. Confira se o idioma está em **Português** (ele já vem assim quando o navegador está em português) e clique em **Transcrever clipe selecionado**.
5. Escolha o estilo (ex.: **Pop words**, palavra por palavra) e clique em **Adicionar … como texto editável**.

**Sem chave?** Escolha **Preciso · Large V3 Turbo**. O modelo (cerca de 760 MB) é baixado uma vez e tudo roda no seu PC.

## 5. Exportar sem marca d'água

Clique em **Exportar**, escolha **1080p** e o formato **MP4**. O vídeo sai sem marca d'água.

<p align="center"><img src="../assets/brand/feature-privacidade.webp" alt="Seus vídeos ficam com você" width="70%"/></p>

## Privacidade

- O vídeo **nunca sai do seu computador**: a edição acontece no navegador.
- A chave da Groq/Gemini fica **só no seu navegador**.
- Na legenda pela Groq, **apenas o áudio do clipe selecionado** é enviado à Groq para transcrever. Para conteúdo sigiloso, use o modelo local.

## Quer no seu domínio, com HTTPS e a sua marca?

Fazemos a **instalação profissional**: na sua VPS, com domínio próprio, HTTPS, logo e cores da sua marca e as chaves de IA configuradas.

👉 **[tutoria.br5.com.br](https://tutoria.br5.com.br/)**

---

<sub>VeroCut Studio é baseado no OpenReel Video (licença MIT). CapCut é marca da sua respectiva dona; o VeroCut não é afiliado a ela.</sub>
