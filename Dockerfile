# Stage 1: build the static site with SvelteKit (web/), reading the
# translation catalogs in i18n/.
FROM node:22-alpine AS site
WORKDIR /src/web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY i18n/ /src/i18n/
COPY web/ ./
# Pages are plain HTML (csr = false), so SvelteKit's client folder is unused.
RUN npm run build && rm -rf build/_app

# Stage 2: nginx with the private statistics collector, serving the build.
FROM nginx:stable-alpine
RUN apk add --no-cache python3
COPY deploy/statistics/nginx-statistics.conf /etc/nginx/conf.d/00-statistics.conf
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/statistics/server.py /opt/ducknap-statistics/server.py
COPY deploy/statistics/shells/ /opt/ducknap-statistics/shells/
COPY deploy/statistics/translations/ /opt/ducknap-statistics/translations/
COPY deploy/statistics/statistics.css deploy/statistics/statistics.js /opt/ducknap-statistics/
COPY deploy/statistics/40-statistics.sh /docker-entrypoint.d/40-statistics.sh
RUN chmod 755 /docker-entrypoint.d/40-statistics.sh
RUN rm -rf /usr/share/nginx/html/*
COPY --from=site /src/web/build/ /usr/share/nginx/html/
# The collector accepts only existing published document routes, never arbitrary URLs.
RUN python3 -c "import json,pathlib; r=pathlib.Path('/usr/share/nginx/html'); pathlib.Path('/opt/ducknap-statistics/routes.json').write_text(json.dumps(sorted('/'+str(p.relative_to(r)).removesuffix('index.html') for p in r.rglob('index.html'))))"
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1/robots.txt || exit 1
