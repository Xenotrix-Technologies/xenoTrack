FROM node:22-alpine AS builder
WORKDIR /app

# Install OS security updates in the build layer
RUN apk upgrade --no-cache

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY . .

FROM node:22-alpine
WORKDIR /app

# Install OS security updates (busybox/ssl_client etc.) and remove npm from runtime image
# to reduce attack surface (npm toolchain packages are not needed to run the app).
RUN apk upgrade --no-cache && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

# Create a dedicated non-root user for the application
RUN addgroup -S nodejs && adduser -S -G nodejs -u 10001 appuser

# Copy only runtime artifacts
COPY --from=builder --chown=appuser:nodejs /app/package*.json ./
COPY --from=builder --chown=appuser:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:nodejs /app/src ./src
COPY --from=builder --chown=appuser:nodejs /app/scripts ./scripts

# Ensure writable upload directory owned by the non-root user
RUN mkdir -p /app/uploads && chown -R appuser:nodejs /app/uploads

USER appuser

ENV NODE_ENV=production
EXPOSE 5000

HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=5 \
  CMD node -e "fetch('http://127.0.0.1:5000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Run node directly (npm not required at runtime)
CMD ["node","src/server.js"]
