FROM nginx:1.27-alpine
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY index.html manifest.json sw.js icon-192.png icon-512.png /usr/share/nginx/html/
EXPOSE 80
