FROM node:22-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the frontend source code
COPY . .

# Expose Vite's default dev server port
EXPOSE 5173

# Run Vite and force it to expose the port outside the container
CMD ["npm", "run", "dev", "--", "--host"]