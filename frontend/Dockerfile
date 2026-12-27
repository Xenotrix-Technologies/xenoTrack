# Stage 1: Build React application
FROM node:22-alpine AS builder

WORKDIR /app

RUN apk upgrade --no-cache

COPY package*.json ./

RUN npm ci

COPY . .

# Production API URL
ARG VITE_API_BASE_URL=/api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN npm run build


# Stage 2: Serve using Nginx (non-root runtime)
FROM nginx:alpine

# Patch OS packages (busybox/ssl_client etc.) and install openssl for startup cert generation
RUN apk upgrade --no-cache && apk add --no-cache openssl

# Remove default config; use full non-root config as main nginx.conf
RUN rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/nginx.conf
COPY snippets/ /etc/nginx/snippets/
COPY 40-generate-tls-cert.sh /docker-entrypoint.d/40-generate-tls-cert.sh
RUN chmod +x /docker-entrypoint.d/40-generate-tls-cert.sh

# Copy production build
COPY --from=builder /app/dist /usr/share/nginx/html

# Prepare writable dirs for non-root nginx user
RUN mkdir -p /etc/nginx/certs /tmp/client_temp /tmp/proxy_temp /tmp/fastcgi_temp /tmp/uwsgi_temp /tmp/scgi_temp \
    && chown -R nginx:nginx /usr/share/nginx/html /etc/nginx/certs /etc/nginx/snippets /tmp/client_temp /tmp/proxy_temp /tmp/fastcgi_temp /tmp/uwsgi_temp /tmp/scgi_temp \
    && chown nginx:nginx /etc/nginx/nginx.conf /docker-entrypoint.d/40-generate-tls-cert.sh \
    && touch /tmp/nginx.pid && chown nginx:nginx /tmp/nginx.pid

USER nginx

EXPOSE 8080 8443

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=5 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
