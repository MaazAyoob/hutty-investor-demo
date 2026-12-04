import React, { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { WebsiteHeader } from './WebsiteHeader';
import { WebsiteFooter } from './WebsiteFooter';
import { ToastContainer } from '../ui/Toast';
import { rateService } from '../../calculation-engine/data/rateService';
import { isInvestorDemoEnabled } from '../../config/demoMode';

import { motion } from 'framer-motion';

const InvestorDemoBanner: React.FC = () => {
  const navigate = useNavigate();
  if (!isInvestorDemoEnabled()) return null;

  return (
    <div
      data-testid="investor-demo-banner"
      className="shrink-0 bg-[#1B3D34] text-white border-b border-white/15 px-3 sm:px-6 py-1.5 text-[11px] z-50 print:hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded bg-[#F28C28] text-white font-mono font-bold text-[10px] uppercase tracking-wider shrink-0">
            Investor Demo
          </span>
          <span className="text-white/90 truncate">
            Hutty 2.0 Historical Showcase &bull; Local Sample Data &bull; Payments &amp; Bookings Simulated (₹0 Charged)
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0 font-semibold">
          <button
            type="button"
            onClick={() => navigate('/calculator')}
            className="text-white/90 hover:text-[#F28C28] transition-colors cursor-pointer underline underline-offset-2"
          >
            8-Step Calculator
          </button>
          <button
            type="button"
            onClick={() => navigate('/account')}
            className="text-white/90 hover:text-[#F28C28] transition-colors cursor-pointer underline underline-offset-2"
          >
            Demo Account
          </button>
          <button
            type="button"
            onClick={() => navigate('/report')}
            className="text-white/90 hover:text-[#F28C28] transition-colors cursor-pointer underline underline-offset-2"
          >
            Sample Report
          </button>
        </div>
      </div>
    </div>
  );
};

export const AppLayout: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Sync active rate overrides and configuration from backend on initial mount
    rateService.syncWithServer();

    // Re-sync whenever the window regains focus (e.g. after changing price in an Admin tab)
    const handleFocus = () => {
      rateService.syncWithServer();
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const isCalculatorRoute = location.pathname === '/calculator' || location.pathname === '/planner';

  // Calculator wizard manages its own minimalist top bar & sticky bottom bar
  if (isCalculatorRoute) {
    return (
      <div className="h-screen max-h-screen overflow-hidden bg-[#F8F8F6] flex flex-col font-sans antialiased text-[#1B3D34]">
        <InvestorDemoBanner />
        <main className="flex-1 min-h-0 w-full min-w-0 flex flex-col overflow-hidden">
          <Outlet />
        </main>
        <ToastContainer />
      </div>
    );
  }

  // All other pages (Landing, Dashboard, Report, etc.) share the clean architectural header & footer
  return (
    <div className="min-h-screen bg-[#F8F8F6] flex flex-col font-sans antialiased text-[#1B3D34]">
      <InvestorDemoBanner />
      <WebsiteHeader />
      <main className="flex-1 w-full min-w-0">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <Outlet />
        </motion.div>
      </main>
      <WebsiteFooter />
      <ToastContainer />
    </div>
  );
};
