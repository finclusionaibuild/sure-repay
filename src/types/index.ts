export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  bvn?: string;
  nin?: string;
  isVerified: boolean;
  createdAt: string;
  lastLogin?: string;
  status: 'active' | 'suspended' | 'pending';
}

export type UserRole = 'borrower' | 'lender' | 'guarantor' | 'admin' | 'superadmin' | 'demo';

export interface Loan {
  id: string;
  borrowerId: string;
  lenderId: string;
  amount: number;
  interestRate: number;
  duration: number; // in months
  purpose: string;
  status: 'pending' | 'approved' | 'active' | 'completed' | 'defaulted' | 'rejected';
  createdAt: string;
  approvedAt?: string;
  dueDate: string;
  repaymentSchedule: RepaymentSchedule[];
  guarantorId?: string;
  mandateId?: string;
}

export interface RepaymentSchedule {
  id: string;
  loanId: string;
  dueDate: string;
  amount: number;
  status: 'pending' | 'paid' | 'overdue' | 'failed';
  paidAt?: string;
  paidAmount?: number;
  attemptCount: number;
}

export interface Mandate {
  id: string;
  userId: string;
  accountNumber: string;
  bankCode: string;
  bankName: string;
  maxAmount: number;
  frequency: 'monthly' | 'weekly' | 'daily';
  status: 'active' | 'inactive' | 'suspended';
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface Guarantor {
  id: string;
  userId: string;
  guarantorUserId: string;
  loanId: string;
  status: 'pending' | 'accepted' | 'rejected';
  consentDate?: string;
  fallbackAccounts: FallbackAccount[];
}

export interface FallbackAccount {
  id: string;
  accountNumber: string;
  bankCode: string;
  bankName: string;
  priority: number;
  isActive: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId?: string;
  message: string;
  timestamp: string;
  type: 'text' | 'file' | 'system';
  isRead: boolean;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  description: string;
  category: 'mandate' | 'debit' | 'identity' | 'technical' | 'general';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  messages: ChatMessage[];
}

export interface BlacklistEntry {
  id: string;
  userId: string;
  reason: string;
  addedBy: string;
  addedAt: string;
  isActive: boolean;
}

export interface Rating {
  id: string;
  raterId: string;
  ratedEntityId: string;
  entityType: 'user' | 'loan' | 'transaction';
  rating: number;
  review?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}