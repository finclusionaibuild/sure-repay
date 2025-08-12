'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, Button, Input, Label } from '@repo/ui';
import { UserRole } from '@repo/core';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

const mockUsers = [
  { email: 'borrower@demo.com', password: 'demo123', role: 'BORROWER', name: 'John Borrower' },
  { email: 'lender@demo.com', password: 'demo123', role: 'LENDER', name: 'Quick Loans Ltd' },
  { email: 'guarantor@demo.com', password: 'demo123', role: 'GUARANTOR', name: 'Sarah Guarantor' },
  { email: 'admin@demo.com', password: 'admin123', role: 'ADMIN', name: 'Platform Admin' },
  { email: 'superadmin@demo.com', password: 'super123', role: 'SUPER_ADMIN', name: 'Super Admin' },
  { email: 'demo@demo.com', password: 'demo123', role: 'DEMO', name: 'Demo User' },
];

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const roleParam = searchParams.get('role');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Mock authentication
      const user = mockUsers.find(u => u.email === email && u.password === password);
      
      if (!user) {
        setError('Invalid email or password');
        setIsLoading(false);
        return;
      }

      // Simulate NextAuth sign in
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Authentication failed');
      } else {
        // Redirect based on user role
        const redirectUrl = getRoleBasedRedirect(user.role as UserRole);
        router.push(redirectUrl);
      }
    } catch (error) {
      setError('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const getRoleBasedRedirect = (role: UserRole): string => {
    switch (role) {
      case UserRole.BORROWER:
        return '/borrower';
      case UserRole.LENDER:
        return '/lender';
      case UserRole.GUARANTOR:
        return '/guarantor';
      case UserRole.ADMIN:
      case UserRole.SUPER_ADMIN:
        return '/admin';
      case UserRole.DEMO:
        return '/demo';
      default:
        return '/';
    }
  };

  const quickLogin = (userEmail: string) => {
    const user = mockUsers.find(u => u.email === userEmail);
    if (user) {
      setEmail(user.email);
      setPassword(user.password);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-primary">SureRepay</h1>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Welcome back</h2>
          <p className="text-gray-600">Sign in to your account to continue</p>
        </div>

        {/* Sign In Form */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Users */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Demo Users</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {mockUsers.slice(0, 4).map((user) => (
                <Button
                  key={user.email}
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin(user.email)}
                  className="text-xs"
                >
                  {user.role.toLowerCase().replace('_', ' ')}
                </Button>
              ))}
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">
              Click to auto-fill credentials
            </p>
          </CardContent>
        </Card>

        {/* Footer Links */}
        <div className="text-center space-y-2">
          <Link href="/" className="text-sm text-primary hover:underline">
            ← Back to Home
          </Link>
          <div className="text-xs text-gray-500">
            Don't have an account? Contact your administrator
          </div>
        </div>
      </div>
    </div>
  );
}