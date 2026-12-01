# syntax=docker/dockerfile:1
# Dibangun dari root monorepo supaya paket workspace ikut: docker build -f apps/web/Dockerfile .
########## Stage 1: build ##########
FROM node:20-slim AS build
WORKDIR /repo

COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/
COPY packages/ui/package.json packages/ui/
COPY packages/tailwind-config/package.json packages/tailwind-config/
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --fund=false

# Konfigurasi di-inline ke bundel, jadi ia harus ada sebelum build.
ARG VITE_APP_ENV=
ARG VITE_SITE_URL=https://sigereducation.com
ENV VITE_APP_ENV=${VITE_APP_ENV} \
    VITE_SITE_URL=${VITE_SITE_URL}

COPY . .
RUN npm run build --workspace=web

########## Stage 2: runtime (nginx unprivileged, listen 8080) ##########
FROM nginxinc/nginx-unprivileged:stable-alpine

ARG GIT_SHA=dev
LABEL org.opencontainers.image.title="siger-education-web" \
      org.opencontainers.image.revision="${GIT_SHA}"

ENV TZ=Asia/Jakarta
COPY apps/web/deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/web/dist /usr/share/nginx/html

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/health || exit 1
