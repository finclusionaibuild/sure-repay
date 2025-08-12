#!/bin/bash

echo "Setting up SureRepay project with npm..."

# Install dependencies in root
echo "Installing root dependencies..."
npm install

# Install dependencies in packages
echo "Installing package dependencies..."
cd packages/ui && npm install && cd ../..
cd packages/core && npm install && cd ../..
cd packages/config && npm install && cd ../..
cd packages/typescript-config && npm install && cd ../..
cd packages/eslint-config && npm install && cd ../..

# Install dependencies in apps
echo "Installing app dependencies..."
cd apps/web && npm install && cd ../..

echo "Setup complete! You can now run:"
echo "  npm run dev        # Run all apps in parallel"
echo "  npm run dev:web    # Run only the web app"
echo "  cd apps/web && npm run dev  # Run web app directly"
