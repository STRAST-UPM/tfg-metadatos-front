# paso 1: con la imagen oficial de node, convertimos el código de React en una web
FROM node:22-alpine AS construccion
WORKDIR /app
# primero solo las dependencias: si no cambian, docker reutiliza este paso
COPY package.json .
RUN npm install
COPY index.html vite.config.js ./
COPY src src
RUN npm run build

# paso 2: la imagen final solo lleva nginx y la web ya construida
FROM nginx:alpine
# enlaza la imagen con su repositorio de github
LABEL org.opencontainers.image.source=https://github.com/STRAST-UPM/tfg-metadatos-front
COPY --from=construccion /app/dist /usr/share/nginx/html