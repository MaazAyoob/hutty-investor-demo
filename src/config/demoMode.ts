// ==============================================================================
// Hutty 2.0 — Standalone Investor Demo Configuration & Local Sample Data Store
// Ensures zero production backend calls, zero real payments, and a polished
// client-only demonstration experience using Hutty 2.0's 8-step calculator.
// ==============================================================================

import type { CustomerUser } from '../store/useCustomerAuthStore';
import type { PersistedProject } from '../services/projectApi';
import type {
  AccountOverviewData,
  CustomerOrder,
  CustomerReport,
  CustomerConsultation,
} from '../services/accountApi';

const DEMO_STORAGE_KEY = 'hutty_investor_demo_state_v1';

/**
 * Returns true strictly when VITE_INVESTOR_DEMO === 'true'.
 * Safe across Vite browser builds and Node/Vitest environments.
 */
export function isInvestorDemoEnabled(): boolean {
  const metaEnv =
    typeof import.meta !== 'undefined' && (import.meta as any).env
      ? (import.meta as any).env
      : {};
  const procEnv =
    typeof process !== 'undefined' && process.env ? process.env : {};

  const flag = metaEnv.VITE_INVESTOR_DEMO ?? procEnv.VITE_INVESTOR_DEMO;
  if (typeof flag === 'string') {
    return flag.trim().toLowerCase() === 'true';
  }
  return false;
}

export const DEMO_SESSION_TOKEN = 'hutty_investor_demo_session_token';

export const DEMO_CUSTOMER_USER: CustomerUser = {
  id: 'demo_investor_001',
  name: 'Priya Sharma (Demo)',
  email: 'investor.demo@hutty.in',
  phone: '+91 98765 43210',
  phoneVerified: true,
  role: 'CUSTOMER',
  createdAt: '2026-10-29T09:00:00.000Z',
};

export interface DemoStoreState {
  projects: PersistedProject[];
  purchases: CustomerOrder[];
  reports: CustomerReport[];
  consultations: CustomerConsultation[];
}

