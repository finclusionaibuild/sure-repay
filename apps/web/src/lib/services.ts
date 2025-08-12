import { 
  UserProfile, 
  Account, 
  Mandate, 
  Repayment, 
  Loan, 
  GuarantorLink, 
  Ticket,
  Alert,
  Rating,
  Referral,
  UserRole 
} from './types';

export interface UserService {
  findById(id: string): Promise<UserProfile | null>;
  findByEmail(email: string): Promise<UserProfile | null>;
  create(user: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserProfile>;
  update(id: string, updates: Partial<UserProfile>): Promise<UserProfile>;
  delete(id: string): Promise<boolean>;
  verifyKYC(id: string, nin: string, bvn: string, selfieUrl?: string): Promise<boolean>;
}

export interface AccountService {
  findByUserId(userId: string): Promise<Account[]>;
  create(account: Omit<Account, 'id' | 'createdAt'>): Promise<Account>;
  setPrimary(userId: string, accountId: string): Promise<void>;
  addFallback(userId: string, accountId: string): Promise<void>;
  verify(accountId: string): Promise<boolean>;
}

export interface MandateService {
  findById(id: string): Promise<Mandate | null>;
  findByBorrowerId(borrowerId: string): Promise<Mandate[]>;
  findByLenderId(lenderId: string): Promise<Mandate[]>;
  create(mandate: Omit<Mandate, 'id' | 'createdAt' | 'updatedAt'>): Promise<Mandate>;
  activate(id: string): Promise<boolean>;
  revoke(id: string): Promise<boolean>;
  processRepayment(mandateId: string, amount: number): Promise<Repayment>;
}

export interface RepaymentService {
  findByMandateId(mandateId: string): Promise<Repayment[]>;
  retry(repaymentId: string): Promise<Repayment>;
  escalateToGuarantor(repaymentId: string): Promise<boolean>;
  markAsCompleted(repaymentId: string): Promise<void>;
}

export interface LoanService {
  findById(id: string): Promise<Loan | null>;
  findByBorrowerId(borrowerId: string): Promise<Loan[]>;
  findByLenderId(lenderId: string): Promise<Loan[]>;
  create(loan: Omit<Loan, 'id' | 'createdAt'>): Promise<Loan>;
  approve(id: string): Promise<boolean>;
  reject(id: string, reason: string): Promise<boolean>;
}

export interface GuarantorService {
  findByBorrowerId(borrowerId: string): Promise<GuarantorLink[]>;
  findByGuarantorId(guarantorId: string): Promise<GuarantorLink[]>;
  createLink(link: Omit<GuarantorLink, 'id' | 'createdAt'>): Promise<GuarantorLink>;
  acceptConsent(linkId: string): Promise<boolean>;
  processFallback(linkId: string, amount: number): Promise<boolean>;
}

export interface TicketService {
  findById(id: string): Promise<Ticket | null>;
  findByUserId(userId: string): Promise<Ticket[]>;
  findByAssignee(assigneeId: string): Promise<Ticket[]>;
  create(ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>): Promise<Ticket>;
  assign(ticketId: string, assigneeId: string): Promise<boolean>;
  resolve(ticketId: string): Promise<boolean>;
}

export interface AlertService {
  findByUserId(userId: string): Promise<Alert[]>;
  create(alert: Omit<Alert, 'id' | 'createdAt'>): Promise<Alert>;
  markAsRead(alertId: string): Promise<boolean>;
  markAllAsRead(userId: string): Promise<boolean>;
}

export interface RatingService {
  findByEntityId(entityId: string): Promise<Rating[]>;
  findByRaterId(raterId: string): Promise<Rating[]>;
  create(rating: Omit<Rating, 'id' | 'createdAt'>): Promise<Rating>;
  getAverageRating(entityId: string): Promise<number>;
}

export interface ReferralService {
  findByReferrerId(referrerId: string): Promise<Referral[]>;
  findByCode(code: string): Promise<Referral | null>;
  create(referral: Omit<Referral, 'id' | 'createdAt'>): Promise<Referral>;
  useReferral(code: string, refereeId: string): Promise<boolean>;
}

// RBAC Service
export interface RBACService {
  hasPermission(userId: string, resource: string, action: string): Promise<boolean>;
  getUserRoles(userId: string): Promise<UserRole[]>;
  assignRole(userId: string, role: UserRole): Promise<boolean>;
  revokeRole(userId: string, role: UserRole): Promise<boolean>;
}

// Event System
export interface DomainEvent {
  id: string;
  type: string;
  aggregateId: string;
  data: Record<string, any>;
  timestamp: Date;
}

export interface EventBus {
  publish(event: DomainEvent): Promise<void>;
  subscribe(eventType: string, handler: (event: DomainEvent) => Promise<void>): void;
}