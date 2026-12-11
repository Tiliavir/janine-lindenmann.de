# Preview image: serves the pre-built site from public/ (see .github/workflows/preview.yml).
FROM nginxinc/nginx-unprivileged:1.29-alpine-slim
LABEL org.opencontainers.image.source=https://github.com/Tiliavir/janine-lindenmann.de
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY public/ /usr/share/nginx/html/
USER 101
