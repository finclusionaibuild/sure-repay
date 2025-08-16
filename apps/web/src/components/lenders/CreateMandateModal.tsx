'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '../../components/ui';
import { sureBankerAPI, type CreateMandateRequest, type MandateResponse } from '../../lib/api/surebanker';
import { 
  FileText, 
  User, 
  CreditCard, 
  Calendar,
  DollarSign,
  CheckCircle, 
  XCircle, 
  Loader2,
  Clock,
  AlertTriangle
} from 'lucide-react';

interface CreateMandateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (mandate: any) => void;
  selectedBorrower?: any;
}

interface MandateFormData {
  amount: string;
  frequency: string;
  startDate: string;
  endDate: string;
  narration: string;
  payerBank: string;
  payerAccountNumber: string;
  payerPhone: string;
  payerEmailAddress: string;
  payerAddress: string;
  receiverBank: string;
  receiverAccountNumber: string;
}

const FREQUENCY_OPTIONS = [
  { value: '1', label: 'Daily' },
  { value: '7', label: 'Weekly' },
  { value: '30', label: 'Monthly' },
  { value: '90', label: 'Quarterly' }
];

const BANK_CODES = [
  { code: '999999', name: 'Test Bank' },
  { code: '033', name: 'UBA Bank' },
  { code: '044', name: 'Access Bank' },
  { code: '058', name: 'GT Bank' },
  { code: '011', name: 'First Bank' },
  { code: '014', name: 'Mainstreet Bank' },
  { code: '023', name: 'Citi Bank' },
  { code: '032', name: 'Union Bank' },
  { code: '035', name: 'Wema Bank' },
  { code: '050', name: 'Ecobank' },
  { code: '057', name: 'Zenith Bank' },
  { code: '068', name: 'Standard Chartered' },
  { code: '070', name: 'Fidelity Bank' },
  { code: '076', name: 'Polaris Bank' },
  { code: '082', name: 'Keystone Bank' },
  { code: '084', name: 'Unity Bank' },
  { code: '085', name: 'First City Monument Bank' },
  { code: '100', name: 'Suntrust Bank' },
  { code: '101', name: 'Providus Bank' },
  { code: '102', name: 'Enterprise Bank' },
  { code: '103', name: 'Heritage Bank' },
  { code: '104', name: 'Keystone Bank' },
  { code: '105', name: 'Stanbic IBTC Bank' },
  { code: '106', name: 'Polaris Bank' },
  { code: '107', name: 'Unity Bank' },
  { code: '108', name: 'First City Monument Bank' },
  { code: '109', name: 'Suntrust Bank' },
  { code: '110', name: 'Providus Bank' },
  { code: '111', name: 'Enterprise Bank' },
  { code: '112', name: 'Heritage Bank' },
  { code: '113', name: 'Keystone Bank' },
  { code: '114', name: 'Stanbic IBTC Bank' },
  { code: '115', name: 'Polaris Bank' },
  { code: '116', name: 'Unity Bank' },
  { code: '117', name: 'First City Monument Bank' },
  { code: '118', name: 'Suntrust Bank' },
  { code: '119', name: 'Providus Bank' },
  { code: '120', name: 'Enterprise Bank' }
];

