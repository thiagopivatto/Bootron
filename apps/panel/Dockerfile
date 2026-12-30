FROM node:22-alpine
WORKDIR /app
RUN npm i -g pnpm@10.15.0
COPY . .
RUN pnpm install --frozen-lockfile=false && pnpm --filter @bootron/panel build
CMD ["pnpm","--filter","@bootron/panel","start"]
