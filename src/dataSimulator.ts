import { FacilityState, ServicePoint, QueueDataPoint } from './types';

const CATEGORIES = ['Registration', 'Clinical', 'Administrative', 'Triage', 'Lab'] as const;

export function generateInitialState(): FacilityState {
  const servicePoints: ServicePoint[] = [
    { id: '1', name: 'Main Triage', category: 'Triage', status: 'optimal', queueLength: 12, avgServiceTime: 8, currentStaff: 3, capacity: 5, predictedWaitTime: 32 },
    { id: '2', name: 'Reception A', category: 'Registration', status: 'warning', queueLength: 45, avgServiceTime: 5, currentStaff: 2, capacity: 4, predictedWaitTime: 90 },
    { id: '3', name: 'General Medicine', category: 'Clinical', status: 'critical', queueLength: 28, avgServiceTime: 15, currentStaff: 4, capacity: 6, predictedWaitTime: 105 },
    { id: '4', name: 'Phlebotomy Lab', category: 'Lab', status: 'optimal', queueLength: 5, avgServiceTime: 10, currentStaff: 2, capacity: 3, predictedWaitTime: 25 },
    { id: '5', name: 'Billing Desk', category: 'Administrative', status: 'optimal', queueLength: 8, avgServiceTime: 6, currentStaff: 2, capacity: 3, predictedWaitTime: 24 },
  ];

  const historicalData: Record<string, QueueDataPoint[]> = {};
  servicePoints.forEach(sp => {
    historicalData[sp.id] = generateHistory(sp.queueLength);
  });

  return {
    servicePoints,
    globalMetrics: {
      totalActiveUsers: 98,
      avgGlobalWaitTime: 55.2,
      resourceEfficiency: 78,
      bottleneckCount: 1,
    },
    historicalData,
  };
}

function generateHistory(currentLength: number): QueueDataPoint[] {
  const history: QueueDataPoint[] = [];
  const now = new Date();
  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 30 * 60000);
    const baseLength = Math.max(0, currentLength - Math.floor(Math.random() * 20) + Math.floor(Math.random() * 15));
    history.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      queueLength: baseLength,
      arrivalRate: Math.floor(Math.random() * 10) + 2,
      completionRate: Math.floor(Math.random() * 8) + 1,
    });
  }
  return history;
}

export function updateFacilityState(state: FacilityState): FacilityState {
  const updatedPoints = state.servicePoints.map(sp => {
    // Simulate real-time flux
    const arrival = Math.random() > 0.6 ? Math.floor(Math.random() * 3) : 0;
    const completed = Math.random() > 0.5 ? Math.floor(Math.random() * 2) : 0;
    const newQueue = Math.max(0, sp.queueLength + arrival - completed);
    
    let status: ServicePoint['status'] = 'optimal';
    if (newQueue > 30) status = 'critical';
    else if (newQueue > 15) status = 'warning';

    return {
      ...sp,
      queueLength: newQueue,
      status,
      predictedWaitTime: newQueue * sp.avgServiceTime / Math.max(1, sp.currentStaff),
    };
  });

  const bottleneckCount = updatedPoints.filter(p => p.status === 'critical').length;
  const totalActive = updatedPoints.reduce((acc, p) => acc + p.queueLength, 0);

  return {
    ...state,
    servicePoints: updatedPoints,
    globalMetrics: {
      ...state.globalMetrics,
      totalActiveUsers: totalActive,
      bottleneckCount,
      avgGlobalWaitTime: updatedPoints.reduce((acc, p) => acc + p.predictedWaitTime, 0) / updatedPoints.length,
    }
  };
}
