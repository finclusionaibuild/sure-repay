#!/bin/bash

echo "🔧 Fixing Bolt Platform Setup..."

# Remove all monorepo files
echo "📦 Removing monorepo dependencies..."
rm -rf packages/
rm -rf .turbo/
rm -f pnpm-lock.yaml
rm -f pnpm-workspace.yaml
rm -f turbo.json

# Clean node_modules
echo "🧹 Cleaning node_modules..."
rm -rf node_modules/
rm -rf apps/*/node_modules/

# Update root package.json to simple npm version
echo "📝 Updating root package.json..."
cat > package.json << 'EOF'
{
  "name": "surerepay",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "cd apps/web && npm run dev",
    "dev:web": "cd apps/web && npm run dev",
    "build": "cd apps/web && npm run build",
    "start": "cd apps/web && npm run start",
    "lint": "cd apps/web && npm run lint",
    "format": "prettier --write \"**/*.{ts,tsx,md}\"",
    "clean": "rm -rf node_modules apps/*/node_modules packages/*/node_modules"
  },
  "devDependencies": {
    "prettier": "^3.1.0"
  }
}
EOF

# Update web app package.json with compatible versions
echo "📝 Updating web app package.json..."
cat > apps/web/package.json << 'EOF'
{
  "name": "web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.0.3",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "next-auth": "4.24.5",
    "@tanstack/react-query": "4.36.1",
    "@trpc/client": "10.45.0",
    "@trpc/next": "10.45.0",
    "@trpc/react-query": "10.45.0",
    "@trpc/server": "10.45.0",
    "zod": "3.22.4",
    "lucide-react": "0.294.0",
    "date-fns": "2.30.0",
    "@radix-ui/react-alert-dialog": "1.0.5",
    "@radix-ui/react-avatar": "1.0.4",
    "@radix-ui/react-dialog": "1.0.5",
    "@radix-ui/react-dropdown-menu": "2.0.6",
    "@radix-ui/react-label": "2.0.2",
    "@radix-ui/react-select": "2.0.0",
    "@radix-ui/react-slot": "1.0.2",
    "@radix-ui/react-tabs": "1.0.4",
    "@radix-ui/react-toast": "1.1.5",
    "class-variance-authority": "0.7.0",
    "clsx": "2.0.0",
    "tailwind-merge": "2.0.0"
  },
  "devDependencies": {
    "@types/node": "20",
    "@types/react": "18",
    "@types/react-dom": "18",
    "eslint": "8",
    "eslint-config-next": "14.0.3",
    "postcss": "8",
    "tailwindcss": "3.3.0",
    "typescript": "5"
  }
}
EOF

# Install dependencies in web app with legacy peer deps
echo "📦 Installing web app dependencies..."
cd apps/web
npm install --legacy-peer-deps

echo "✅ Bolt Platform Setup Complete!"
echo "🚀 Run 'npm run dev' from the root directory to start the app"
