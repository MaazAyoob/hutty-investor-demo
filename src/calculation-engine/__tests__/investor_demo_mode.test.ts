// ==============================================================================
// Hutty 2.0 — Standalone Vercel Investor Demo Verification Suite
// Verifies API isolation, demo mode flags, 8-step calculator integrity,
// simulated unlocks/consultations, admin lockout, and SEO/Vercel settings.
// ==============================================================================

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'fs';
import path from 'path';

// Ensure localStorage mock is installed BEFORE zustand persist stores evaluate
vi.hoisted(() => {
  const store: Record<string, string> = {};
  Object.defineProperty(globalThis, 'localStorage', {
    value: {
      getItem: (k: string) => (k in store ? store[k] : null),
      setItem: (k: string, v: string) => { store[k] = String(v); },
      removeItem: (k: string) => { delete store[k]; },
      clear: () => { Object.keys(store).forEach((k) => delete store[k]); },
    },
    configurable: true,
    writable: true,
  });
});

import { isInvestorDemoEnabled, recordDemoUnlock, recordDemoConsultation, getDemoState, getDemoOverview } from '../../config/demoMode';
import { getApiUrl, isProductionBackendUrl } from '../../config/api';
import { runCalculator } from '../calculator';
import { EngineInput } from '../types';
import { useWizardStore, SAMPLE_ROOM_CONFIG } from '../../store/useWizardStore';
import { useCustomerAuthStore } from '../../store/useCustomerAuthStore';
import { useAdminStore } from '../../store/useAdminStore';
import { usePricingStore } from '../../store/usePricingStore';
import { useCatalogStore } from '../../store/useCatalogStore';
import { useConsultationStore } from '../../store/useConsultationStore';
import { rateService } from '../data/rateService';
import { fetchUserProjects, persistProject } from '../../services/projectApi';
import { fetchAccountOverview, fetchAccountPurchases, fetchAccountReports, fetchAccountConsultations } from '../../services/accountApi';
import { otpApi } from '../../services/otpApi';
import { STAGE_CONFIG } from '../../features/planner/PlannerPage';

