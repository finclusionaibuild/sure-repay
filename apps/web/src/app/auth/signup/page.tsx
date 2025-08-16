'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '../../../components/ui';
import { sureBankerAPI } from '../../../lib/api/surebanker';
import { 
  UserPlus, 
  Fingerprint, 
  CreditCard, 
  CheckCircle, 
  XCircle, 
  Loader2,
  Eye,
  EyeOff,
  Phone,
  Mail,
  User,
  Calendar,
  MapPin,
  Building,
  Shield,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

interface SignupFormData {
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
  country: string;
  state: string;
  city: string;
  bvn: string;
  companyName: string;
  role: 'borrower' | 'lender';
}

export default function SignupPage() {
  const [step, setStep] = useState<'form' | 'bvn-verification' | 'account-linking' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bvnOtp, setBvnOtp] = useState('');
  const [linkedAccounts, setLinkedAccounts] = useState<any[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<any | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState<SignupFormData>({
    firstName: '',
    middleName: '',
    lastName: '',
    dateOfBirth: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    country: 'Nigeria',
    state: '',
    city: '',
    bvn: '',
    companyName: '',
    role: 'borrower'
  });

  const handleInputChange = (field: keyof SignupFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  const validateForm = () => {
    const required = ['firstName', 'lastName', 'dateOfBirth', 'phoneNumber', 'email', 'password', 'confirmPassword', 'bvn'];
    for (const field of required) {
      if (!formData[field as keyof SignupFormData]) {
        setError(`${field.charAt(0).toUpperCase() + field.slice(1)} is required`);
        return false;
      }
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }

    if (formData.bvn.length !== 11) {
      setError('BVN must be 11 digits');
      return false;
    }

    return true;
  };

  const handleBvnVerification = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError(null);

      // Step 1: Request BVN consent
      await sureBankerAPI.requestBvnConsent(formData.bvn, `signup-${Date.now()}`);
      
      // Step 2: Send OTP to phone
      await sureBankerAPI.sendPhoneOtp(formData.phoneNumber);
      
      setStep('bvn-verification');
    } catch (err: any) {
      setError(err.message || 'Failed to initiate BVN verification');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!bvnOtp) {
      setError('Please enter the OTP');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Step 3: Verify BVN with OTP
      await sureBankerAPI.verifyBvn(formData.bvn, bvnOtp);
      
      // Step 4: Lookup linked accounts
      const accountsResponse = await sureBankerAPI.lookupBvn(formData.bvn);
      setLinkedAccounts(accountsResponse.data);
      
      setStep('account-linking');
    } catch (err: any) {
      setError(err.message || 'Failed to verify BVN');
    } finally {
      setLoading(false);
    }
  };

  const handleAccountSelection = (account: any) => {
    setSelectedAccount(account);
  };

  const handleCompleteSignup = async () => {
    if (!selectedAccount) {
      setError('Please select an account');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Create user profile with SureBanker
      const onboardingData = {
        ...formData,
        Role: formData.role,
        appCode: 'SR', // SureRepay app code
        countryCode: 'NG'
      };

      const response = await sureBankerAPI.onboard(onboardingData);
      
      setStep('success');
    } catch (err: any) {
      setError(err.message || 'Failed to complete signup');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      middleName: '',
      lastName: '',
      dateOfBirth: '',
      phoneNumber: '',
      email: '',
      password: '',
      confirmPassword: '',
      country: 'Nigeria',
      state: '',
      city: '',
      bvn: '',
      companyName: '',
      role: 'borrower'
    });
    setStep('form');
    setError(null);
    setBvnOtp('');
    setLinkedAccounts([]);
    setSelectedAccount(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Link href="/" className="mr-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">Create Your Account</CardTitle>
          <p className="text-gray-600">Join SureRepay and start your financial journey</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-6">
            {[
              { key: 'form', label: 'Details', icon: User },
              { key: 'bvn-verification', label: 'BVN Verify', icon: Fingerprint },
              { key: 'account-linking', label: 'Link Account', icon: CreditCard },
              { key: 'success', label: 'Complete', icon: CheckCircle }
            ].map((stepInfo, index) => (
              <div key={stepInfo.key} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step === stepInfo.key 
                    ? 'bg-blue-600 text-white' 
                    : index < ['form', 'bvn-verification', 'account-linking', 'success'].indexOf(step)
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  <stepInfo.icon className="w-4 h-4" />
                </div>
                <span className={`ml-2 text-sm ${
                  step === stepInfo.key ? 'text-blue-600 font-medium' : 'text-gray-500'
                }`}>
                  {stepInfo.label}
                </span>
                {index < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    index < ['form', 'bvn-verification', 'account-linking', 'success'].indexOf(step)
                      ? 'bg-blue-200'
                      : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3 flex items-center">
              <XCircle className="w-4 h-4 text-red-600 mr-2" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}

          {/* Step 1: Signup Form */}
          {step === 'form' && (
            <div className="space-y-4">
              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div
                  onClick={() => handleInputChange('role', 'borrower')}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    formData.role === 'borrower'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <User className="w-5 h-5 mr-2 text-blue-600" />
                    <div>
                      <h3 className="font-medium">Borrower</h3>
                      <p className="text-sm text-gray-600">Apply for loans and manage repayments</p>
                    </div>
                  </div>
                </div>
                <div
                  onClick={() => handleInputChange('role', 'lender')}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    formData.role === 'lender'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-green-600" />
                    <div>
                      <h3 className="font-medium">Lender</h3>
                      <p className="text-sm text-gray-600">Lend money and manage borrowers</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Middle Name
                </label>
                <input
                  type="text"
                  value={formData.middleName}
                  onChange={(e) => handleInputChange('middleName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter middle name (optional)"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    BVN *
                  </label>
                  <input
                    type="text"
                    value={formData.bvn}
                    onChange={(e) => handleInputChange('bvn', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter 11-digit BVN"
                    maxLength={11}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 09012345678"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                      placeholder="Confirm password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Country"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="State"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="City"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter company name (optional)"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Link href="/auth/signin">
                  <Button className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                    Already have an account?
                  </Button>
                </Link>
                <Button
                  onClick={handleBvnVerification}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Fingerprint className="w-4 h-4 mr-2" />
                      Verify BVN
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: BVN Verification */}
          {step === 'bvn-verification' && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <div className="flex items-center">
                  <Fingerprint className="w-5 h-5 text-blue-600 mr-2" />
                  <h3 className="font-medium text-blue-800">BVN Verification</h3>
                </div>
                <p className="text-blue-700 text-sm mt-1">
                  We've sent a verification code to {formData.phoneNumber}. Please enter it below.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Verification Code
                </label>
                <input
                  type="text"
                  value={bvnOtp}
                  onChange={(e) => setBvnOtp(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                />
              </div>

              <div className="flex justify-between items-center">
                <Button
                  onClick={() => setStep('form')}
                  className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Back
                </Button>
                <div className="flex space-x-3">
                  <Button
                    onClick={() => sureBankerAPI.sendPhoneOtp(formData.phoneNumber)}
                    className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                  >
                    Resend Code
                  </Button>
                  <Button
                    onClick={handleVerifyOtp}
                    disabled={loading || !bvnOtp}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Verify Code'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Account Linking */}
          {step === 'account-linking' && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-md p-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <h3 className="font-medium text-green-800">BVN Verified Successfully!</h3>
                </div>
                <p className="text-green-700 text-sm mt-1">
                  We found {linkedAccounts.length} account(s) linked to this BVN. Please select the account you want to use.
                </p>
              </div>

              <div className="space-y-3">
                {linkedAccounts.map((account, index) => (
                  <div
                    key={index}
                    onClick={() => handleAccountSelection(account)}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedAccount?.accountnumber === account.accountnumber
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{account.accountname}</h4>
                        <p className="text-sm text-gray-600">
                          {account.BankName} • {account.accountnumber}
                        </p>
                        <p className="text-xs text-gray-500">
                          {account.AccountTypeName} • {account.AccountDesignationName}
                        </p>
                      </div>
                      {selectedAccount?.accountnumber === account.accountnumber && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-4">
                <Button
                  onClick={() => setStep('bvn-verification')}
                  className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Back
                </Button>
                <Button
                  onClick={handleCompleteSignup}
                  disabled={loading || !selectedAccount}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    'Complete Signup'
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Account Created Successfully!</h3>
              <p className="text-gray-600">
                Welcome to SureRepay! Your account has been created and you can now start using our platform.
              </p>
              <div className="bg-gray-50 rounded-md p-4">
                <p className="text-sm text-gray-600">
                  <strong>Role:</strong> {formData.role.charAt(0).toUpperCase() + formData.role.slice(1)}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Linked Account:</strong> {selectedAccount?.BankName} • {selectedAccount?.accountnumber}
                </p>
              </div>
              <div className="flex justify-center space-x-3 pt-4">
                <Link href="/auth/signin">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Sign In
                  </Button>
                </Link>
                <Link href={formData.role === 'borrower' ? '/borrower' : '/lenders'}>
                  <Button className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                    Go to Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
