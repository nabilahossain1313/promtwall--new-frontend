export type Severity = 'low' | 'medium' | 'high' | 'critical';
export interface DetectionSignal { id: string; name: string; category: string; status: 'active' | 'disabled' | 'testing'; confidence: number; description: string }
export interface FalsePositiveReview { id: string; detection: string; application: string; reviewer: string; status: 'pending' | 'confirmed' | 'dismissed'; confidence: number }
