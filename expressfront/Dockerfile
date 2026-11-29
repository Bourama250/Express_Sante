# Use an official lightweight Node image
FROM node:24-alpine

# Set the working directory inside the container
WORKDIR /app

ARG REACT_APP_MAPBOX_ACCESS_TOKEN
ARG REACT_APP_GOOGLE_MAPBOX_API_KEY
ARG REACT_APP_STRIPE_PUBLISHABLE_KEY
ARG REACT_APP_STRIPE_CURRENCY=usd

ENV REACT_APP_MAPBOX_ACCESS_TOKEN=$REACT_APP_MAPBOX_ACCESS_TOKEN \
    REACT_APP_GOOGLE_MAPBOX_API_KEY=$REACT_APP_GOOGLE_MAPBOX_API_KEY \
    REACT_APP_STRIPE_PUBLISHABLE_KEY=$REACT_APP_STRIPE_PUBLISHABLE_KEY \
    REACT_APP_STRIPE_CURRENCY=$REACT_APP_STRIPE_CURRENCY

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy the rest of your app code
COPY . .

# Expose the port your app runs on
EXPOSE 3000

# Command to run your app
CMD ["npm", "start"]
