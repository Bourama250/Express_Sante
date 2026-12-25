FROM node:24-alpine AS builder

WORKDIR /app

ARG REACT_APP_MAPBOX_ACCESS_TOKEN=""
ARG REACT_APP_GOOGLE_MAPBOX_API_KEY=""
ARG REACT_APP_STRIPE_PUBLISHABLE_KEY=""
ARG REACT_APP_STRIPE_CURRENCY="usd"

ENV REACT_APP_MAPBOX_ACCESS_TOKEN=$REACT_APP_MAPBOX_ACCESS_TOKEN \
    REACT_APP_GOOGLE_MAPBOX_API_KEY=$REACT_APP_GOOGLE_MAPBOX_API_KEY \
    REACT_APP_STRIPE_PUBLISHABLE_KEY=$REACT_APP_STRIPE_PUBLISHABLE_KEY \
    REACT_APP_STRIPE_CURRENCY=$REACT_APP_STRIPE_CURRENCY

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/build /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget --quiet --spider http://127.0.0.1/ || exit 1
