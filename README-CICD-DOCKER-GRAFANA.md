# Huellitas: GitHub Pages + GitHub Actions + Docker + Grafana

## 1. Publicación automática en GitHub Pages

El workflow `.github/workflows/deploy.yml` publica el contenido de la raíz del repositorio cada vez que se hace push a `main`.

En GitHub:
1. Abre **Settings > Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions**.
3. Sube los cambios a la rama `main`.
4. Revisa **Actions** y espera que el workflow termine correctamente.

Sitio esperado: https://jhoana-montan.github.io/huellitas/

## 2. Ejecutar el entorno Docker

Requisitos: Docker Desktop instalado y funcionando.

En Windows, abre CMD dentro de la carpeta del proyecto y ejecuta:

```cmd
copy .env.example .env
notepad .env
```

Cambia `GRAFANA_ADMIN_PASSWORD` por una contraseña propia, guarda y cierra.

Después ejecuta:

```cmd
docker compose config
docker compose up -d --build
docker compose ps
```

Servicios:
- Web local: http://localhost:8080
- Grafana: http://localhost:3000
- Prometheus: http://localhost:9090
- Blackbox Exporter: http://localhost:9115

Usuario inicial de Grafana: `admin`. La contraseña es la definida en `.env`.

## 3. Métricas

Prometheus consulta Blackbox Exporter cada 15 segundos. Se comprueba:
- La página pública de GitHub Pages.
- La copia local servida por Nginx en Docker.
- Disponibilidad HTTP (`probe_success`).
- Tiempo de respuesta (`probe_duration_seconds`).
- Código HTTP (`probe_http_status_code`).

Grafana tiene configurado automáticamente Prometheus como fuente de datos y carga el dashboard **Huellitas - Monitorización web**.

Nota: GitHub Pages aloja la versión pública. Docker Compose ejecuta una copia local de la web y los servicios de monitorización; Docker no se ejecuta dentro de GitHub Pages.

## 4. Comandos útiles

```cmd
docker compose logs -f
docker compose logs -f grafana
docker compose down
docker compose up -d
```

Para detener los contenedores sin borrar los datos persistentes:

```cmd
docker compose down
```

## 5. Evidencias para la práctica

Guardar capturas de:
1. GitHub Actions con el workflow en verde.
2. Página pública de Huellitas.
3. `docker compose ps` mostrando los servicios activos.
4. Grafana mostrando el dashboard.
5. Prometheus con `probe_success` y `probe_duration_seconds`.
