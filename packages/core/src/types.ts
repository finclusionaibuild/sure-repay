import { z } from 'zod';

export enum UserRole {
  BORROWER = 'BORROWER',
  LENDER = 'LENDER',
  GUARANTOR = 'GUARANTOR',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
  DEMO = 'DEMO'
}

export enum UserStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  BLACKLISTED = 'BLACKLISTED'
}

export enum MandateStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  FAILED = 'FAILED',
  REVOKED = 'REVOKED',
  EXPIRED = 'EXPIRED'
}

export enum RepaymentStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  ESCALATED = 'ESCALATED',
  CANCELLED = 'CANCELLED'
}

export enum LoanStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  DEFAULTED = 'DEFAULTED',
  REJECTED = 'REJECTED'
}

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED'
}

export enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

// Zod Schemas
export const UserProfileSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  phone: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  role: z.nativeEnum(UserRole),
  status: z.nativeEnum(UserStatus),
  nin: z.string().optional(),
  bvn: z.string().optional(),
  selfieUrl: z.string().url().optional(),
  isVerified: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const AccountSchema = z.object({
  id: z.string(),
  userId: z.string(),
  institution: z.string(),
  accountNumber: z.string(),
  accountName: z.string(),
  bankCode: z.string(),
  bvnLinked: z.boolean().default(false),
  isFallback: z.boolean().default(false),
  isPrimary: z.boolean().default(false),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
});

export const MandateSchema = z.object({
  id: z.string(),
  borrowerId: z.string(),
  lenderId: z.string(),
  accountId: z.string(),
  amount: z.number().positive(),
  frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY']),
  startDate: z.date(),
  endDate: z.date(),
  status: z.nativeEnum(MandateStatus),
  providerRef: z.string().optional(),
  maxRetries: z.number().default(3),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const RepaymentSchema = z.object({
  id: z.string(),
  mandateId: z.string(),
  amount: z.number().positive(),
  scheduledDate: z.date(),
  processedDate: z.date().optional(),
  status: z.nativeEnum(RepaymentStatus),
  attemptNo: z.number().default(1),
  failureReason: z.string().optional(),
  providerRef: z.string().optional(),
  createdAt: z.date(),
});

export const LoanSchema = z.object({
  id: z.string(),
  borrowerId: z.string(),
  lenderId: z.string(),
  amount: z.number().positive(),
  interestRate: z.number(),
  duration: z.number().positive(),
  purpose: z.string(),
  status: z.nativeEnum(LoanStatus),
  guarantorId: z.string().optional(),
  mandateId: z.string().optional(),
  createdAt: z.date(),
  approvedAt: z.date().optional(),
  dueDate: z.date(),
});

export const GuarantorLinkSchema = z.object({
  id: z.string(),
  borrowerId: z.string(),
  guarantorId: z.string(),
  loanId: z.string(),
  status: z.enum(['PENDING', 'ACCEPTED', 'REJECTED']),
  consentDate: z.date().optional(),
  fallbackAccounts: z.array(z.string()),
  createdAt: z.date(),
});

export const TicketSchema = z.object({
  id: z.string(),
  userId: z.string(),
  subject: z.string(),
  description: z.string(),
  category: z.enum(['MANDATE', 'DEBIT', 'IDENTITY', 'TECHNICAL', 'GENERAL']),
  status: z.nativeEnum(TicketStatus),
  priority: z.nativeEnum(TicketPriority),
  assignedTo: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const AlertSchema = z.object({
  id: z.string(),
  userId: z.string(),
  type: z.enum(['INFO', 'SUCCESS', 'WARNING', 'ERROR']),
  title: z.string(),
  message: z.string(),
  isRead: z.boolean().default(false),
  actionUrl: z.string().optional(),
  createdAt: z.date(),
});

export const BlacklistEntrySchema = z.object({
  id: z.string(),
  userId: z.string(),
  reason: z.string(),
  addedBy: z.string(),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
});

export const RatingSchema = z.object({
  id: z.string(),
  raterId: z.string(),
  ratedEntityId: z.string(),
  entityType: z.enum(['USER', 'LOAN', 'TRANSACTION', 'SERVICE']),
  rating: z.number().min(1).max(5),
  review: z.string().optional(),
  createdAt: z.date(),
});

export const ReferralSchema = z.object({
  id: z.string(),
  referrerId: z.string(),
  refereeId: z.string().optional(),
  code: z.string(),
  reward: z.number().default(0),
  isUsed: z.boolean().default(false),
  usedAt: z.date().optional(),
  createdAt: z.date(),
});

// TypeScript types
export type UserProfile = z.infer<typeof UserProfileSchema>;
export type Account = z.infer<typeof AccountSchema>;
export type Mandate = z.infer<typeof MandateSchema>;
export type Repayment = z.infer<typeof RepaymentSchema>;
export type Loan = z.infer<typeof LoanSchema>;
export type GuarantorLink = z.infer<typeof GuarantorLinkSchema>;
export type Ticket = z.infer<typeof TicketSchema>;
export type Alert = z.infer<typeof AlertSchema>;
export type BlacklistEntry = z.infer<typeof BlacklistEntrySchema>;
export type Rating = z.infer<typeof RatingSchema>;
export type Referral = z.infer<typeof ReferralSchema>;