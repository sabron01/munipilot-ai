FROM nginx:1.27-alpine
RUN apk add --no-cache openssl && mkdir -p /etc/nginx/snippets
COPY infra/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY infra/nginx/10-generate-local-certificate.sh /docker-entrypoint.d/10-generate-local-certificate.sh
RUN chmod +x /docker-entrypoint.d/10-generate-local-certificate.sh