function buildInitialDemoState(): DemoStoreState {
  return {
    projects: [
      {
        id: 'demo_proj_koramangala_3bhk',
        name: 'Koramangala 3BHK Duplex (Sample)',
        ownerId: DEMO_CUSTOMER_USER.id,
        city: 'Bangalore',
        authority: 'BBMP/BDA',
        status: 'SAVED',
        configuration: {
          plotLength: 40,
          plotWidth: 30,
          floors: 2,
          houseType: 'Duplex',
          parkingType: 'Normal Ground',
          carCount: 1,
          bikeCount: 2,
          evCharging: true,
          liftRequired: false,
          roomsJson: {
            bedrooms: 3,
            bathrooms: 3,
            living: 1,
            kitchen: 1,
            dining: 1,
            balcony: 1,
            pooja: 1,
            utility: 1,
            commonToilets: 0,
            office: 0,
            storeRoom: 0,
            terrace: 1,
          },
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
        },
        calculation: {
          totalBUASqFt: 1620,
          totalCostINR: 3888000,
          costPerSqFt: 2400,
          steelTonnes: 6.48,
          cementBags: 729,
          concreteCuM: 64.8,
          timelineMonths: 9,
        },
        createdAt: '2026-10-26T10:30:00.000Z',
        updatedAt: '2026-10-29T08:15:00.000Z',
      },
      {
        id: 'demo_proj_whitefield_4bhk',
        name: 'Whitefield 4BHK Triplex Villa (Sample)',
        ownerId: DEMO_CUSTOMER_USER.id,
        city: 'Bangalore',
        authority: 'BBMP/BDA',
        status: 'SAVED',
        configuration: {
          plotLength: 60,
          plotWidth: 40,
          floors: 3,
          houseType: 'Triplex',
          parkingType: 'Stilt',
          carCount: 2,
          bikeCount: 2,
          evCharging: true,
          liftRequired: true,
          roomsJson: {
            bedrooms: 4,
            bathrooms: 4,
            living: 2,
            kitchen: 1,
            dining: 1,
            balcony: 2,
            pooja: 1,
            utility: 1,
            commonToilets: 1,
            office: 1,
            storeRoom: 1,
            terrace: 1,
          },
          qualityTier: 'Luxury',
          materialBrands: {
            steel: 'Tata Tiscon',
            cement: 'UltraTech',
            masonry: 'AAC Blocks',
            doors: 'Premium Teak',
            windows: 'Luxury / Fenesta uPVC',
            flooring: 'Italian Marble',
            bathroom: 'Toto',
            electrical: 'Finolex / Polycab',
            paint: 'Asian Paints',
          },
        },
        calculation: {
          totalBUASqFt: 3850,
          totalCostINR: 10395000,
          costPerSqFt: 2700,
          steelTonnes: 16.2,
          cementBags: 1732,
          concreteCuM: 154,
          timelineMonths: 14,
        },
        createdAt: '2026-10-24T14:00:00.000Z',
        updatedAt: '2026-10-28T16:45:00.000Z',
      },
    ],
    purchases: [
      {
        id: 'demo_ord_001',
        reference: 'DEMO-HT-PUR-9021',
        type: 'DEMO_SIMULATED_UNLOCK',
        productName: 'Detailed BOQ Report (DEMO • ₹0 Charged)',
        amountINR: 0,
        status: 'DEMO_UNLOCKED',
        gateway: 'DEMO_MODE',
        gatewayPaymentId: 'demo_sim_no_charge',
        date: '2026-10-29T09:00:00.000Z',
        projectName: 'Koramangala 3BHK Duplex (Sample)',
        projectId: 'demo_proj_koramangala_3bhk',
      },
    ],
    reports: [
      {
        id: 'demo_rep_001',
        featureCode: 'FULL_PDF_REPORT',
        reportTitle: 'DEMO — Detailed BOQ & Engineering Dossier',
        tierCode: 'DETAILED_ESTIMATE_499',
        amountPaidINR: 0,
        projectId: 'demo_proj_koramangala_3bhk',
        projectName: 'Koramangala 3BHK Duplex (Sample)',
        city: 'Bangalore',
        active: true,
        unlockedAt: '2026-10-29T09:00:00.000Z',
        downloadUrl: '/report',
      },
    ],
    consultations: [
      {
        id: 'demo_cns_001',
        publicReference: 'DEMO-HT-CON-8812',
        topic: 'Structural & BBMP Setback Review (Sample)',
        status: 'DEMO_SIMULATED',
        preferredDate: '2026-11-05',
        preferredTime: '11:00 AM - 12:00 PM',
        confirmedDateTime: '2026-11-05T11:00:00+05:30',
        amountINR: 0,
        createdAt: '2026-10-28T11:00:00.000Z',
        consultant: {
          name: 'Ar. Vikramaditya Rao',
          title: 'Principal Residential Architect & BBMP Specialist',
          category: 'Architectural Design',
          profileImage: '',
        },
        paymentStatus: 'DEMO_SIMULATED',
      },
    ],
  };
}

let inMemoryDemoState: DemoStoreState | null = null;

export function getDemoState(): DemoStoreState {
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoStoreState;
        if (parsed && Array.isArray(parsed.projects)) {
          inMemoryDemoState = parsed;
          return parsed;
        }
      }
    } catch {
      // Fallback to memory store
    }
  }
  if (!inMemoryDemoState) {
    inMemoryDemoState = buildInitialDemoState();
  }
  return inMemoryDemoState;
}

function persistDemoState(state: DemoStoreState): void {
  inMemoryDemoState = state;
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }
}

