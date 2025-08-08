ARG NODE_VERSION=18
FROM node:${NODE_VERSION}-bullseye-slim
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
