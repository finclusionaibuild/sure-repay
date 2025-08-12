import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string(),
  NEXTAUTH_SECRET: z.string(),
  NEXTAUTH_URL: z.string().url(),
  
  // Feature Flags
  FEATURE_KYC: z.coerce.boolean().default(true),
  FEATURE_MANDATES: z.coerce.boolean().default(true),
  FEATURE_GUARANTOR: z.coerce.boolean().default(true),
  FEATURE_ALERTS: z.coerce.boolean().default(true),
  FEATURE_CHAT: z.coerce.boolean().default(true),
  FEATURE_DISPUTES: z.coerce.boolean().default(true),
  FEATURE_BLACKLIST: z.coerce.boolean().default(true),
  FEATURE_REPORTS: z.coerce.boolean().default(true),
  FEATURE_RATINGS: z.coerce.boolean().default(true),
  FEATURE_REFERRALS: z.coerce.boolean().default(true),
  FEATURE_ADS: z.coerce.boolean().default(true),
  FEATURE_REWARDS: z.coerce.boolean().default(true),
  FEATURE_POINTS: z.coerce.boolean().default(true),
  FEATURE_AFFILIATES: z.coerce.boolean().default(true),
  DEMO_MODE: z.coerce.boolean().default(false),

  // External Services
  IDCERTIFY_API_URL: z.string().url().optional(),
  NIBSS_API_URL: z.string().url().optional(),
  SUREBANKER_API_URL: z.string().url().optional(),
});

export type Env = z.infer<typeof envSchema>;

function createEnv() {
  const parsed = envSchema.safeParse(process.env);
  
  if (!parsed.success) {
    console.error('❌ Invalid environment variables:', parsed.error.flatten().fieldErrors);
    throw new Error('Invalid environment variables');
  }

  return parsed.data;
}

export const env = createEnv();

export const featureFlags = {
  KYC: env.FEATURE_KYC,
  MANDATES: env.FEATURE_MANDATES,
  GUARANTOR: env.FEATURE_GUARANTOR,
  ALERTS: env.FEATURE_ALERTS,
  CHAT: env.FEATURE_CHAT,
  DISPUTES: env.FEATURE_DISPUTES,
  BLACKLIST: env.FEATURE_BLACKLIST,
  REPORTS: env.FEATURE_REPORTS,
  RATINGS: env.FEATURE_RATINGS,
  REFERRALS: env.FEATURE_REFERRALS,
  ADS: env.FEATURE_ADS,
  REWARDS: env.FEATURE_REWARDS,
  POINTS: env.FEATURE_POINTS,
  AFFILIATES: env.FEATURE_AFFILIATES,
  DEMO_MODE: env.DEMO_MODE,
} as const;