export function getDemoOverview(): AccountOverviewData {
  const s = getDemoState();
  return {
    user: {
      id: DEMO_CUSTOMER_USER.id,
      email: DEMO_CUSTOMER_USER.email,
      name: DEMO_CUSTOMER_USER.name,
    },
    metrics: {
      projectsCount: s.projects.length,
      reportsCount: s.reports.length,
      ordersCount: s.purchases.length,
      consultationsCount: s.consultations.length,
    },
  };
}

export function upsertDemoProject(project: PersistedProject): PersistedProject {
  const s = getDemoState();
  const idx = s.projects.findIndex((p) => p.id === project.id);
  const nextProjects = [...s.projects];
  if (idx >= 0) {
    nextProjects[idx] = { ...nextProjects[idx], ...project, updatedAt: new Date().toISOString() };
  } else {
    nextProjects.unshift(project);
  }
  persistDemoState({ ...s, projects: nextProjects });
  return idx >= 0 ? nextProjects[idx] : project;
}

export function renameDemoProject(id: string, name: string): PersistedProject {
  const s = getDemoState();
  const nextProjects = s.projects.map((p) =>
    p.id === id ? { ...p, name, updatedAt: new Date().toISOString() } : p
  );
  persistDemoState({ ...s, projects: nextProjects });
  return nextProjects.find((p) => p.id === id) || nextProjects[0];
}

export function deleteDemoProject(id: string): void {
  const s = getDemoState();
  persistDemoState({
    ...s,
    projects: s.projects.filter((p) => p.id !== id),
  });
}

export function recordDemoUnlock(params: {
  tierCode: string;
  tierLabel: string;
  featureCode: string;
  projectId: string;
  projectName: string;
  city?: string;
}): { reference: string; order: CustomerOrder; report: CustomerReport } {
  const s = getDemoState();
  const reference = `DEMO-HT-PUR-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
  const isoNow = new Date().toISOString();

  const order: CustomerOrder = {
    id: `demo_ord_${Date.now()}`,
    reference,
    type: 'DEMO_SIMULATED_UNLOCK',
    productName: `${params.tierLabel} (DEMO • ₹0 Charged)`,
    amountINR: 0,
    status: 'DEMO_UNLOCKED',
    gateway: 'DEMO_MODE',
    gatewayPaymentId: 'demo_sim_no_charge',
    date: isoNow,
    projectName: params.projectName,
    projectId: params.projectId,
  };

  const report: CustomerReport = {
    id: `demo_rep_${Date.now()}`,
    featureCode: params.featureCode,
    reportTitle: `DEMO — ${params.tierLabel}`,
    tierCode: params.tierCode,
    amountPaidINR: 0,
    projectId: params.projectId,
    projectName: params.projectName,
    city: params.city || 'Bangalore',
    active: true,
    unlockedAt: isoNow,
    downloadUrl: '/report',
  };

  persistDemoState({
    ...s,
    purchases: [order, ...s.purchases],
    reports: [report, ...s.reports.filter((r) => !(r.projectId === params.projectId && r.featureCode === params.featureCode))],
  });

  return { reference, order, report };
}

export function recordDemoConsultation(params: {
  consultantName: string;
  consultantTitle: string;
  consultantCategory: string;
  topic: string;
  preferredDate: string;
  preferredTime: string;
}): CustomerConsultation {
  const s = getDemoState();
  const publicReference = `DEMO-HT-CON-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
  const entry: CustomerConsultation = {
    id: `demo_cns_${Date.now()}`,
    publicReference,
    topic: params.topic,
    status: 'DEMO_SIMULATED',
    preferredDate: params.preferredDate,
    preferredTime: params.preferredTime,
    amountINR: 0,
    createdAt: new Date().toISOString(),
    consultant: {
      name: params.consultantName,
      title: params.consultantTitle,
      category: params.consultantCategory,
    },
    paymentStatus: 'DEMO_SIMULATED',
  };
  persistDemoState({
    ...s,
    consultations: [entry, ...s.consultations],
  });
  return entry;
}
