import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@/app/layouts/MainLayout';
import WorkspacePage from '@/features/workspace/WorkspacePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <WorkspacePage /> },
      { path: 'dashboard', element: <WorkspacePage /> },
      { path: 'live-monitor', element: <WorkspacePage /> },
      { path: 'threat-detection', element: <WorkspacePage /> },
      { path: 'context-analysis', element: <WorkspacePage /> },
      { path: 'policy-enforcement', element: <WorkspacePage /> },
      { path: 'tool-security', element: <WorkspacePage /> },
      { path: 'approvals', element: <WorkspacePage /> },
      { path: 'risk-analytics', element: <WorkspacePage /> },
      { path: 'investigations', element: <WorkspacePage /> },
      { path: 'audit-logs', element: <WorkspacePage /> },
      { path: 'applications', element: <WorkspacePage /> },
      { path: 'integrations', element: <WorkspacePage /> },
      { path: '*', element: <div className="p-6 text-slate-400">Not found.</div> },
    ],
  },
]);