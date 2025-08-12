# SureRepay - Bolt Platform (Clean Version)

This is a **completely clean** version of SureRepay designed specifically for Bolt platform and other environments that don't support complex workspace setups.

## 🚀 Quick Start

### **Automatic Setup (Recommended)**
```bash
chmod +x setup-bolt-simple.sh
./setup-bolt-simple.sh
```

### **Manual Setup**
```bash
cd apps/web
npm install
npm run dev
```

## 📋 What's Different

This version:
- ✅ **No workspace dependencies** - Everything is self-contained
- ✅ **No pnpm requirements** - Works with standard npm
- ✅ **No turbo dependencies** - Simple npm scripts
- ✅ **All UI components included** - No external package dependencies
- ✅ **Single web app** - Everything in `apps/web`

## 🌐 Application URLs

- **Main App**: http://localhost:3000
- **Borrower Dashboard**: http://localhost:3000/borrower
- **Sign In**: http://localhost:3000/auth/signin
- **Demo**: http://localhost:3000/demo

## 🔐 Demo Access

```
Borrower:    borrower@demo.com    / demo123
Lender:      lender@demo.com      / demo123  
Guarantor:   guarantor@demo.com   / demo123
Admin:       admin@demo.com       / admin123
Super Admin: superadmin@demo.com  / super123
Demo User:   demo@demo.com        / demo123
```

## 📦 Project Structure

```
surerepay/
├── apps/
│   └── web/                    # Main web application
│       ├── src/
│       │   ├── components/     # All UI components included
│       │   ├── lib/           # Core types and services
│       │   └── app/           # Next.js app router
│       └── package.json       # Self-contained dependencies
├── setup-bolt-simple.sh       # Simple setup script
└── README-BOLT-CLEAN.md       # This file
```

## 🎯 Features

- **Security & Compliance**: BVN verification, RBAC, audit logging
- **Automated Repayments**: Digital mandates, smart fallbacks
- **User Roles**: Borrower, Lender, Guarantor, Admin dashboards
- **Modern UI**: Built with shadcn/ui and Tailwind CSS

## 🚀 Getting Started

1. **Clone this branch**: `git clone -b bolt-clean [repository-url]`
2. **Run setup**: `./setup-bolt-simple.sh`
3. **Access the app**: http://localhost:3000

## 🔧 Troubleshooting

### **If you get any errors:**
```bash
# Clean install
rm -rf node_modules apps/web/node_modules
cd apps/web && npm install && npm run dev
```

### **If the setup script fails:**
```bash
# Manual setup
cd apps/web
npm install
npm run dev
```

---

**Note**: This is the simplest possible setup for Bolt platform compatibility.
