'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@repo/ui';
import { UserRole } from '@repo/core';
import { 
  CreditCard, 
  Shield, 
  Users, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Smartphone,
  Lock,
  Zap
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: Shield,
    title: 'Secure & Compliant',
    description: 'BVN-linked accounts with digital mandates ensure secure, compliant repayments'
  },
  {
    icon: CreditCard,
    title: 'Automated Repayments',
    description: 'Streamlined repayment process with smart fallback mechanisms'
  },
  {
    icon: Users,
    title: 'Guarantor Support',
    description: 'Built-in guarantor system for additional security and trust'
  },
  {
    icon: TrendingUp,
    title: 'Smart Analytics',
    description: 'Real-time reporting and analytics for better decision making'
  },
  {
    icon: Smartphone,
    title: 'Mobile Optimized',
    description: 'Designed for mobile-first experience across all devices'
  },
  {
    icon: Zap,
    title: 'Instant Processing',
    description: 'Lightning-fast loan processing and mandate execution'
  }
];

const userTypes = [
  {
    title: 'Borrowers',
    description: 'Access quick loans with transparent repayment terms',
    features: ['KYC Verification', 'Multiple Account Linking', 'Repayment Tracking'],
    role: 'BORROWER' as UserRole,
    color: 'bg-blue-50 border-blue-200'
  },
  {
    title: 'Lenders',
    description: 'Secure lending with automated repayment collection',
    features: ['Loan Management', 'Real-time Monitoring', 'Risk Assessment'],
    role: 'LENDER' as UserRole,
    color: 'bg-green-50 border-green-200'
  },
  {
    title: 'Guarantors',
    description: 'Support borrowers with fallback account management',
    features: ['Consent Management', 'Fallback Accounts', 'Risk Monitoring'],
    role: 'GUARANTOR' as UserRole,
    color: 'bg-purple-50 border-purple-200'
  }
];

export default function HomePage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session?.user) {
      const role = (session.user as any).role;
      switch (role) {
        case 'BORROWER':
          router.push('/borrower');
          break;
        case 'LENDER':
          router.push('/lender');
          break;
        case 'GUARANTOR':
          router.push('/guarantor');
          break;
        case 'ADMIN':
        case 'SUPER_ADMIN':
          router.push('/admin');
          break;
        case 'DEMO':
          router.push('/demo');
          break;
        default:
          break;
      }
    }
  }, [session, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-primary">SureRepay</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/auth/signin">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/demo">
              <Button size="sm">Try Demo</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Secure Automated
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent"> Repayments</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect lenders and borrowers with BVN-linked accounts, digital mandates, 
            and guarantor consent for seamless loan recovery and compliance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signin">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Try Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Finance
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Built for the modern financial ecosystem with security, automation, and user experience at the core.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Built for Every Stakeholder
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tailored experiences for borrowers, lenders, and guarantors with role-based access and features.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {userTypes.map((userType, index) => (
              <Card key={index} className={`${userType.color} border-2 hover:shadow-lg transition-all duration-300`}>
                <CardHeader>
                  <CardTitle className="text-xl">{userType.title}</CardTitle>
                  <p className="text-gray-600">{userType.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {userType.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/auth/signin?role=${userType.role}`}>
                    <Button variant="outline" className="w-full">
                      Get Started as {userType.title.slice(0, -1)}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Financial Operations?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust SureRepay for secure, automated repayment management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signin">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-primary">
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SureRepay</span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 SureRepay. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}