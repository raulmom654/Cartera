FROM nginx:alpine

# Cloud Run injects PORT (defaults to 8080 locally)
ENV PORT=8080

# Use nginx official template mechanism so ${PORT} is substituted at startup
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# Copy static PWA assets
COPY index.html styles.css app.js manifest.json sw.js /usr/share/nginx/html/
COPY icons/ /usr/share/nginx/html/icons/

EXPOSE 8080
