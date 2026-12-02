# LP Anjos & Le Creuset — imagem de produção (Next.js standalone).
# Easypanel: App > Source (GitHub ou upload) > Build: Dockerfile. Porta do serviço: 3000.

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# 1) Dependências
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# 2) Build
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Domínio público da LP (ex.: https://parceria.anjos.com.br). No Easypanel: Build Args > SITE_URL.
ARG SITE_URL=http://localhost:3000
ENV SITE_URL=$SITE_URL
# Google Ads (gtag.js) — embutido no JS no build. No Easypanel: Build Args > NEXT_PUBLIC_GOOGLE_ADS_ID.
ARG NEXT_PUBLIC_GOOGLE_ADS_ID=AW-529378621
ENV NEXT_PUBLIC_GOOGLE_ADS_ID=$NEXT_PUBLIC_GOOGLE_ADS_ID
# Rótulo da conversão "visita" (parte depois da barra em send_to: 'AW-.../RÓTULO').
ARG NEXT_PUBLIC_GOOGLE_ADS_VISIT_LABEL=
ENV NEXT_PUBLIC_GOOGLE_ADS_VISIT_LABEL=$NEXT_PUBLIC_GOOGLE_ADS_VISIT_LABEL
RUN npm run build

# 3) Runtime enxuto
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT:-3000}/" >/dev/null || exit 1

CMD ["node", "server.js"]
