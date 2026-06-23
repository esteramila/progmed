# Use an official node.js runtime as a parent image
FROM node:22-alpine

# FIX: Install OpenSSL so Prisma can run on Alpine
RUN apk update && apk add --no-cache openssl

# Set the working directory in the container
WORKDIR /app

# Copy the package.json and the package-lock.json files to the container
COPY package*.json .

# Install the dependencies
RUN npm install

COPY prisma ./prisma/
RUN npx prisma generate

# Copy the rest of the application code
COPY . .

# Expose the port that the app runs on 
EXPOSE 5003

# Define the command to run your application
CMD ["node", "./src/server.js"]