# SureRepay - Automated Repayment Platform

A secure, automated repayment and fallback system that connects lenders and borrowers using BVN-linked accounts, digital mandates, and guarantor consent.

## 🚀 Quick Start

### Using pnpm (Recommended)
```bash
# Install dependencies
pnpm install

# Start development servers
pnpm dev

# Set up database
pnpm db:push
pnpm db:seed

# Open in browser
open http://localhost:3000
```

### Using npm
```bash
# Run the setup script
./setup-npm.sh

# Or install manually
npm install
cd packages/ui && npm install && cd ../..
cd packages/core && npm install && cd ../..
cd packages/config && npm install && cd ../..
cd packages/typescript-config && npm install && cd ../..
cd packages/eslint-config && npm install && cd ../..
cd apps/web && npm install && cd ../..

# Start development server
npm run dev:web
# or
cd apps/web && npm run dev
```

## 🏗 Architecture

This is a **TypeScript monorepo** using **pnpm workspaces** and **Turborepo** for optimal development experience and build performance.

### Apps
- **`apps/web`** - Main web application (Next.js 15 + App Router)
- **`apps/admin`** - Admin and Super Admin portal (Coming Soon)

### Packages
- **`packages/ui`** - Shared UI components (shadcn/ui + Tailwind)
- **`packages/core`** - Domain logic, types, and services
- **`packages/config`** - Shared configuration and environment management
- **`packages/db`** - Database schema and client (Coming Soon)

### Feature Packages (Planned)
- **`packages/feature-auth`** - Authentication and authorization
- **`packages/feature-kyc`** - Know Your Customer verification
- **`packages/feature-mandates`** - Digital mandate management
- **`packages/feature-repayments`** - Repayment processing
- **`packages/integrations`** - External service adapters

## 👥 User Roles

### **Borrower**
- Identity verification (NIN, BVN, selfie)
- Multiple account linking with fallback options
- Digital mandate approval and management
- Loan application and repayment tracking
- Dispute management and support chat

### **Lender** 
- Business registration and verification
- Loan portfolio management
- Automated mandate creation and execution
- Repayment monitoring with retry mechanisms
- Risk assessment and blacklist management

### **Guarantor**
- Borrower backing with consent management
- Fallback account configuration
- Risk exposure monitoring
- Automated debit processing

### **Admin**
- Platform activity monitoring
- User and institution management
- Support ticket resolution
- Compliance and audit reporting

### **Super Admin**
- System-level configuration
- Platform-wide analytics
- Fraud detection and prevention
- Audit log management

## 🔐 Demo Access

Access the platform immediately with pre-configured demo accounts:

```
Borrower:    borrower@demo.com    / demo123
Lender:      lender@demo.com      / demo123  
Guarantor:   guarantor@demo.com   / demo123
Admin:       admin@demo.com       / admin123
Super Admin: superadmin@demo.com  / super123
Demo User:   demo@demo.com        / demo123
```

## 🎯 Core Features

### **Security & Compliance**
- ✅ BVN and NIN verification via IDCertify
- ✅ Role-based access control (RBAC)
- ✅ Secure mandate creation via NIBSS/Remita
- ✅ Multi-factor authentication
- ✅ Audit logging and compliance reporting

### **Automated Repayments** 
- ✅ Digital mandate setup and execution
- ✅ Multi-account fallback mechanisms
- ✅ Guarantor backup debit processing
- ✅ Smart retry logic with escalation
- ✅ Real-time status notifications

### **User Experience**
- ✅ Mobile-first responsive design
- ✅ Real-time dashboard updates
- ✅ In-app chat and support ticketing
- ✅ Intuitive onboarding flows
- ✅ Progressive Web App (PWA) support

### **Integration Ready**
- 🔄 **IDCertify** - KYC and identity verification
- 🔄 **SureBanker** - Wallet and settlement services  
- 🔄 **NIBSS/Remita** - Mandate registration and execution
- 🔄 **SureGuarantee** - Guarantor workflow management
- 🔄 **Credit Bureaus** - Default reporting
- 🔄 **SureRatings** - Post-transaction scoring

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), React 18, TypeScript
- **UI/UX**: TailwindCSS, shadcn/ui, Lucide icons, Framer Motion
- **State Management**: React Query (TanStack Query)
- **Authentication**: NextAuth.js with custom providers
- **Database**: PostgreSQL with Prisma ORM (Coming Soon)
- **API**: tRPC with Zod validation
- **Development**: Turborepo, pnpm workspaces, ESLint, Prettier
- **Testing**: Vitest, Playwright (Coming Soon)
- **Deployment**: Vercel/Netlify ready

## 📱 Mobile Optimization

The platform is built **mobile-first** with:
- Responsive layouts for all screen sizes
- Touch-friendly interactions and gestures
- Optimized loading and performance
- Offline-capable Progressive Web App
- Native-like navigation patterns

## 🔧 Development

### Prerequisites
- Node.js 18+ 
- pnpm 8+
- Docker (for local database)

### Setup
```bash
# Clone and install
git clone <repo-url>
cd surerepay
pnpm install

# Environment setup
cp .env.example .env
# Edit .env with your configuration

# Start database (optional)
docker-compose up -d

# Development
pnpm dev          # Start all apps
pnpm build        # Build all packages
pnpm lint         # Lint all packages
pnpm test         # Run tests
```

### Package Commands
```bash
# Work on specific packages
pnpm --filter @repo/web dev
pnpm --filter @repo/ui build
pnpm --filter @repo/core test
```

## 🧪 Testing Strategy

### Unit Tests (Vitest)
- Core business logic and services
- UI component behavior
- Utility functions and helpers

### Integration Tests (Playwright)
- End-to-end user workflows  
- Role-based access control
- Cross-browser compatibility
- Mobile responsiveness

### Manual Testing
- Complete user journey validation
- Integration with external services
- Performance and accessibility audit

## 🚢 Deployment

### Staging Environment
- Automated deployment on PR merge
- Feature flag controlled rollouts
- Integration testing environment

### Production Environment  
- Blue-green deployment strategy
- Database migration automation
- Performance monitoring and alerting
- Rollback capabilities

## 📋 Roadmap

### Phase 1: MVP (Current)
- ✅ Core user interfaces and workflows
- ✅ Mock integrations and demo data
- ✅ Mobile-responsive design
- ✅ Basic authentication and RBAC

### Phase 2: Integration
- 🔄 Real external service integrations
- 🔄 Database setup with Prisma
- 🔄 Production authentication
- 🔄 Advanced analytics and reporting

### Phase 3: Scale
- ⏳ Multi-tenant architecture
- ⏳ Advanced fraud detection
- ⏳ API marketplace and webhooks
- ⏳ White-label solutions

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.surerepay.com](https://docs.surerepay.com)
- **Issues**: [GitHub Issues](https://github.com/surerepay/issues)
- **Email**: support@surerepay.com
- **Chat**: In-app support or Discord community

---

**SureRepay** - Powering the future of automated financial services 🚀