import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DashboardPage } from '@/features/dashboard';
import { LiveMonitorPage } from '@/features/live-monitor';
import { ThreatDetectionPage } from '@/features/threat-detection';
import { ContextAnalysisPage } from '@/features/context-analysis';
import { PolicyEnforcementPage } from '@/features/policy-enforcement';
import { ToolSecurityPage } from '@/features/tool-security';
import { ApprovalsPage } from '@/features/approvals';
import { RiskAnalyticsPage } from '@/features/risk-analytics';
import { InvestigationsPage } from '@/features/investigations';
import { AuditLogsPage } from '@/features/audit-logs';
import { ApplicationsPage } from '@/features/applications';
import { IntegrationsPage } from '@/features/integrations';

const sections = [
  { id: 'dashboard', title: 'Overview', Page: DashboardPage },
  { id: 'live-monitor', title: 'Live Monitor', Page: LiveMonitorPage },
  { id: 'threat-detection', title: 'Threat Detection', Page: ThreatDetectionPage },
  { id: 'context-analysis', title: 'Context Analysis', Page: ContextAnalysisPage },
  { id: 'policy-enforcement', title: 'Policy Enforcement', Page: PolicyEnforcementPage },
  { id: 'tool-security', title: 'Tool Security', Page: ToolSecurityPage },
  { id: 'approvals', title: 'Approvals', Page: ApprovalsPage },
  { id: 'risk-analytics', title: 'Risk Analytics', Page: RiskAnalyticsPage },
  { id: 'investigations', title: 'Investigations', Page: InvestigationsPage },
  { id: 'audit-logs', title: 'Audit Logs', Page: AuditLogsPage },
  { id: 'applications', title: 'Applications', Page: ApplicationsPage },
  { id: 'integrations', title: 'Integrations', Page: IntegrationsPage },
] as const;

export default function WorkspacePage() {
  const { pathname } = useLocation();
  const activeSection = pathname === '/' ? 'dashboard' : pathname.slice(1);

  useEffect(() => {
    const target = document.getElementById(activeSection);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeSection]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-8">
      <header className="rounded-xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-[hsl(var(--surface))] to-[hsl(var(--surface))] p-5 md:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Prompt Wall</p>
        <h1 className="mt-2 text-2xl font-semibold">Security Operations Workspace</h1>
        <p className="mt-1 max-w-3xl text-sm text-[hsl(var(--muted))]">
          All security modules in one workspace. Scroll through the sections or choose a module from the sidebar.
        </p>
      </header>

      {sections.map(({ id, title, Page }) => (
        <section
          key={id}
          id={id}
          aria-label={title}
          className="scroll-mt-5 border-b border-[hsl(var(--border))] pb-8 last:border-0"
        >
          <Page />
        </section>
      ))}
    </div>
  );
}
