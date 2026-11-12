# Node Inicial

Para crear la estructura inical de Node se utiliza el gestor de paquetes NPM `npm init`. Pero en nuestro caso ya daremos le proyecto con los archivos minimos necesarios (pachage.json i app.js).

## 1. Arrancar y detener Docker

### Construir y arrancar en segundo plano
docker compose up -d --build

### Ver estado de los contenedores
docker compose ps

### Ver logs de la aplicación (app1 / app2)
docker compose logs -f app1

### Detener contenedores (conservando datos de MongoDB)
docker compose down

## 2. Configuración inicial

Crea un archivo `.env` en la raíz del proyecto (no se sube a Git):

```env
# MongoDB
MONGO_USER=admin
MONGO_PASS=admin123
MONGO_URI=mongodb://admin:admin123@mongo:27017/chatdb?authSource=admin

# Mongo Express
ME_USER=admin
ME_PASS=admin123

# API Chatgpt
GROQ_API_KEY=api_chat
NGINX_PORT=8081
PORT=3000
```

### Acceso:

 - Local: http://localhost:8080 / 8081 (user/server)

 - Red local: http://ip_servidor:8080 / 8081 (user/server)

## 3. Despliegue automático (GitLab Runner)

Al hacer push o Merge Request a test o main, GitLab ejecuta .gitlab-ci.yml y despliega los cambios automáticamente

```bash
~/bin/gitlab-runner run
```