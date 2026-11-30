# NOTICE

VeroCut Studio é um trabalho derivado do **OpenReel Video**
(https://github.com/Augani/openreel-video), Copyright (c) 2024-2026 Augustus Otu e colaboradores,
licenciado sob a licença MIT. O texto completo está em [`LICENSE`](LICENSE) e foi mantido sem alterações.

Base usada: commit `a235e2d2` do repositório original (29/11/2026).

## Alterações feitas no VeroCut Studio

- **Idioma português (Brasil):** dicionário `packages/i18n/src/pt-BR.json`, registro do locale `pt-BR`
  e detecção automática para navegadores em `pt-*`.
- **Legenda automática pela Groq com a chave grátis do usuário:**
  `apps/web/src/services/groq-transcription.ts` e o modelo "Nuvem · Groq" em
  `apps/web/src/workers/whisper-models.ts`, `useAutoCaptions.ts` e `AutoCaptionPanel.tsx`.
  A chave fica só no navegador do usuário.
- **Provedores de IA com chave grátis em destaque:** Groq e Google Gemini no topo das listas
  (`services/ai-models.ts`, `components/editor/chat/AIConnectionDialog.tsx`).
- **Exportação:** antes de usar o codificador de vídeo por hardware, o app o testa com alguns quadros e
  passa para o modo automático se ele falhar ao iniciar (`packages/core/src/export/encoder-probe.ts`).
- **Visual:** logo, ícones, fundo da tela inicial e cor de destaque próprios do VeroCut.
- **Imagem Docker:** `Dockerfile`, `docker/nginx.conf` (com os cabeçalhos COOP/COEP) e `docker-compose.yml`.
- **Marca, README e workflows:** nome "VeroCut Studio", README em PT-BR e CI próprio
  (verificação e publicação da imagem). O README original está em `docs/README.openreel.md`.
