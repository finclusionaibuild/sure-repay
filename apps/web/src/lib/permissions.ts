import { UserRole } from './types';

export const PERMISSIONS = {
  // User Management
  'user:read': [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  'user:write': [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  'user:delete': [UserRole.SUPER_ADMIN],

  // Loan Management
  'loan:create': [UserRole.BORROWER, UserRole.LENDER],
  'loan:read': [UserRole.BORROWER, UserRole.LENDER, UserRole.GUARANTOR, UserRole.ADMIN, UserRole.SUPER_ADMIN],
  'loan:approve': [UserRole.LENDER, UserRole.ADMIN],
  'loan:reject': [UserRole.LENDER, UserRole.ADMIN],

  // Mandate Management
  'mandate:create': [UserRole.LENDER, UserRole.ADMIN],
  'mandate:approve': [UserRole.BORROWER],
  'mandate:revoke': [UserRole.BORROWER, UserRole.ADMIN],
  'mandate:execute': [UserRole.LENDER, UserRole.ADMIN],

  // Repayment Management
  'repayment:read': [UserRole.BORROWER, UserRole.LENDER, UserRole.GUARANTOR, UserRole.ADMIN, UserRole.SUPER_ADMIN],
  'repayment:retry': [UserRole.LENDER, UserRole.ADMIN],
  'repayment:escalate': [UserRole.LENDER, UserRole.ADMIN],

  // Guarantor Management
  'guarantor:read': [UserRole.BORROWER, UserRole.GUARANTOR, UserRole.ADMIN, UserRole.SUPER_ADMIN],
  'guarantor:consent': [UserRole.GUARANTOR],
  'guarantor:debit': [UserRole.LENDER, UserRole.ADMIN],

  // Support & Tickets
  'ticket:create': [UserRole.BORROWER, UserRole.LENDER, UserRole.GUARANTOR],
  'ticket:assign': [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  'ticket:resolve': [UserRole.ADMIN, UserRole.SUPER_ADMIN],

  // Blacklist Management
  'blacklist:read': [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  'blacklist:write': [UserRole.ADMIN, UserRole.SUPER_ADMIN],

  // System Administration
  'system:read': [UserRole.SUPER_ADMIN],
  'system:write': [UserRole.SUPER_ADMIN],
  'audit:read': [UserRole.ADMIN, UserRole.SUPER_ADMIN],

  // Demo Access
  'demo:access': [UserRole.DEMO, UserRole.ADMIN, UserRole.SUPER_ADMIN],
} as const;

export function hasPermission(userRole: UserRole, permission: keyof typeof PERMISSIONS): boolean {
  return PERMISSIONS[permission]?.includes(userRole) ?? false;
}

export function getUserPermissions(userRole: UserRole): string[] {
  return Object.entries(PERMISSIONS)
    .filter(([, roles]) => roles.includes(userRole))
    .map(([permission]) => permission);
}