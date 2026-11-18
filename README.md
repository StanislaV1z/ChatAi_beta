# ChatAI

Aplicación web de chat en tiempo real con salas privadas y asistencia de inteligencia artificial.

## 1. ¿Cómo funciona el proyecto?

ChatAI permite a los usuarios:

- Registrarse e iniciar sesión.
- Crear y participar en salas públicas o privadas con contraseña.
- Enviar y recibir mensajes en tiempo real.
- Utilizar la IA para obtener respuestas dentro del chat.

El proyecto utiliza Node.js, Express, Socket.IO y MongoDB. Nginx balancea el tráfico entre `app1` y `app2`.

## 2. Tecnologías utilizadas

- Node.js y Express
- MongoDB y Mongoose
- Socket.IO
- EJS, HTML, CSS y JavaScript
- Docker y Docker Compose
- Nginx
- GitLab CI/CD
- Groq API

## 3. Requisitos

Antes de empezar, necesitas:

- Git
- Docker
- Docker Compose
- Una API Key de Groq.

## 4. Descargar el proyecto

```bash
git clone URL_DEL_REPOSITORIO
cd projecte-chat-ai-abp
```

## 5. Configurar el archivo `.env`

Crea un archivo `.env` en la raíz del proyecto:

```env
# MongoDB
MONGO_USER=admin
MONGO_PASS=TU_PASSWORD
MONGO_URI=mongodb://admin:TU_PASSWORD@mongo:27017/chatdb?authSource=admin

# Mongo Express
ME_USER=admin
ME_PASS=TU_PASSWORD

# API de IA
GROQ_API_KEY=TU_API_KEY

# Puertos
NGINX_PORT=8081
PORT=3000
```

Sustituye los valores de ejemplo por tus propios datos. La contraseña de MongoDB debe coincidir con la de `MONGO_URI`.

## 6. Iniciar y detener el proyecto

Construir las imágenes e iniciar todos los servicios:

```bash
docker compose up -d --build
```

Comprobar el estado de los contenedores:

```bash
docker compose ps
```

Ver los registros de la aplicación:

```bash
docker compose logs -f app1
```

Detener los contenedores:

```bash
docker compose down
```

Los datos de MongoDB se conservan en los volúmenes al detener los contenedores.

## 7. Acceso a la aplicación

- ChatAI: `http://localhost:8080`
- Mongo Express: `http://localhost:8081`

Para acceder desde otro ordenador de la misma red, sustituye `localhost` por la IP del servidor.

Mongo Express utiliza las credenciales configuradas en `ME_USER` y `ME_PASS`.

## 8. Copias de seguridad (Backup)

El proyecto incluye un servicio de Backup que utiliza `mongodump` para crear copias de seguridad de MongoDB.

Las copias se guardan en la carpeta `/backups` del contenedor. El script también elimina automáticamente las copias con más de 7 días.

Para consultar los registros:

```bash
docker compose logs -f backup
```

Para comprobar los archivos de Backup:

```bash
docker compose exec backup ls -lh /backups
```

## 9. Integración y despliegue continuo (GitLab CI/CD)

El proyecto utiliza GitLab CI/CD para ejecutar automáticamente las tareas definidas en `.gitlab-ci.yml`.

El GitLab Runner ejecuta los trabajos del pipeline cuando se realizan cambios en las ramas configuradas (`test` y `main`).

Para iniciar el Runner manualmente, si no está funcionando como servicio:

```bash
~/bin/gitlab-runner run
```

Para comprobar el resultado:

1. Accede al repositorio en GitLab.
2. Entra en **Build → Pipelines**.
3. Selecciona el último pipeline.
4. Comprueba si los trabajos han terminado correctamente.
5. Si algún trabajo falla, abre el trabajo correspondiente y revisa los registros para encontrar el error.

## 10. Estructura del proyecto

- `app/`: código principal de Node.js.
- `app/controllers/`: lógica de las operaciones.
- `app/models/`: modelos de MongoDB.
- `app/routes/`: rutas de la aplicación.
- `app/public/`: archivos JavaScript y CSS del navegador.
- `app/views/`: páginas EJS.
- `nginx/`: configuración del servidor Nginx.
- `backups/`: ubicación de las copias de seguridad, si está configurada como carpeta compartida.
- `docker-compose.yml`: configuración de los servicios Docker.
- `.gitlab-ci.yml`: configuración del pipeline de GitLab.
