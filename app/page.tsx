'use client';

import { getSLAMetrics, getTicketsByStatus } from '@/lib/demo-data';
import { AlertCircle, TrendingUp, Clock, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const metrics = getSLAMetrics();
  const newTickets = getTicketsByStatus('NEW');
  const triaged = getTicketsByStatus('TRIAGED');
  const inProgress = getTicketsByStatus('IN_PROGRESS');
  const resolved = getTicketsByStatus('RESOLVED');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-white/60">Operations overview and key metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/60 text-sm font-medium">SLA Compliance</p>
              <p className="text-3xl font-bold text-accent-cyan mt-2">
                {metrics.compliance.toFixed(0)}%
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent-cyan/50" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/60 text-sm font-medium">Breached SLAs</p>
              <p className="text-3xl font-bold text-sev-p0 mt-2">{metrics.breached}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-sev-p0/50" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/60 text-sm font-medium">At Risk</p>
              <p className="text-3xl font-bold text-sev-p2 mt-2">{metrics.atRisk}</p>
            </div>
            <Clock className="w-8 h-8 text-sev-p2/50" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/60 text-sm font-medium">Avg Resolution</p>
              <p className="text-3xl font-bold text-accent-cyan mt-2">
                {metrics.avgResolve}
                <span className="text-lg text-white/60 font-normal"> min</span>
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-accent-cyan/50" />
          </div>
        </div>
      </div>

      {/* Queue Status */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-white/60 text-xs font-semibold uppercase">New Tickets</p>
          <p className="text-2xl font-bold text-cyan-300 mt-2">{newTickets.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-white/60 text-xs font-semibold uppercase">Triaged</p>
          <p className="text-2xl font-bold text-violet-300 mt-2">{triaged.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-white/60 text-xs font-semibold uppercase">In Progress</p>
          <p className="text-2xl font-bold text-blue-300 mt-2">{inProgress.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-white/60 text-xs font-semibold uppercase">Resolved</p>
          <p className="text-2xl font-bold text-green-300 mt-2">{resolved.length}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Response Times</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-white/60">Avg Time to Triage</span>
            <span className="font-mono text-accent-cyan">{metrics.avgTriage} min</span>
          </div>
          <div className="border-t border-white/5 pt-4 flex items-center justify-between">
            <span className="text-white/60">Avg Time to Resolve</span>
            <span className="font-mono text-accent-cyan">{metrics.avgResolve} min</span>
          </div>
        </div>
      </div>

      {/* Demo Notice */}
      <div className="bg-accent-violet/10 border border-accent-violet/30 rounded-lg p-4">
        <p className="text-sm text-accent-violet font-medium">
          This is an interactive demo. Navigate using the sidebar to explore different views.
        </p>
      </div>
    </div>
  );
}
