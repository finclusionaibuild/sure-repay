'use client';

import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '../../../components/ui';
import { 
  CreditCard, 
  DollarSign, 
  Calendar, 
  AlertCircle,
  Plus,
  Eye,
  TrendingUp,
  Clock
} from 'lucide-react';
import BorrowerLayout from '../../../components/layouts/BorrowerLayout';

// Mock data
const borrowerStats = {
  totalLoans: 3,
  activeLoans: 1,
  completedLoans: 2,
  totalBorrowed: 750000,
  totalRepaid: 420000,
  outstandingBalance: 330000,
  creditScore: 720,
  nextPayment: {
    amount: 55000,
    dueDate: '2024-02-15',
    daysUntilDue: 5
  }
};

const recentLoans = [
  {
    id: 'LOAN-001',
    amount: 500000,
    purpose: 'Business Expansion',
    status: 'ACTIVE',
    lender: 'Quick Capital Ltd',
    nextPayment: '2024-02-15',
    remainingBalance: 330000,
    progress: 34
  },
  {
    id: 'LOAN-002',
    amount: 200000,
    purpose: 'Equipment Purchase',
    status: 'COMPLETED',
    lender: 'FastLoan Nigeria',
    completedDate: '2024-01-10',
    progress: 100
  },
  {
    id: 'LOAN-003',
    amount: 50000,
    purpose: 'Emergency',
    status: 'COMPLETED',
    lender: 'Instant Credit',
    completedDate: '2023-12-20',
    progress: 100
  }
];

const upcomingPayments = [
  {
    id: 'REP-001',
    loanId: 'LOAN-001',
    amount: 55000,
    dueDate: '2024-02-15',
    status: 'PENDING',
    daysUntil: 5
  },
  {
    id: 'REP-002',
    loanId: 'LOAN-001',
    amount: 55000,
    dueDate: '2024-03-15',
    status: 'SCHEDULED',
    daysUntil: 35
  }
];

export default function BorrowerDashboard() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-blue-100 text-blue-800';
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'OVERDUE': return 'bg-red-100 text-red-800';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <BorrowerLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Manage your loans and repayments</p>
          </div>
          <Button className="w-full md:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Apply for Loan
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Active Loans</p>
                  <p className="text-lg font-bold">{borrowerStats.activeLoans}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Outstanding</p>
                  <p className="text-sm font-bold">{formatCurrency(borrowerStats.outstandingBalance)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Credit Score</p>
                  <p className="text-lg font-bold">{borrowerStats.creditScore}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Next Payment</p>
                  <p className="text-xs font-bold">{borrowerStats.nextPayment.daysUntilDue} days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Alert */}
        {borrowerStats.nextPayment.daysUntilDue <= 7 && (
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-yellow-800">Payment Due Soon</h3>
                  <p className="text-sm text-yellow-700">
                    Your next payment of {formatCurrency(borrowerStats.nextPayment.amount)} is due on {' '}
                    {new Date(borrowerStats.nextPayment.dueDate).toLocaleDateString('en-GB')} 
                    ({borrowerStats.nextPayment.daysUntilDue} days from now)
                  </p>
                </div>
                <Button className="border border-yellow-300 bg-white text-yellow-700 hover:bg-yellow-50">
                  Pay Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loans Overview */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Loans */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                My Loans
                <Badge className="bg-gray-100 text-gray-800">{borrowerStats.totalLoans} total</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentLoans.map((loan) => (
                <div key={loan.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-sm">{loan.purpose}</h4>
                      <p className="text-xs text-gray-600">{loan.lender}</p>
                    </div>
                    <Badge className={getStatusColor(loan.status)}>
                      {loan.status}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-semibold">{formatCurrency(loan.amount)}</span>
                  </div>

                  {loan.status === 'ACTIVE' && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Remaining:</span>
                        <span className="font-semibold">{formatCurrency(loan.remainingBalance!)}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Progress</span>
                          <span>{loan.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${loan.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Next Payment:</span>
                        <span className="font-semibold">
                          {new Date(loan.nextPayment!).toLocaleDateString('en-GB')}
                        </span>
                      </div>
                    </>
                  )}

                  <div className="flex space-x-2 pt-2">
                    <Button className="flex-1 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                      <Eye className="w-3 h-3 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Payments */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Payments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingPayments.map((payment) => (
                <div key={payment.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{formatCurrency(payment.amount)}</span>
                    <Badge 
                      className={payment.daysUntil <= 7 ? 'border-yellow-500 text-yellow-700' : ''}
                    >
                      {payment.daysUntil} days
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Due: {new Date(payment.dueDate).toLocaleDateString('en-GB')}</span>
                    <span>{payment.status}</span>
                  </div>
                  
                  {payment.daysUntil <= 7 && (
                    <Button className="w-full mt-3">
                      Pay Now
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button className="h-20 flex-col border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                <Plus className="w-6 h-6 mb-2" />
                Apply for Loan
              </Button>
              <Button className="h-20 flex-col border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                <CreditCard className="w-6 h-6 mb-2" />
                Link Account
              </Button>
              <Button className="h-20 flex-col border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                <Calendar className="w-6 h-6 mb-2" />
                Payment History
              </Button>
              <Button className="h-20 flex-col border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                <AlertCircle className="w-6 h-6 mb-2" />
                Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </BorrowerLayout>
  );
}