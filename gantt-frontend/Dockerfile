# Stage 1: Build Stage - Use Node.js 18-alpine for building the React application
FROM node:18-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json for dependency installation
COPY package*.json ./
RUN npm install

# Copy the entire frontend source code
COPY . .

# Build the React project (output usually goes to a 'build' folder)
RUN npm run build

# Stage 2: Serve with Nginx - Use a lightweight Nginx image
FROM nginx:alpine

# Copy the built React application files from the 'builder' stage to Nginx's default web server directory
COPY --from=builder /app/build /usr/share/nginx/html

# Optional: If you have a custom Nginx configuration file, uncomment and copy it.
# Make sure your custom nginx.conf is in the root of your 'gantt-chart-project' folder.
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80, which Nginx listens on for HTTP requests
EXPOSE 80

# Command to start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]