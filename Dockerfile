# Next.js Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
ENV NEXT_PUBLIC_API_URL=http://localhost:3001
CMD ["npm", "run", "dev"]

