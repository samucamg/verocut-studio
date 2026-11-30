# VeroCut Studio — editor de vídeo no navegador (baseado no OpenReel, MIT)
# Imagem final: nginx servindo arquivos estáticos. Todo o processamento de vídeo
# acontece no navegador do usuário; o servidor não recebe nenhum vídeo.

FROM --platform=$BUILDPLATFORM node:22-alpine AS builder
WORKDIR /app
# Memória do Node para o bundle (MB). O padrão serve para runners de 16 GB (GitHub);
# em máquinas com pouca RAM no Docker:  docker build --build-arg NODE_HEAP_MB=4608 .
ARG NODE_HEAP_MB=6144
ENV ELECTRON_SKIP_BINARY_DOWNLOAD=1 \
    PUPPETEER_SKIP_DOWNLOAD=1 \
    PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 \
    CI=true \
    NODE_OPTIONS=--max-old-space-size=${NODE_HEAP_MB}
RUN npm install -g pnpm@11.25.0

# Manifests primeiro, para aproveitar o cache de camadas do Docker.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY patches ./patches
COPY apps ./apps
COPY packages ./packages
COPY scripts ./scripts

# Só o app web e as dependências dele (o app desktop/Electron fica de fora).
RUN pnpm install --frozen-lockfile --filter "@openreel/web..."
# O typecheck (tsc) roda no CI (.github/workflows/check.yml); aqui só o bundle, para caber na memória.
RUN pnpm --filter @openreel/core build:wasm && pnpm --filter @openreel/web exec vite build

FROM nginx:1.27-alpine
LABEL org.opencontainers.image.title="VeroCut Studio" \
      org.opencontainers.image.description="Editor de vídeo grátis em português que roda no navegador. Baseado no OpenReel (MIT)." \
      org.opencontainers.image.source="https://github.com/samucamg/verocut-studio" \
      org.opencontainers.image.licenses="MIT"
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/apps/web/dist /usr/share/nginx/html
# A licença MIT exige que o aviso acompanhe as cópias.
COPY LICENSE NOTICE.md /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]
