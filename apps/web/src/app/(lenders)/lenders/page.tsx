'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '../../../components/ui';
import { sureBankerAPI, type BvnAccount, type MandateStatusResponse, type CreateMandateRequest } from '../../../lib/api/surebanker';
import AddBorrowerModal from '../../../components/lenders/AddBorrowerModal';
import CreateMandateModal from '../../../components/lenders/CreateMandateModal';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Plus,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  BarChart3,
  CreditCard,
  Shield,
  UserPlus,
  Fingerprint,
  FileText,
  Banknote,
  RefreshCw,
  Settings,
  Search,
  Filter
} from 'lucide-react';

// Enhanced lender stats with real-time data
interface LenderStats {
  totalLoans: number;
  activeLoans: number;
  completedLoans: number;
  totalLent: number;
  totalRecovered: number;
  outstandingAmount: number;
  recoveryRate: number;
  averageLoanSize: number;
  nextPayments: number;
  overdueLoans: number;
  activeMandates: number;
  pendingMandates: number;
}

// Borrower interface with SureBanker integration
interface Borrower {
  id: string;
  finclusionId: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  bvn: string;
  kycStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  bvnVerified: boolean;
  accounts: BvnAccount[];
  mandates: Mandate[];
  totalBorrowed: number;
  totalRepaid: number;
  outstandingBalance: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  createdAt: string;
}

// Mandate interface
interface Mandate {
  id: string;
  reference: string;
  mandateCode: string;
  borrowerId: string;
  borrowerName: string;
  amount: number;
  frequency: string;
  startDate: string;
  endDate: string;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'REJECTED';
  mandateState: string;
  mandateWorkflowStatus: string;
  lastPaymentDate?: string;
  nextPaymentDate?: string;
  totalPaid: number;
  remainingAmount: number;
  createdAt: string;
}

// Mock data for demonstration
const mockLenderStats: LenderStats = {
  totalLoans: 156,
  activeLoans: 89,
  completedLoans: 67,
  totalLent: 45000000,
  totalRecovered: 32000000,
  outstandingAmount: 13000000,
  recoveryRate: 71.1,
  averageLoanSize: 288462,
  nextPayments: 23,
  overdueLoans: 7,
  activeMandates: 45,
  pendingMandates: 12
};

const mockBorrowers: Borrower[] = [
  {
    id: 'BOR-001',
    finclusionId: 'MHJPUS280324000001',
    firstName: 'Adebayo',
    lastName: 'Johnson',
    email: 'adebayo.johnson@email.com',
    phoneNumber: '09066678990',
    bvn: '22222222223',
    kycStatus: 'VERIFIED',
    bvnVerified: true,
    accounts: [
      {
        accountname: 'ADEBAYO JOHNSON',
        accountnumber: '0001091234',
        accountDesignation: '2',
        accountstatus: '1',
        accounttype: '2',
        institution: '9',
        branch: '0491',
        accounttier: '0',
        nipCode: '000004',
        BankCode: '033',
        BankName: 'UBA Bank',
        AccountDesignationName: 'INDIVIDUAL',
        AccountTypeName: 'SAVINGS'
      }
    ],
    mandates: [],
    totalBorrowed: 500000,
    totalRepaid: 170000,
    outstandingBalance: 330000,
    riskLevel: 'LOW',
    createdAt: '2024-01-15'
  },
  {
    id: 'BOR-002',
    finclusionId: 'MHJPUS280324000002',
    firstName: 'Fatima',
    lastName: 'Hassan',
    email: 'fatima.hassan@email.com',
    phoneNumber: '08012345678',
    bvn: '22222222224',
    kycStatus: 'VERIFIED',
    bvnVerified: true,
    accounts: [
      {
        accountname: 'FATIMA HASSAN',
        accountnumber: '0001095678',
        accountDesignation: '2',
        accountstatus: '1',
        accounttype: '2',
        institution: '9',
        branch: '0491',
        accounttier: '0',
        nipCode: '000004',
        BankCode: '044',
        BankName: 'Access Bank',
        AccountDesignationName: 'INDIVIDUAL',
        AccountTypeName: 'CURRENT'
      }
    ],
    mandates: [],
    totalBorrowed: 750000,
    totalRepaid: 150000,
    outstandingBalance: 600000,
    riskLevel: 'MEDIUM',
    createdAt: '2024-01-20'
  }
];

