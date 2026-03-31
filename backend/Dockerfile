# ── Backend Dockerfile ─────────────────────────────────────────
FROM node:20-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy source code
COPY . .

# Expose port (will be overridden by .env)
EXPOSE 5000

# Start server
CMD ["node", "server.js"]
