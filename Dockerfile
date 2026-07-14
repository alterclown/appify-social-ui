FROM node:20-alpine

WORKDIR /app

# Copy package management configurations
COPY package.json package-lock.json* ./

# Install project dependencies
RUN npm install

# Copy all project workspace source files
COPY . .

EXPOSE 5173

# Run Vite development server, explicitly mapping host internal bindings
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]