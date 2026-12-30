FROM node:22-alpine
WORKDIR /app
RUN npm i -g pnpm@10.15.0
COPY . .
RUN pnpm install --frozen-lockfile=false && pnpm --filter @bootron/core build && pnpm --filter @bootron/api build
CMD ["node","apps/api/dist/index.js"]
