FROM node:22-bookworm-slim
WORKDIR /workspace
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/contracts/package.json packages/contracts/package.json
COPY packages/i18n/package.json packages/i18n/package.json
COPY packages/config/package.json packages/config/package.json
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm --filter @pm/contracts build && pnpm --filter @pm/i18n build && pnpm --filter @pm/api build
WORKDIR /workspace/apps/api
EXPOSE 3001
CMD ["pnpm", "start:prod"]
