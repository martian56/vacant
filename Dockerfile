FROM oven/bun:1.3 AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM oven/bun:1.3 AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

FROM node:24-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
RUN useradd --system --uid 1001 vacant
COPY --from=builder /app/public ./public
COPY --from=builder --chown=vacant:vacant /app/.next/standalone ./
COPY --from=builder --chown=vacant:vacant /app/.next/static ./.next/static
COPY --from=builder /app/lib/tlds.json ./lib/tlds.json
USER vacant
EXPOSE 3000
CMD ["node", "server.js"]
