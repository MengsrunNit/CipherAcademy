FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
COPY backend/package.json backend/
RUN npm ci --workspace=backend --omit=dev && mkdir data && chown node:node data
COPY backend/src/ backend/src/
COPY backend/start.mjs backend/
COPY docs/lessons/ docs/lessons/
USER node
CMD ["node", "backend/start.mjs"]
