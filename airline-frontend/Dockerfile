
# Stage 1: Build the React application
FROM node:24-alpine AS build

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy frontend source code
COPY . .

# Build the React application
RUN npm run build

# Stage 2: Serve using Nginx
FROM nginx:alpine

# Copy production build files
COPY --from=build /app/dist /usr/share/nginx/html

# Expose Nginx port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
