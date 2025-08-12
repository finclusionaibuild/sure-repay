'use client';

import { Card, CardContent, CardHeader, CardTitle, Button } from '@repo/ui';
import { 
  Play,
  Users,
  CreditCard,
  Shield,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Clock
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const demoScenarios = [
  {
    title: 'Borrower Journey',
    description: 'Experience the complete borrower onboarding and loan management process',
    steps: ['KYC Verification', 'Account Linking', 'Loan Application', 'Repayment Tracking'],
    duration: '5 mins',
    users: 'Borrowers',
    icon: CreditCard,
    color: 'bg-blue-50 border-blue-200'
  },
  {
    title: 'Lender Operations',
    description: 'Manage loan portfolios, process applications, and monitor repayments',
    steps: ['Business Setup', 'Loan Processing', 'Mandate Creation', 'Collection Monitoring'],
    duration: '7 mins',
    users: 'Lenders',
    icon: TrendingUp,
    color: 'bg-green-50 border-green-200'
  },
  {
    title: 'Guarantor Flow',
    description: 'Understand the guarantor consent process and fallback mechanisms',
    steps: ['Consent Management', 'Fallback Setup', 'Risk Assessment', 'Debit Processing'],
    duration: '4 mins',
    users: 'Guarantors',
    icon: Shield,
    color: 'bg-purple-50 border-purple-200'
  },
  {
    title: 'Admin Portal',
    description: 'Explore platform management, compliance, and support features',
    steps: ['Dashboard Overview', 'User Management', 'Compliance Monitoring', 'Support Tools'],
    duration: '6 mins',
    users: 'Administrators',
    icon: Users,
    color: 'bg-orange-50 border-orange-200'
  }
];

const platformFeatures = [
  { name: 'KYC Verification', status: 'demo' },
  { name: 'Digital Mandates', status: 'demo' },
  { name: 'Multi-account Fallback', status: 'demo' },
  { name: 'Guarantor Management', status: 'demo' },
  { name: 'Real-time Notifications', status: 'demo' },
  { name: 'Compliance Reporting', status: 'demo' },
  { name: 'Risk Assessment', status: 'demo' },
  { name: 'Dispute Resolution', status: 'demo' }
];

export default function DemoPage() {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Play className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary">SureRepay Demo</h1>
              <p className="text-xs text-gray-600">Interactive Platform Preview</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/auth/signin">
              <Button variant="outline" size="sm">Full Access</Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" size="sm">← Back</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Experience SureRepay
            <span className="block text-primary">Interactive Demo</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our automated repayment platform through guided scenarios. 
            See how borrowers, lenders, guarantors, and administrators interact with the system.
          </p>
          <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm">No registration required • Full feature access</span>
          </div>
        </div>

        {/* Demo Scenarios */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {demoScenarios.map((scenario, index) => (
            <Card 
              key={index} 
              className={`${scenario.color} border-2 hover:shadow-lg transition-all duration-300 cursor-pointer ${
                selectedScenario === index ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedScenario(selectedScenario === index ? null : index)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <scenario.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{scenario.title}</CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {scenario.duration}
                        </span>
                        <span className="flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {scenario.users}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant={selectedScenario === index ? "default" : "outline"}
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Start
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{scenario.description}</p>
                
                {/* Steps Preview */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-800">Demo includes:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {scenario.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-center text-xs text-gray-600">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        {step}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expanded Content */}
                {selectedScenario === index && (
                  <div className="mt-4 pt-4 border-t border-white/50">
                    <div className="space-y-3">
                      <div className="bg-white/70 p-3 rounded-lg">
                        <h4 className="font-medium text-sm mb-2">What you'll experience:</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          <li>• Live interface interactions</li>
                          <li>• Real-time data updates</li>
                          <li>• Complete workflow simulation</li>
                          <li>• Mobile-responsive design</li>
                        </ul>
                      </div>
                      <div className="flex space-x-2">
                        <Link href="/auth/signin" className="flex-1">
                          <Button className="w-full" size="sm">
                            Launch Demo
                            <ArrowRight className="w-3 h-3 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Platform Features */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Available in Demo</CardTitle>
            <p className="text-gray-600">All platform features are available for testing with mock data</p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              {platformFeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700">{feature.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Start Options */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">Quick Start</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Jump straight into the platform with pre-configured demo accounts
              </p>
              <Link href="/auth/signin?role=DEMO">
                <Button className="w-full">
                  Start Demo Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">Guided Tour</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Step-by-step walkthrough of all platform features and capabilities
              </p>
              <Button variant="outline" className="w-full">
                Take Tour
                <Play className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">Full Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Get complete access to production features with your own account
              </p>
              <Link href="/auth/signin">
                <Button variant="outline" className="w-full">
                  Sign In
                  <Users className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}