const mockMandates: Mandate[] = [
  {
    id: 'MAN-001',
    reference: 'rosapay-20240115001',
    mandateCode: 'RC1000000/1111/0001110111',
    borrowerId: 'BOR-001',
    borrowerName: 'Adebayo Johnson',
    amount: 500000,
    frequency: '1',
    startDate: '2024-01-15',
    endDate: '2024-06-15',
    status: 'ACTIVE',
    mandateState: 'ACTIVE',
    mandateWorkflowStatus: 'MANDATE_APPROVED_BY_BANK',
    lastPaymentDate: '2024-02-15',
    nextPaymentDate: '2024-03-15',
    totalPaid: 170000,
    remainingAmount: 330000,
    createdAt: '2024-01-15'
  }
];

export default function LendersDashboard() {
  const [stats, setStats] = useState<LenderStats>(mockLenderStats);
  const [borrowers, setBorrowers] = useState<Borrower[]>(mockBorrowers);
  const [mandates, setMandates] = useState<Mandate[]>(mockMandates);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'borrowers' | 'mandates' | 'kyc'>('overview');
  const [showAddBorrower, setShowAddBorrower] = useState(false);
  const [showCreateMandate, setShowCreateMandate] = useState(false);
  const [selectedBorrower, setSelectedBorrower] = useState<Borrower | null>(null);

  // Modal handlers
  const handleAddBorrowerSuccess = (newBorrower: any) => {
    const borrower: Borrower = {
      id: `BOR-${Date.now()}`,
      finclusionId: newBorrower.finclusionId,
      firstName: newBorrower.firstName,
      lastName: newBorrower.lastName,
      email: newBorrower.email,
      phoneNumber: newBorrower.phoneNumber || '',
      bvn: newBorrower.bvn,
      kycStatus: 'VERIFIED',
      bvnVerified: true,
      accounts: newBorrower.linkedAccount ? [newBorrower.linkedAccount] : [],
      mandates: [],
      totalBorrowed: 0,
      totalRepaid: 0,
      outstandingBalance: 0,
      riskLevel: 'LOW',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setBorrowers(prev => [borrower, ...prev]);
    setStats(prev => ({
      ...prev,
      totalLoans: prev.totalLoans + 1,
      activeLoans: prev.activeLoans + 1
    }));
  };

  const handleCreateMandateSuccess = (newMandate: any) => {
    const mandate: Mandate = {
      id: `MAN-${Date.now()}`,
      reference: newMandate.data.mandateCode,
      mandateCode: newMandate.data.mandateCode,
      borrowerId: selectedBorrower?.id || '',
      borrowerName: newMandate.borrowerName || 'Unknown Borrower',
      amount: newMandate.amount,
      frequency: newMandate.frequency,
      startDate: newMandate.startDate,
      endDate: newMandate.endDate,
      status: 'PENDING',
      mandateState: 'PENDING',
      mandateWorkflowStatus: 'MANDATE_CREATED',
      totalPaid: 0,
      remainingAmount: newMandate.amount,
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setMandates(prev => [mandate, ...prev]);
    setStats(prev => ({
      ...prev,
      pendingMandates: prev.pendingMandates + 1
    }));
  };

  // API Integration Functions
  const verifyBvn = async (bvn: string, otp: string) => {
    try {
      setLoading(true);
      const response = await sureBankerAPI.verifyBvn(bvn, otp);
      console.log('BVN verification successful:', response);
      return response;
    } catch (error) {
      console.error('BVN verification failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const lookupBvnAccounts = async (bvn: string) => {
    try {
      setLoading(true);
      const response = await sureBankerAPI.lookupBvn(bvn);
      console.log('BVN lookup successful:', response);
      return response.data;
    } catch (error) {
      console.error('BVN lookup failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createMandate = async (mandateData: CreateMandateRequest) => {
    try {
      setLoading(true);
      const response = await sureBankerAPI.createMandate(mandateData);
      console.log('Mandate created successfully:', response);
      return response;
    } catch (error) {
      console.error('Mandate creation failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const checkMandateStatus = async (reference: string) => {
    try {
      setLoading(true);
      const response = await sureBankerAPI.getMandateStatus(reference);
      console.log('Mandate status:', response);
      return response;
    } catch (error) {
      console.error('Mandate status check failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const debitAccount = async (amount: string, mandateReference: string, narration: string) => {
    try {
      setLoading(true);
      const transactionRef = `rosapay-${Date.now()}`;
      const response = await sureBankerAPI.debitAccount({
        amount,
        narration,
        mandateReference,
        transactionReference: transactionRef
      });
      console.log('Account debited successfully:', response);
      return response;
    } catch (error) {
      console.error('Account debit failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'COMPLETED': return 'bg-blue-100 text-blue-800';
      case 'OVERDUE': return 'bg-red-100 text-red-800';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'LOW': return 'bg-green-100 text-green-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'HIGH': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getKycStatusColor = (status: string) => {
    switch (status) {
      case 'VERIFIED': return 'bg-green-100 text-green-800';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Lender Dashboard</h1>
                <p className="text-sm text-gray-600">Manage borrowers, mandates & repayments</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                className="bg-green-600 hover:bg-green-700"
                onClick={() => setShowAddBorrower(true)}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add Borrower
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => setShowCreateMandate(true)}
              >
                <FileText className="w-4 h-4 mr-2" />
                Create Mandate
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'borrowers', label: 'Borrowers', icon: Users },
              { id: 'mandates', label: 'Mandates', icon: FileText },
              { id: 'kyc', label: 'KYC Status', icon: Fingerprint }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
              <RefreshCw className="w-6 h-6 animate-spin text-green-600" />
              <span>Processing...</span>
            </div>
          </div>
        )}

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Active Loans</p>
                      <p className="text-lg font-bold">{stats.activeLoans}</p>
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
                      <p className="text-xs text-gray-600">Total Lent</p>
                      <p className="text-sm font-bold">{formatCurrency(stats.totalLent)}</p>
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
                      <p className="text-xs text-gray-600">Recovery Rate</p>
                      <p className="text-lg font-bold">{stats.recoveryRate}%</p>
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
                      <p className="text-xs text-gray-600">Next Payments</p>
                      <p className="text-lg font-bold">{stats.nextPayments}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Overdue</p>
                      <p className="text-lg font-bold">{stats.overdueLoans}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <FileText className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Active Mandates</p>
                      <p className="text-lg font-bold">{stats.activeMandates}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Borrowers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {borrowers.slice(0, 3).map((borrower) => (
                    <div key={borrower.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-green-700">
                            {borrower.firstName[0]}{borrower.lastName[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{borrower.firstName} {borrower.lastName}</p>
                          <p className="text-xs text-gray-600">{borrower.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getKycStatusColor(borrower.kycStatus)}>
                          {borrower.kycStatus}
                        </Badge>
                        <p className="text-xs text-gray-600 mt-1">
                          {formatCurrency(borrower.outstandingBalance)}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Mandates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mandates.slice(0, 3).map((mandate) => (
                    <div key={mandate.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-semibold text-sm">{mandate.borrowerName}</p>
                        <p className="text-xs text-gray-600">{mandate.mandateCode}</p>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(mandate.status)}>
                          {mandate.status}
                        </Badge>
                        <p className="text-xs text-gray-600 mt-1">
                          {formatCurrency(mandate.amount)}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Borrowers Tab */}
        {activeTab === 'borrowers' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Borrower Management</h2>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search borrowers..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <Button className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Borrower
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          BVN Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          KYC Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Outstanding
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Risk Level
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {borrowers.map((borrower) => (
                        <tr key={borrower.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                <span className="text-sm font-semibold text-green-700">
                                  {borrower.firstName[0]}{borrower.lastName[0]}
                                </span>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {borrower.firstName} {borrower.lastName}
                                </div>
                                <div className="text-sm text-gray-500">{borrower.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={borrower.bvnVerified ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {borrower.bvnVerified ? 'Verified' : 'Pending'}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={getKycStatusColor(borrower.kycStatus)}>
                              {borrower.kycStatus}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(borrower.outstandingBalance)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={getRiskColor(borrower.riskLevel)}>
                              {borrower.riskLevel}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <Button
                                className="h-9 rounded-md px-3 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                                onClick={() => setSelectedBorrower(borrower)}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </Button>
                              <Button
                                className="h-9 rounded-md px-3 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                                onClick={() => setShowCreateMandate(true)}
                              >
                                <FileText className="w-3 h-3 mr-1" />
                                Mandate
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Mandates Tab */}
        {activeTab === 'mandates' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Mandate Management</h2>
              <Button onClick={() => setShowCreateMandate(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create New Mandate
              </Button>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mandate Code
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Borrower
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Next Payment
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {mandates.map((mandate) => (
                        <tr key={mandate.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {mandate.mandateCode}
                            </div>
                            <div className="text-sm text-gray-500">
                              Ref: {mandate.reference}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {mandate.borrowerName}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {formatCurrency(mandate.amount)}
                            </div>
                            <div className="text-sm text-gray-500">
                              Remaining: {formatCurrency(mandate.remainingAmount)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={getStatusColor(mandate.status)}>
                              {mandate.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {mandate.nextPaymentDate ? formatDate(mandate.nextPaymentDate) : 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <Button
                                className="h-9 rounded-md px-3 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                                onClick={() => checkMandateStatus(mandate.reference)}
                              >
                                <RefreshCw className="w-3 h-3 mr-1" />
                                Status
                              </Button>
                              {mandate.status === 'ACTIVE' && (
                                <Button
                                  className="h-9 rounded-md px-3 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                                  onClick={() => debitAccount(
                                    mandate.remainingAmount.toString(),
                                    mandate.reference,
                                    `Payment for ${mandate.borrowerName}`
                                  )}
                                >
                                  <Banknote className="w-3 h-3 mr-1" />
                                  Debit
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* KYC Status Tab */}
        {activeTab === 'kyc' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">KYC Verification Status</h2>
              <Button className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Status
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Fingerprint className="w-5 h-5 mr-2" />
                    BVN Verification
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {borrowers.map((borrower) => (
                      <div key={borrower.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-semibold text-sm">{borrower.firstName} {borrower.lastName}</p>
                          <p className="text-xs text-gray-600">BVN: {borrower.bvn}</p>
                        </div>
                        <Badge className={borrower.bvnVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {borrower.bvnVerified ? 'Verified' : 'Pending'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    KYC Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {borrowers.map((borrower) => (
                      <div key={borrower.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-semibold text-sm">{borrower.firstName} {borrower.lastName}</p>
                          <p className="text-xs text-gray-600">ID: {borrower.finclusionId}</p>
                        </div>
                        <Badge className={getKycStatusColor(borrower.kycStatus)}>
                          {borrower.kycStatus}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Banknote className="w-5 h-5 mr-2" />
                    Account Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {borrowers.map((borrower) => (
                      <div key={borrower.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-semibold text-sm">{borrower.firstName} {borrower.lastName}</p>
                          <p className="text-xs text-gray-600">{borrower.accounts.length} accounts</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">
                          {borrower.accounts.length > 0 ? 'Linked' : 'Not Linked'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Modals */}
        <AddBorrowerModal
          isOpen={showAddBorrower}
          onClose={() => setShowAddBorrower(false)}
          onSuccess={handleAddBorrowerSuccess}
        />

        <CreateMandateModal
          isOpen={showCreateMandate}
          onClose={() => setShowCreateMandate(false)}
          onSuccess={handleCreateMandateSuccess}
          selectedBorrower={selectedBorrower}
        />
      </div>
    </div>
  );
}

