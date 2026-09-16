# Use the official Bun image
FROM oven/bun:latest as base
WORKDIR /usr/src/app

# Install dependencies
COPY package.json bun.lockb* ./
RUN bun install

# Copy source code
COPY . .

# Build the TypeScript code
RUN bun run build

# Use a small web server to serve the static files
# We can use Bun's built-in serve or a simple one like 'serve'
FROM oven/bun:latest
WORKDIR /usr/src/app
COPY --from=base /usr/src/app .

# Expose the port
EXPOSE 3000

# Start the server
CMD ["bun", "x", "serve", ".", "-p", "3000"]