describe('Hutty 2.0 — Standalone Vercel Investor Demo Suite', () => {
  const originalDemoFlag = process.env.VITE_INVESTOR_DEMO;
  const originalApiUrl = process.env.VITE_API_BASE_URL;

  beforeEach(() => {
    process.env.VITE_INVESTOR_DEMO = 'true';
    process.env.VITE_API_BASE_URL = 'https://hutty-api-st46.onrender.com';
  });

  afterEach(() => {
    if (originalDemoFlag === undefined) delete process.env.VITE_INVESTOR_DEMO;
    else process.env.VITE_INVESTOR_DEMO = originalDemoFlag;

    if (originalApiUrl === undefined) delete process.env.VITE_API_BASE_URL;
    else process.env.VITE_API_BASE_URL = originalApiUrl;
  });

  it('1. Enables Investor Demo strictly when VITE_INVESTOR_DEMO=true and blocks production API URLs', () => {
    expect(isInvestorDemoEnabled()).toBe(true);
    expect(isProductionBackendUrl('https://hutty-api-st46.onrender.com')).toBe(true);
    expect(isProductionBackendUrl('https://hutty-api.onrender.com')).toBe(true);

    const loginUrl = getApiUrl('/api/v1/auth/login');
    const pricingUrl = getApiUrl('/pricing/purchases');
    expect(loginUrl).toBe('/api/v1/auth/login');
    expect(pricingUrl).toBe('/api/v1/pricing/purchases');
    expect(loginUrl).not.toContain('hutty-api-st46.onrender.com');
    expect(pricingUrl).not.toContain('onrender.com');
  });

  it('2. Preserves non-demo API behavior when VITE_INVESTOR_DEMO is not set', () => {
    process.env.VITE_INVESTOR_DEMO = 'false';
    expect(isInvestorDemoEnabled()).toBe(false);
    process.env.VITE_API_BASE_URL = 'https://staging-api.example.com';
    expect(getApiUrl('/api/v1/health')).toBe('https://staging-api.example.com/api/v1/health');
  });

  it('3. Preserves all 8 original Hutty 2.0 calculator stages in PlannerPage', () => {
    expect(STAGE_CONFIG).toHaveLength(8);
    expect(STAGE_CONFIG.map((s) => s.label)).toEqual([
      'Your Plot',
      'Your Home',
      'Your Rooms',
      'Buildable Space',
      'Construction Style',
      'Finishes & Materials',
      'Your Estimate',
      'Detailed BOQ',
    ]);
  });

  it('4. Executes full 8-stage calculation engine deterministically offline', () => {
    const input: EngineInput = {
      city: 'Bangalore',
      authority: 'BBMP/BDA',
      plotLength: 40,
      plotWidth: 30,
      builtUpAreaPerFloor: 810,
      houseType: 'Duplex',
      floors: 2,
      parkingType: 'Normal Ground',
      carCount: 1,
      bikeCount: 2,
      evCharging: true,
      liftRequired: false,
      rooms: { ...SAMPLE_ROOM_CONFIG },
      qualityTier: 'Premium',
      materialBrands: {
        steel: 'Tata Tiscon',
        cement: 'UltraTech',
        masonry: 'Concrete Blocks',
        doors: 'Premium Teak',
        windows: 'Standard uPVC',
        flooring: 'Vitrified Tiles',
        bathroom: 'Jaquar',
        electrical: 'V-Guard',
        paint: 'Asian Paints',
      },
    };
    const res = runCalculator(input);
    expect(res.area.totalBUASqFt).toBeGreaterThan(0);
    expect(res.budget.totalProjectCost).toBeGreaterThan(0);
    expect(res.boq.length).toBeGreaterThan(10);
    expect(res.qaResult?.passed).toBe(true);
  });

  it('5. Supports 8-step wizard navigation boundaries (1..8) and sample config', () => {
    const store = useWizardStore.getState();
    store.startNewProject();
    store.setStep(1);
    expect(useWizardStore.getState().currentStep).toBe(1);
    store.setStep(8);
    expect(useWizardStore.getState().currentStep).toBe(8);
    expect(useWizardStore.getState().rooms.bedrooms).toBe(3);
  });

  it('6. Demo customer login works locally with zero network calls; Admin login is blocked', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const ok = await useCustomerAuthStore.getState().login('investor@example.com', 'unused');
    expect(ok).toBe(true);
    expect(useCustomerAuthStore.getState().isAuthenticated).toBe(true);
    expect(useCustomerAuthStore.getState().user?.email).toBe('investor@example.com');

    const adminOk = await useAdminStore.getState().login('Admin@123456', 'admin@hutty.in');
    expect(adminOk).toBe(false);
    expect(useAdminStore.getState().isAuthenticated).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('7. Blocks live payment initiation in usePricingStore and labels demo unlocks as DEMO (₹0)', async () => {
    await expect(
      usePricingStore.getState().initiatePurchase({
        tierCode: 'DETAILED_ESTIMATE_499',
        leadName: 'Demo',
        leadPhone: '9876543210',
        leadEmail: 'demo@hutty.in',
      })
    ).rejects.toThrow('LIVE_CHECKOUT_DISABLED_IN_DEMO');

    const unlock = recordDemoUnlock({
      tierCode: 'DETAILED_ESTIMATE_499',
      tierLabel: 'Detailed BOQ Report',
      featureCode: 'FULL_PDF_REPORT',
      projectId: 'demo_proj_koramangala_3bhk',
      projectName: 'Koramangala 3BHK Duplex (Sample)',
    });
    expect(unlock.reference).toMatch(/^DEMO-HT-PUR-/);
    expect(unlock.order.status).toBe('DEMO_UNLOCKED');
    expect(unlock.order.amountINR).toBe(0);
    expect(unlock.order.gateway).toBe('DEMO_MODE');

    const consult = recordDemoConsultation({
      consultantName: 'Ar. Vikramaditya Rao',
      consultantTitle: 'Principal Architect',
      consultantCategory: 'Architectural Design',
      topic: 'BBMP Setback Check',
      preferredDate: '2026-11-10',
      preferredTime: '11:00 AM',
    });
    expect(consult.publicReference).toMatch(/^DEMO-HT-CON-/);
    expect(consult.status).toBe('DEMO_SIMULATED');
    expect(consult.amountINR).toBe(0);

    const overview = getDemoOverview();
    expect(overview.metrics.projectsCount).toBeGreaterThanOrEqual(2);
    expect(getDemoState().purchases.length).toBeGreaterThanOrEqual(1);
  });

  it('8. Enforces noindex/nofollow, Vercel SPA config, and zero production API URLs in .env.production', () => {
    const root = path.resolve(__dirname, '../../..');

    const envProd = fs.readFileSync(path.join(root, '.env.production'), 'utf8');
    expect(envProd).toContain('VITE_INVESTOR_DEMO=true');
    expect(envProd).not.toContain('hutty-api-st46.onrender.com');

    const vercelJson = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
    expect(vercelJson.framework).toBe('vite');
    expect(vercelJson.buildCommand).toBe('npm run build');
    expect(vercelJson.outputDirectory).toBe('dist');
    expect(vercelJson.rewrites[0].destination).toBe('/index.html');
    expect(JSON.stringify(vercelJson.headers)).toContain('noindex, nofollow');

    const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    expect(indexHtml).toContain('name="robots" content="noindex, nofollow"');

    const robotsTxt = fs.readFileSync(path.join(root, 'public/robots.txt'), 'utf8');
    expect(robotsTxt).toContain('Disallow: /');
  });

  it('9. Disables all backend/network fetches across rateService, catalog, consultations, projects, account, and OTP in demo mode', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    await rateService.syncWithServer();
    await useCatalogStore.getState().fetchCatalog();
    await useConsultationStore.getState().fetchConsultants();
    await useConsultationStore.getState().fetchMyConsultations();
    await usePricingStore.getState().fetchTiers();

    const projects = await fetchUserProjects();
    expect(projects.length).toBeGreaterThanOrEqual(2);

    const saved = await persistProject({ name: 'Demo Test Villa', city: 'Bangalore', authority: 'BBMP/BDA' });
    expect(saved.name).toBe('Demo Test Villa');

    const overview = await fetchAccountOverview();
    expect(overview.metrics.projectsCount).toBeGreaterThanOrEqual(2);
    expect((await fetchAccountPurchases()).length).toBeGreaterThanOrEqual(1);
    expect((await fetchAccountReports()).length).toBeGreaterThanOrEqual(1);
    expect((await fetchAccountConsultations()).length).toBeGreaterThanOrEqual(1);

    const otpRes = await otpApi.sendOtp('9876543210', 'SIGNUP');
    expect(otpRes.success).toBe(true);

    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
