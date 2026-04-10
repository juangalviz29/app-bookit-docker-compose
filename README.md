# BookIt Barber

Aplicacion web full stack para gestionar citas de barberia. Incluye frontend en React servido con Nginx, backend en Spring Boot y base de datos PostgreSQL con persistencia en Docker.

## Tecnologias

- Frontend: React + Vite
- Backend: Java 17 + Spring Boot
- Base de datos: PostgreSQL
- Despliegue: Docker Compose

## Estructura

```text
proyecto alejo/
|-- docker-compose.yml
|-- docker-compose.dev.yml
|-- .env.example
|-- README.md
|-- frontend/
`-- backend/
```

## Imagenes Docker Hub

- Frontend: `juangalviz/bookit-frontend:1.0.0`
- Backend: `juangalviz/bookit-backend:1.0.0`

## Ejecucion final con un solo comando

1. Copia el archivo de variables:

```powershell
Copy-Item .env.example .env
```

2. Levanta la aplicacion:

```powershell
docker compose up -d
```

Este es el archivo principal de entrega. Usa imagenes publicadas para que en otra maquina la app funcione solo con ese comando.

## URLs

- Frontend: `http://localhost:3000`
- Backend health: `http://localhost:8080/health`
- Backend services: `http://localhost:8080/services`

## Pruebas recomendadas

```powershell
docker compose down -v
docker compose up -d --build
docker compose ps
docker compose logs
```

Verifica:

- que el frontend abra en `http://localhost:3000`
- que el backend responda en `http://localhost:8080/health`
- que se puedan listar servicios
- que se pueda crear una cita
- que se puedan listar y filtrar citas
- que se pueda marcar una cita como `DONE`
- que se pueda cancelar una cita
- que los datos persistan despues de reiniciar contenedores

## Construccion manual de imagenes

```powershell
docker build -t juangalviz/bookit-backend:1.0.0 .\backend
docker build -t juangalviz/bookit-frontend:1.0.0 --build-arg VITE_API_BASE_URL=/ .\frontend
```

## Publicacion en Docker Hub

```powershell
docker login
docker push juangalviz/bookit-backend:1.0.0
docker push juangalviz/bookit-frontend:1.0.0
```

## Compose de desarrollo con build local

Si necesitas reconstruir localmente sin depender de Docker Hub, usa:

```powershell
docker compose -f docker-compose.dev.yml up -d --build
```
