#!/bin/sh
set -eu
cert=/etc/nginx/certs/fullchain.pem
key=/etc/nginx/certs/privkey.pem
if [ ! -s "$cert" ] || [ ! -s "$key" ]; then
  echo "Generating a local self-signed TLS certificate. Replace it in production."
  openssl req -x509 -nodes -newkey rsa:2048 -days 30 \
    -keyout "$key" -out "$cert" \
    -subj "/CN=localhost" \
    -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
  chmod 600 "$key"
fi
