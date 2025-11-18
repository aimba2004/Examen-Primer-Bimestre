# Imagen base de Node
FROM node:18

# Crear directorio para la app
WORKDIR /usr/src/app

# Copiar package.json e instalar dependencias
COPY package*.json ./
RUN npm install --production

# Copiar todo el código
COPY . .

# Puerto expuesto
EXPOSE 8080

# Comando para iniciar la app
CMD ["node", "server.js"]
