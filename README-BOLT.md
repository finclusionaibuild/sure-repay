# SureRepay - Bolt Platform Setup Guide

This is the **npm-compatible** branch of SureRepay, specifically designed to work on platforms like Bolt that don't support pnpm workspaces.

## 🚀 Quick Start for Bolt Platform

### **Option 1: Automatic Setup (Recommended)**
```bash
# Make the setup script executable
chmod +x setup-bolt.sh

# Run the setup script
./setup-bolt.sh
```

The setup script will:
- ✅ Fix all workspace dependencies automatically
- ✅ Install all dependencies in the correct order
- ✅ Start the development server automatically

### **Option 2: Manual Setup**
```bash
# 1. Install root dependencies
npm install

# 2. Install package dependencies
cd packages/ui && npm install && cd ../..
cd packages/core && npm install && cd ../..
cd packages/config && npm install && cd ../..
cd packages/typescript-config && npm install && cd ../..
cd packages/eslint-config && npm install && cd ../..

# 3. Install web app dependencies
cd apps/web && npm install && cd ../..

# 4. Start the development server
cd apps/web && npm run dev
```

## 📋 Available Commands

### **Development**
```bash
# Run web app directly
cd apps/web && npm run dev

# Run web app from root
npm run dev:web

# Run all apps in parallel (if turbo is available)
npm run dev
```

### **Build & Lint**
```bash
# Build all packages
npm run build

# Lint all packages
npm run lint

# Format code
npm run format
```

## 🌐 Application URLs

- **Main App**: http://localhost:3000
- **Borrower Dashboard**: http://localhost:3000/borrower
- **Sign In**: http://localhost:3000/auth/signin
- **Demo**: http://localhost:3000/demo

## 🔐 Demo Access

Use these pre-configured demo accounts:

```
Borrower:    borrower@demo.com    / demo123
Lender:      lender@demo.com      / demo123  
Guarantor:   guarantor@demo.com   / demo123
Admin:       admin@demo.com       / admin123
Super Admin: superadmin@demo.com  / super123
Demo User:   demo@demo.com        / demo123
```

## 🏗 Project Structure

```
surerepay/
├── apps/
│   └── web/                 # Main web application (Next.js)
├── packages/
│   ├── ui/                  # Shared UI components
│   ├── core/                # Domain logic and types
│   ├── config/              # Configuration management
│   ├── typescript-config/   # TypeScript configurations
│   └── eslint-config/       # ESLint configurations
├── setup-bolt.sh            # Bolt platform setup script
└── README-BOLT.md           # This file
```

## 🔧 Troubleshooting

### **If you get "workspace:*" errors:**
```bash
# Run the setup script again
./setup-bolt.sh
```

### **If you get "turbo: command not found":**
```bash
# Just run the web app directly
cd apps/web && npm run dev
```

### **If you get module not found errors:**
```bash
# Reinstall dependencies
cd apps/web && npm install && cd ../..
```

### **If the setup script fails:**
```bash
# Check if you're in the right directory
ls -la package.json

# If not found, navigate to the project root
cd /path/to/your/project
```

## 📦 Package Manager Compatibility

This branch is specifically configured for **npm** compatibility:

- ✅ All `workspace:*` dependencies replaced with `file:` paths
- ✅ Turbo added as a regular dependency
- ✅ No pnpm-specific configurations
- ✅ Works with standard npm/yarn

## 🎯 Features

### **Security & Compliance**
- ✅ BVN and NIN verification
- ✅ Role-based access control (RBAC)
- ✅ Secure mandate creation
- ✅ Multi-factor authentication
- ✅ Audit logging

### **Automated Repayments**
- ✅ Digital mandate setup and execution
- ✅ Smart fallback mechanisms
- ✅ Real-time monitoring
- ✅ Risk assessment

### **User Roles**
- **Borrower**: Loan applications, repayment tracking
- **Lender**: Portfolio management, automated collection
- **Guarantor**: Fallback account management
- **Admin**: Platform monitoring and management

## 🚀 Getting Started

1. **Clone this branch**: `git clone -b npm-compatible [repository-url]`
2. **Run setup**: `./setup-bolt.sh`
3. **Access the app**: http://localhost:3000
4. **Explore features**: Navigate to different user dashboards

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Ensure you're using the `npm-compatible` branch
3. Run the setup script again if needed

---

**Note**: This branch is specifically optimized for npm compatibility and Bolt platform deployment.
