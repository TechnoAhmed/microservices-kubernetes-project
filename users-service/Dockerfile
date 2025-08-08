ARG NODE_VERSION=18
FROM node:${NODE_VERSION}-bullseye-slim
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --production
COPY . .
EXPOSE 8080
CMD ["node", "index.js"]