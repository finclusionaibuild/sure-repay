#!/bin/bash

echo "🚀 Setting up SureRepay for Bolt Platform (npm-compatible branch)..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

echo "✅ Found package.json - proceeding with setup..."

# Function to replace workspace dependencies
fix_workspace_deps() {
    local file=$1
    echo "🔧 Fixing workspace dependencies in $file..."
    
    # Create backup
    cp "$file" "$file.backup"
    
    # Replace workspace:* with file: paths
    if [[ "$file" == "package.json" ]]; then
        # Root package.json
        sed -i 's/"workspace:\*"/"file:.\/packages\/eslint-config"/g' "$file"
        sed -i 's/"workspace:\*"/"file:.\/packages\/typescript-config"/g' "$file"
    elif [[ "$file" == *"apps/web/package.json" ]]; then
        # Web app package.json
        sed -i 's/"workspace:\*"/"file:..\/..\/packages\/ui"/g' "$file"
        sed -i 's/"workspace:\*"/"file:..\/..\/packages\/core"/g' "$file"
        sed -i 's/"workspace:\*"/"file:..\/..\/packages\/config"/g' "$file"
        sed -i 's/"workspace:\*"/"file:..\/..\/packages\/typescript-config"/g' "$file"
        sed -i 's/"workspace:\*"/"file:..\/..\/packages\/eslint-config"/g' "$file"
    elif [[ "$file" == *"packages/"* ]]; then
        # Package dependencies
        sed -i 's/"workspace:\*"/"file:..\/typescript-config"/g' "$file"
        sed -i 's/"workspace:\*"/"file:..\/eslint-config"/g' "$file"
    fi
    
    echo "✅ Fixed $file"
}

# Find and fix all package.json files with workspace dependencies
echo "🔍 Searching for workspace dependencies..."
find . -name "package.json" -type f | while read file; do
    if grep -q "workspace:" "$file"; then
        fix_workspace_deps "$file"
    fi
done

echo "✅ All workspace dependencies fixed!"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install package dependencies
echo "📦 Installing package dependencies..."
cd packages/ui && npm install && cd ../..
cd packages/core && npm install && cd ../..
cd packages/config && npm install && cd ../..
cd packages/typescript-config && npm install && cd ../..
cd packages/eslint-config && npm install && cd ../..

# Install web app dependencies
echo "📦 Installing web app dependencies..."
cd apps/web && npm install && cd ../..

echo ""
echo "🎉 Setup complete! Your project is now ready to run."
echo ""
echo "📋 Available commands:"
echo "  cd apps/web && npm run dev    # Run web app directly"
echo "  npm run dev:web               # Run web app from root"
echo "  npm run build                 # Build all packages"
echo "  npm run lint                  # Lint all packages"
echo ""
echo "🌐 The web app will be available at: http://localhost:3000"
echo "📱 Borrower dashboard: http://localhost:3000/borrower"
echo ""
echo "🚀 Starting development server..."
echo ""

# Start the development server
cd apps/web && npm run dev