export default function CreateMandateModal({ isOpen, onClose, onSuccess, selectedBorrower }: CreateMandateModalProps) {
  const [step, setStep] = useState<'form' | 'review' | 'processing' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mandateResponse, setMandateResponse] = useState<MandateResponse | null>(null);

  const [formData, setFormData] = useState<MandateFormData>({
    amount: '',
    frequency: '30',
    startDate: '',
    endDate: '',
    narration: '',
    payerBank: '999999',
    payerAccountNumber: '',
    payerPhone: '',
    payerEmailAddress: '',
    payerAddress: '',
    receiverBank: '999999',
    receiverAccountNumber: ''
  });

  useEffect(() => {
    if (selectedBorrower) {
      setFormData(prev => ({
        ...prev,
        payerPhone: selectedBorrower.phoneNumber || '',
        payerEmailAddress: selectedBorrower.email || '',
        payerAddress: `${selectedBorrower.city || ''}, ${selectedBorrower.state || ''}, ${selectedBorrower.country || 'Nigeria'}`,
        payerAccountNumber: selectedBorrower.linkedAccount?.accountnumber || '',
        payerBank: selectedBorrower.linkedAccount?.BankCode || '999999'
      }));
    }
  }, [selectedBorrower]);

  const handleInputChange = (field: keyof MandateFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  const validateForm = () => {
    const required = ['amount', 'startDate', 'endDate', 'payerAccountNumber', 'payerPhone', 'payerEmailAddress'];
    for (const field of required) {
      if (!formData[field as keyof MandateFormData]) {
        setError(`${field.charAt(0).toUpperCase() + field.slice(1)} is required`);
        return false;
      }
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      setError('Amount must be a positive number');
      return false;
    }

    const startDate = new Date(formData.startDate);
    const endDate = new Date(formData.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (startDate < today) {
      setError('Start date cannot be in the past');
      return false;
    }

    if (endDate <= startDate) {
      setError('End date must be after start date');
      return false;
    }

    return true;
  };

  const handleReview = () => {
    if (!validateForm()) return;
    setStep('review');
  };

  const handleCreateMandate = async () => {
    try {
      setLoading(true);
      setError(null);
      setStep('processing');

      const reference = `rosapay-${Date.now()}`;
      
      const mandateData: CreateMandateRequest = {
        reference,
        payerBank: formData.payerBank,
        payerAccountNumber: formData.payerAccountNumber,
        payerPhone: formData.payerPhone,
        payerEmailAddress: formData.payerEmailAddress,
        payerAddress: formData.payerAddress,
        receiverBank: formData.receiverBank,
        receiverAccountNumber: formData.receiverAccountNumber,
        amount: formData.amount,
        startDate: new Date(formData.startDate).toLocaleDateString('en-GB'),
        endDate: new Date(formData.endDate).toLocaleDateString('en-GB'),
        frequency: formData.frequency
      };

      const response = await sureBankerAPI.createMandate(mandateData);
      setMandateResponse(response);
      setStep('success');
      onSuccess({
        ...response,
        borrowerName: selectedBorrower?.firstName + ' ' + selectedBorrower?.lastName,
        amount: parseFloat(formData.amount),
        frequency: FREQUENCY_OPTIONS.find(f => f.value === formData.frequency)?.label,
        startDate: formData.startDate,
        endDate: formData.endDate
      });
    } catch (err: any) {
      setError(err.message || 'Failed to create mandate');
      setStep('form');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: '',
      frequency: '30',
      startDate: '',
      endDate: '',
      narration: '',
      payerBank: '999999',
      payerAccountNumber: '',
      payerPhone: '',
      payerEmailAddress: '',
      payerAddress: '',
      receiverBank: '999999',
      receiverAccountNumber: ''
    });
    setStep('form');
    setError(null);
    setMandateResponse(null);
  };

  const formatCurrency = (amount: string) => {
    const num = parseFloat(amount);
    if (isNaN(num)) return '';
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(num);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Create Digital Mandate
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-6">
            {[
              { key: 'form', label: 'Details', icon: FileText },
              { key: 'review', label: 'Review', icon: User },
              { key: 'processing', label: 'Processing', icon: Clock },
              { key: 'success', label: 'Complete', icon: CheckCircle }
            ].map((stepInfo, index) => (
              <div key={stepInfo.key} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step === stepInfo.key 
                    ? 'bg-green-600 text-white' 
                    : index < ['form', 'review', 'processing', 'success'].indexOf(step)
                    ? 'bg-green-100 text-green-600'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  <stepInfo.icon className="w-4 h-4" />
                </div>
                <span className={`ml-2 text-sm ${
                  step === stepInfo.key ? 'text-green-600 font-medium' : 'text-gray-500'
                }`}>
                  {stepInfo.label}
                </span>
                {index < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    index < ['form', 'review', 'processing', 'success'].indexOf(step)
                      ? 'bg-green-200'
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

          {/* Step 1: Mandate Details Form */}
          {step === 'form' && (
            <div className="space-y-4">
              {selectedBorrower && (
                <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                  <div className="flex items-center">
                    <User className="w-5 h-5 text-blue-600 mr-2" />
                    <h3 className="font-medium text-blue-800">Selected Borrower</h3>
                  </div>
                  <p className="text-blue-700 text-sm mt-1">
                    {selectedBorrower.firstName} {selectedBorrower.lastName} • {selectedBorrower.email}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount (NGN) *
                  </label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter amount"
                    min="0"
                    step="0.01"
                  />
                  {formData.amount && (
                    <p className="text-sm text-gray-500 mt-1">
                      {formatCurrency(formData.amount)}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Frequency *
                  </label>
                  <select
                    value={formData.frequency}
                    onChange={(e) => handleInputChange('frequency', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {FREQUENCY_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleInputChange('endDate', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Narration
                </label>
                <input
                  type="text"
                  value={formData.narration}
                  onChange={(e) => handleInputChange('narration', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g., Loan repayment for business expansion"
                />
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Payer Account Details
                </h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bank *
                    </label>
                    <select
                      value={formData.payerBank}
                      onChange={(e) => handleInputChange('payerBank', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      {BANK_CODES.map(bank => (
                        <option key={bank.code} value={bank.code}>
                          {bank.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Account Number *
                    </label>
                    <input
                      type="text"
                      value={formData.payerAccountNumber}
                      onChange={(e) => handleInputChange('payerAccountNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter account number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.payerPhone}
                      onChange={(e) => handleInputChange('payerPhone', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g., 09012345678"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.payerEmailAddress}
                      onChange={(e) => handleInputChange('payerEmailAddress', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter email address"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <input
                    type="text"
                    value={formData.payerAddress}
                    onChange={(e) => handleInputChange('payerAddress', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter full address"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  onClick={onClose}
                  className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleReview}
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Review Mandate
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Review Mandate */}
          {step === 'review' && (
            <div className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <div className="flex items-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                  <h3 className="font-medium text-yellow-800">Review Mandate Details</h3>
                </div>
                <p className="text-yellow-700 text-sm mt-1">
                  Please review all details before creating the mandate. This action cannot be undone.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-600">Amount</p>
                    <p className="font-semibold text-lg">{formatCurrency(formData.amount)}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-600">Frequency</p>
                    <p className="font-semibold">
                      {FREQUENCY_OPTIONS.find(f => f.value === formData.frequency)?.label}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-600">Start Date</p>
                    <p className="font-semibold">{new Date(formData.startDate).toLocaleDateString()}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-600">End Date</p>
                    <p className="font-semibold">{new Date(formData.endDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-md">
                  <p className="text-sm text-gray-600">Payer Account</p>
                  <p className="font-semibold">
                    {BANK_CODES.find(b => b.code === formData.payerBank)?.name} • {formData.payerAccountNumber}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {formData.payerPhone} • {formData.payerEmailAddress}
                  </p>
                </div>

                {formData.narration && (
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-600">Narration</p>
                    <p className="font-semibold">{formData.narration}</p>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-4">
                <Button
                  onClick={() => setStep('form')}
                  className="border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Back to Edit
                </Button>
                <Button
                  onClick={handleCreateMandate}
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Create Mandate
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Processing */}
          {step === 'processing' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Creating Mandate...</h3>
              <p className="text-gray-600">
                Please wait while we process your mandate request with the bank.
              </p>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 'success' && mandateResponse && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Mandate Created Successfully!</h3>
              <p className="text-gray-600">
                Your digital mandate has been created and is pending bank approval.
              </p>
              
              <div className="bg-green-50 border border-green-200 rounded-md p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Mandate Code:</span>
                    <span className="font-mono text-sm font-semibold">{mandateResponse.data.mandateCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Amount:</span>
                    <span className="font-semibold">{formatCurrency(formData.amount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Frequency:</span>
                    <span className="font-semibold">
                      {FREQUENCY_OPTIONS.find(f => f.value === formData.frequency)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className="bg-yellow-100 text-yellow-800">Pending Approval</Badge>
                  </div>
                </div>
              </div>

              <div className="flex justify-center space-x-3 pt-4">
                <Button
                  onClick={() => {
                    resetForm();
                    onClose();
                  }}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Done
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
