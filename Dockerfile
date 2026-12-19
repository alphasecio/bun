FROM oven/bun:1.4.5-slim

WORKDIR /app
ENV NODE_ENV=production

COPY package.json index.ts ./
COPY views ./views
COPY public ./public

USER bun
EXPOSE 3000
CMD ["bun", "index.ts"]
