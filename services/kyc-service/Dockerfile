FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
COPY packages/common/package.json packages/common/package.json
COPY services/kyc-service/package.json services/kyc-service/package.json
RUN npm ci --ignore-scripts
FROM deps AS build
COPY tsconfig.base.json ./
COPY packages/common packages/common
COPY services/kyc-service services/kyc-service
RUN npm run build -w @roundz/kyc-service
FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/packages/common/dist ./packages/common/dist
COPY --from=build /app/packages/common/package.json ./packages/common/package.json
COPY --from=build /app/services/kyc-service/dist ./services/kyc-service/dist
COPY --from=build /app/services/kyc-service/package.json ./services/kyc-service/package.json
USER node
EXPOSE 3000
CMD ["node", "services/kyc-service/dist/index.js"]
