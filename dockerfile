FROM node:22-alpine
WORKDIR /app
COPY package.json yarn.lock* package-lock.json* ./
RUN npm install --omit=dev
COPY . .
CMD ["node", "app.js"]
