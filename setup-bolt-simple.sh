#!/bin/bash

echo "🚀 Setting up SureRepay for Bolt Platform (Simple Version)..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

echo "✅ Found package.json - proceeding with setup..."

# Remove any existing node_modules
echo "🧹 Cleaning existing node_modules..."
rm -rf node_modules apps/web/node_modules

# Install web app dependencies only
echo "📦 Installing web app dependencies..."
cd apps/web
npm install

echo ""
echo "🎉 Setup complete! Your project is now ready to run."
echo ""
echo "📋 Available commands:"
echo "  cd apps/web && npm run dev    # Run web app directly"
echo "  npm run dev                   # Run web app from root"
echo ""
echo "🌐 The web app will be available at: http://localhost:3000"
echo "📱 Borrower dashboard: http://localhost:3000/borrower"
echo ""
echo "🚀 Starting development server..."
echo ""

# Start the development server
npm run dev
