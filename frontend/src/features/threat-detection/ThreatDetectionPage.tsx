import { ShieldAlert } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function ThreatDetectionPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2"><ShieldAlert size={18} className="text-cyan-400" /><h1 className="text-xl font-semibold">Threat Detection</h1></div>
      <p className="text-sm text-[hsl(var(--muted))]">Detection engine status, normalized signals, and false-positive review.</p>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card title="Detected Threats" subtitle="Last 24 hours"><p className="text-3xl font-semibold text-red-400">128</p></Card>
        <Card title="Blocked Actions" subtitle="Enforcement" ><p className="text-3xl font-semibold text-cyan-400">42</p></Card>
        <Card title="False Positive Rate" subtitle="Review queue"><p className="text-3xl font-semibold text-amber-400">3.2%</p></Card>
      </div>
    </div>
  );
}
