#!/bin/sh
echo "window._env_ = { API_URL: \"${API_URL:-http://localhost:8000/api/v1}\" };" > /usr/share/nginx/html/config.js
exec "$@"