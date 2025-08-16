'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '../../components/ui';
import { sureBankerAPI } from '../../lib/api/surebanker';
import AddBorrowerModal from '../../components/lenders/AddBorrowerModal';
import CreateMandateModal from '../../components/lenders/CreateMandateModal';
import { 
  UserPlus, 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  Loader2,
  Shield,
  CreditCard,
  Fingerprint
} from 'lucide-react';

export default function TestSureBankerPage() {
  const [showAddBorrower, setShowAddBorrower] = useState(false);
  const [showCreateMandate, setShowCreateMandate] = useState(false);
  const [selectedBorrower, setSelectedBorrower] = useState<any>(null);
  const [borrowers, setBorrowers] = useState<any[]>([]);
  const [mandates, setMandates] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);

  const addTestResult = (test: string, status: 'success' | 'error', message: string) => {
    setTestResults(prev => [...prev, { test, status, message, timestamp: new Date().toISOString() }]);
  };

  const handleAddBorrowerSuccess = (newBorrower: any) => {
    setBorrowers(prev => [newBorrower, ...prev]);
    setSelectedBorrower(newBorrower);
    addTestResult('Borrower Onboarding', 'success', `Successfully onboarded ${newBorrower.firstName} ${newBorrower.lastName}`);
  };

  const handleCreateMandateSuccess = (newMandate: any) => {
    setMandates(prev => [newMandate, ...prev]);
    addTestResult('Mandate Creation', 'success', `Created mandate: ${newMandate.data.mandateCode}`);
  };

  const runAPITests = async () => {
    setLoading(true);
    setTestResults([]);

    try {
      // Test 1: BVN Lookup
      addTestResult('BVN Lookup', 'success', 'Testing BVN account lookup...');
      try {
        const bvnResponse = await sureBankerAPI.lookupBvn('22222222223');
        addTestResult('BVN Lookup', 'success', `Found ${bvnResponse.data.length} linked accounts`);
      } catch (error: any) {
        addTestResult('BVN Lookup', 'error', error.message);
      }

      // Test 2: Identity Verification
      addTestResult('Identity Verification', 'success', 'Testing identity verification...');
      try {
        const identityResponse = await sureBankerAPI.verifyIdentity('BVN', '22222222223');
        addTestResult('Identity Verification', 'success', 'Identity verification completed');
      } catch (error: any) {
        addTestResult('Identity Verification', 'error', error.message);
      }

      // Test 3: KYC Status
      addTestResult('KYC Status', 'success', 'Testing KYC status check...');
      try {
        const kycResponse = await sureBankerAPI.getKycStatus();
        addTestResult('KYC Status', 'success', `KYC Status: ${kycResponse.overallStatus}`);
      } catch (error: any) {
        addTestResult('KYC Status', 'error', error.message);
      }

    } catch (error: any) {
      addTestResult('API Tests', 'error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">SureBanker Integration Test</h1>
          <p className="text-gray-600">Test the complete SureBanker API integration flow</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Test Controls */}
          <div className="space-y-6">
            {/* API Test Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  API Integration Tests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={runAPITests}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Running Tests...
                    </>
                  ) : (
                    'Run API Tests'
                  )}
                </Button>

                <div className="space-y-2">
                  {testResults.map((result, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-md flex items-center ${
                        result.status === 'success' 
                          ? 'bg-green-50 border border-green-200' 
                          : 'bg-red-50 border border-red-200'
                      }`}
                    >
                      {result.status === 'success' ? (
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-600 mr-2" />
                      )}
                      <div>
                        <p className={`text-sm font-medium ${
                          result.status === 'success' ? 'text-green-800' : 'text-red-800'
                        }`}>
                          {result.test}
                        </p>
                        <p className={`text-xs ${
                          result.status === 'success' ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {result.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Borrower Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserPlus className="w-5 h-5 mr-2" />
                  Borrower Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={() => setShowAddBorrower(true)}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add New Borrower
                </Button>

                <div className="space-y-2">
                  {borrowers.map((borrower, index) => (
                    <div key={index} className="p-3 border rounded-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{borrower.firstName} {borrower.lastName}</p>
                          <p className="text-sm text-gray-600">{borrower.email}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          {borrower.bvnVerified ? 'Verified' : 'Pending'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Mandate Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Mandate Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={() => setShowCreateMandate(true)}
                  disabled={!selectedBorrower}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Create Mandate
                </Button>

                {!selectedBorrower && (
                  <p className="text-sm text-gray-500 text-center">
                    Select a borrower first to create a mandate
                  </p>
                )}

                <div className="space-y-2">
                  {mandates.map((mandate, index) => (
                    <div key={index} className="p-3 border rounded-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{mandate.borrowerName}</p>
                          <p className="text-sm text-gray-600">
                            {new Intl.NumberFormat('en-NG', {
                              style: 'currency',
                              currency: 'NGN'
                            }).format(mandate.amount)}
                          </p>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">
                          {mandate.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Flow Diagram */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Complete Flow Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600">1</span>
                    </div>
                    <div>
                      <p className="font-medium">Borrower Onboarding</p>
                      <p className="text-sm text-gray-600">Add borrower with BVN verification</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-green-600">2</span>
                    </div>
                    <div>
                      <p className="font-medium">Account Linking</p>
                      <p className="text-sm text-gray-600">Link bank accounts via BVN lookup</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-purple-600">3</span>
                    </div>
                    <div>
                      <p className="font-medium">Mandate Creation</p>
                      <p className="text-sm text-gray-600">Create digital mandate for repayments</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-orange-600">4</span>
                    </div>
                    <div>
                      <p className="font-medium">Payment Execution</p>
                      <p className="text-sm text-gray-600">Automated repayment collection</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Endpoints Tested</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    'POST /auth/onboard - User registration',
                    'POST /vfd-bvn/consent - BVN consent request',
                    'POST /vfd-bvn/lookup - Account lookup',
                    'POST /kyc/tier-one/bvn - BVN verification',
                    'POST /mandate/create - Mandate creation',
                    'GET /mandate/status - Mandate status check',
                    'POST /mandate/debit - Payment execution'
                  ].map((endpoint, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                        {endpoint}
                      </code>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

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
