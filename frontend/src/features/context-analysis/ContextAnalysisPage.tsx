import { ScanSearch } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function ContextAnalysisPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2"><ScanSearch size={18} className="text-cyan-400" /><h1 className="text-xl font-semibold">Context Analysis</h1></div>
      <p className="text-sm text-[hsl(var(--muted))]">Inspect request provenance, trust boundaries, and contextual risk.</p>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2"><Card title="Trust Boundaries"><p className="text-sm text-emerald-400">All request sources verified</p></Card><Card title="Contextual Risk"><p className="text-sm text-amber-400">Medium risk</p></Card></div>
    </div>
  );
}
