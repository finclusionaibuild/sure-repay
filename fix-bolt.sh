#!/bin/bash

echo "Fixing SureRepay for bolt platform..."

# Function to replace workspace dependencies
replace_workspace_deps() {
    local file=$1
    echo "Fixing $file..."
    
    # Replace workspace:* with file: paths
    sed -i 's/"workspace:\*"/"file:.\/packages\/ui"/g' "$file"
    sed -i 's/"workspace:\*"/"file:.\/packages\/core"/g' "$file"
    sed -i 's/"workspace:\*"/"file:.\/packages\/config"/g' "$file"
    sed -i 's/"workspace:\*"/"file:.\/packages\/typescript-config"/g' "$file"
    sed -i 's/"workspace:\*"/"file:.\/packages\/eslint-config"/g' "$file"
    
    # Fix specific paths for different directories
    if [[ "$file" == *"apps/web"* ]]; then
        sed -i 's/"file:.\/packages\/ui"/"file:..\/..\/packages\/ui"/g' "$file"
        sed -i 's/"file:.\/packages\/core"/"file:..\/..\/packages\/core"/g' "$file"
        sed -i 's/"file:.\/packages\/config"/"file:..\/..\/packages\/config"/g' "$file"
        sed -i 's/"file:.\/packages\/typescript-config"/"file:..\/..\/packages\/typescript-config"/g' "$file"
        sed -i 's/"file:.\/packages\/eslint-config"/"file:..\/..\/packages\/eslint-config"/g' "$file"
    elif [[ "$file" == *"packages/"* ]]; then
        sed -i 's/"file:.\/packages\/typescript-config"/"file:..\/typescript-config"/g' "$file"
        sed -i 's/"file:.\/packages\/eslint-config"/"file:..\/eslint-config"/g' "$file"
    fi
}

# Find and fix all package.json files
find . -name "package.json" -type f | while read file; do
    if grep -q "workspace:" "$file"; then
        replace_workspace_deps "$file"
    fi
done

echo "Workspace dependencies fixed!"

# Install dependencies
echo "Installing dependencies..."
npm install

# Install in packages
echo "Installing package dependencies..."
cd packages/ui && npm install && cd ../..
cd packages/core && npm install && cd ../..
cd packages/config && npm install && cd ../..
cd packages/typescript-config && npm install && cd ../..
cd packages/eslint-config && npm install && cd ../..

# Install in web app
echo "Installing web app dependencies..."
cd apps/web && npm install && cd ../..

echo "Setup complete! You can now run:"
echo "  cd apps/web && npm run dev  # Run web app directly"
echo "  npm run dev:web             # Run web app from root"
