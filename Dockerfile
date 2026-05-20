FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json .

RUN npm install

COPY app.js .

FROM node:18-alpine AS production

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/app.js .

RUN adduser -D appuser
USER appuser

EXPOSE 3000

CMD ["node", "app.js"]
