/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServicePoint {
  id: string;
  name: string;
  category: 'Registration' | 'Clinical' | 'Administrative' | 'Triage' | 'Lab';
  status: 'optimal' | 'warning' | 'critical';
  queueLength: number;
  avgServiceTime: number; // in minutes
  currentStaff: number;
  capacity: number;
  predictedWaitTime: number; // in minutes
}

export interface QueueDataPoint {
  time: string;
  queueLength: number;
  arrivalRate: number;
  completionRate: number;
}

export interface FacilityState {
  servicePoints: ServicePoint[];
  globalMetrics: {
    totalActiveUsers: number;
    avgGlobalWaitTime: number;
    resourceEfficiency: number;
    bottleneckCount: number;
  };
  historicalData: Record<string, QueueDataPoint[]>;
}

export interface AIRecommendation {
  type: 'REALLOCATION' | 'PRIORITY_SHIFT' | 'WORKFLOW_ADJUSTMENT';
  title: string;
  description: string;
  impactScore: number;
  confidence: number;
}
