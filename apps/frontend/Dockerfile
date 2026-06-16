FROM node:20-alpine
WORKDIR /app

ARG NEXT_PUBLIC_API_URL=https://psixo.uz/api
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

COPY package.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["node", ".next/standalone/server.js"]
