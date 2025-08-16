// SureBanker API Integration Service
// Complete integration for lenders platform

const API_BASE_URL = 'https://sure-verify.surebanker.ai/api';

export interface SureBankerConfig {
  baseUrl?: string;
  apiKey?: string;
}

export interface OnboardingRequest {
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  phoneNumber: string;
  email: string;
  country: string;
  state: string;
  city: string;
  password: string;
  confirmPassword: string;
  Role: 'lender' | 'employee' | 'admin';
  appCode: string;
  countryCode: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  refresh_token?: string;
  user: {
    email: string;
    firstName: string;
    lastName: string;
    companyName: string;
    id: number;
    finclusionId: string;
    userType: string;
    slug: string;
    apps: string[];
  };
  otp?: string;
  otpEmail?: string;
  isExist?: boolean;
}

export interface BvnVerificationRequest {
  bvn: string;
  otp: string;
}

export interface BvnConsentRequest {
  bvn: string;
  reference: string;
}

export interface BvnLookupRequest {
  bvn: string;
}

export interface BvnAccount {
  accountname: string;
  accountnumber: string;
  accountDesignation: string;
  accountstatus: string;
  accounttype: string;
  institution: string;
  branch: string;
  accounttier: string;
  nipCode: string;
  BankCode: string;
  BankName: string;
  AccountDesignationName: string;
  AccountTypeName: string;
}

export interface BvnLookupResponse {
  status: string;
  message: string;
  data: BvnAccount[];
}

export interface CreateMandateRequest {
  reference: string;
  payerBank: string;
  payerAccountNumber: string;
  payerPhone: string;
  payerEmailAddress: string;
  payerAddress: string;
  receiverBank: string;
  receiverAccountNumber: string;
  amount: string;
  startDate: string;
  endDate: string;
  frequency: string;
}

export interface MandateResponse {
  status: string;
  message: string;
  data: {
    mandateCode: string;
  };
}

export interface MandateStatusResponse {
  status: string;
  message: string;
  data: {
    mandateState: string;
    mandateWorkflowStatus: string;
    mandateWorkflowStatusDescription: string;
  };
}

export interface DebitRequest {
  amount: string;
  narration: string;
  mandateReference: string;
  transactionReference: string;
}

export interface DebitResponse {
  status: string;
  message: string;
  data: {
    sessionId: string;
    paymentReference: string;
    mandateCode: string;
  };
}

export interface KycStatusResponse {
  tier1Status: string;
  tier2Status: string;
  overallStatus: string;
  completedVerifications: string[];
  pendingVerifications: string[];
}

export interface LivelinessResponse {
  success: boolean;
  message: string;
  data: any;
  sessionId: string;
}

export class SureBankerAPI {
  private baseUrl: string;
  private token: string | null = null;

  constructor(config: SureBankerConfig = {}) {
    this.baseUrl = config.baseUrl || API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Authentication Methods
  async onboard(data: OnboardingRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/onboard', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    if (response.token) {
      this.token = response.token;
    }
    
    return response;
  }

  async logout(): Promise<void> {
    await this.request('/auth/logout', { method: 'POST' });
    this.token = null;
  }

  async refreshToken(): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/refresh-token', {
      method: 'POST',
    });
    
    if (response.token) {
      this.token = response.token;
    }
    
    return response;
  }

  async updateUser(finclusionId: string, data: Partial<OnboardingRequest>): Promise<AuthResponse> {
    return this.request<AuthResponse>(`/auth/update-user/${finclusionId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // OTP Methods
  async sendEmailOtp(email: string): Promise<void> {
    await this.request('/auth/send-email-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async sendPhoneOtp(phone: string): Promise<void> {
    await this.request('/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  }

  async verifyEmailOtp(email: string, otp: string): Promise<void> {
    await this.request('/auth/verify-email-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  }

  async verifyPhoneOtp(phone: string, otp: string): Promise<void> {
    await this.request('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, otp }),
    });
  }

  // KYC Methods
  async verifyBvn(bvn: string, otp: string): Promise<LivelinessResponse> {
    return this.request<LivelinessResponse>('/kyc/tier-one/bvn', {
      method: 'POST',
      body: JSON.stringify({ bvn, otp }),
    });
  }

  async initiateLiveliness(): Promise<LivelinessResponse> {
    return this.request<LivelinessResponse>('/kyc/tier-one/liveliness', {
      method: 'POST',
    });
  }

  async checkLivelinessStatus(sessionId: string): Promise<LivelinessResponse> {
    return this.request<LivelinessResponse>(`/kyc/tier-one/liveliness/${sessionId}`, {
      method: 'GET',
    });
  }

  async verifyNin(nin: string, proFinclusionId: string): Promise<LivelinessResponse> {
    return this.request<LivelinessResponse>('/kyc/tier-two/nin', {
      method: 'POST',
      body: JSON.stringify({ nin, proFinclusionId }),
    });
  }

  async verifyCac(cac: string, proFinclusionId: string): Promise<LivelinessResponse> {
    return this.request<LivelinessResponse>('/kyc/tier-two/cac', {
      method: 'POST',
      body: JSON.stringify({ cac, proFinclusionId }),
    });
  }

  async getKycStatus(): Promise<KycStatusResponse> {
    return this.request<KycStatusResponse>('/kyc/status', {
      method: 'GET',
    });
  }

  // BVN Services
  async requestBvnConsent(bvn: string, reference: string): Promise<any> {
    return this.request('/vfd-bvn/consent', {
      method: 'POST',
      body: JSON.stringify({ bvn, reference }),
    });
  }

  async lookupBvn(bvn: string): Promise<BvnLookupResponse> {
    return this.request<BvnLookupResponse>('/vfd-bvn/lookup', {
      method: 'POST',
      body: JSON.stringify({ bvn }),
    });
  }

  async getBvnHistory(bvn?: string): Promise<any> {
    const params = bvn ? `?bvn=${bvn}` : '';
    return this.request(`/vfd-bvn/history${params}`, {
      method: 'GET',
    });
  }

  // Mandate Methods
  async createMandate(data: CreateMandateRequest): Promise<MandateResponse> {
    return this.request<MandateResponse>('/mandate/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getMandateStatus(reference: string): Promise<MandateStatusResponse> {
    return this.request<MandateStatusResponse>(`/mandate/status?reference=${reference}`, {
      method: 'GET',
    });
  }

  async getAccountBalance(reference: string): Promise<any> {
    return this.request(`/mandate/accountBalance?reference=${reference}`, {
      method: 'GET',
    });
  }

  async debitAccount(data: DebitRequest): Promise<DebitResponse> {
    return this.request<DebitResponse>('/mandate/debit', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Identity Verification
  async verifyIdentity(type: string, value: string): Promise<any> {
    return this.request('/verification', {
      method: 'POST',
      body: JSON.stringify({ type, value }),
    });
  }

  // Utility Methods
  setToken(token: string): void {
    this.token = token;
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }
}

// Export singleton instance
export const sureBankerAPI = new SureBankerAPI();

// All types are already exported above
