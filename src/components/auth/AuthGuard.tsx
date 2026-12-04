import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useCustomerAuthStore } from '../../store/useCustomerAuthStore';
import { isInvestorDemoEnabled } from '../../config/demoMode';

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * Validates that a redirect path is internal and safe to prevent open redirect vulnerabilities.
 */
export function sanitizeRedirectUrl(url?: string | null): string {
  if (!url) return '/calculator';
  const trimmed = url.trim();
  // Must start with '/' and not '//' or 'http:' or 'https:' or 'javascript:'
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes(':')) {
    return trimmed;
  }
  return '/calculator';
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const location = useLocation();
  const { isAuthenticated, checkAuth, loginAsDemoCustomer } = useCustomerAuthStore();
  const demoMode = isInvestorDemoEnabled();

  useEffect(() => {
    if (demoMode && !isAuthenticated) {
      loginAsDemoCustomer();
      return;
    }
    checkAuth();
  }, [demoMode, isAuthenticated, checkAuth, loginAsDemoCustomer]);

  if (!isAuthenticated) {
    if (demoMode) {
      return null;
    }
    const returnUrl = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?redirect=${returnUrl}`} replace />;
  }

  return <>{children}</>;
};

