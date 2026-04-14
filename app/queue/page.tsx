'use client';

import { DEMO_TICKETS } from '@/lib/demo-data';
import { Badge } from '@/components/ui/badge';
import { Clock, AlertCircle } from 'lucide-react';

const severityColors: Record<string, string> = {
  P0: 'severity-p0',
  P1: 'severity-p1',
  P2: 'severity-p2',
  P3: 'severity-p3',
};

const statusColors: Record<string, string> = {
  NEW: 'status-new',
  TRIAGED: 'status-triaged',
  IN_PROGRESS: 'status-in-progress',
  RESOLVED: 'status-resolved',
};

export default function QueuePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Ticket Queue</h1>
        <p className="text-white/60">All {DEMO_TICKETS.length} tickets across all statuses</p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-white/10 bg-surface-3">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-white/80">ID</th>
                <th className="px-6 py-3 text-left font-semibold text-white/80">Summary</th>
                <th className="px-6 py-3 text-left font-semibold text-white/80">Severity</th>
                <th className="px-6 py-3 text-left font-semibold text-white/80">Status</th>
                <th className="px-6 py-3 text-left font-semibold text-white/80">Category</th>
                <th className="px-6 py-3 text-left font-semibold text-white/80">SLA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {DEMO_TICKETS.map((ticket) => {
                const slaDue = new Date(ticket.slaDueAt);
                const now = new Date();
                const breached = ticket.status !== 'RESOLVED' && slaDue < now && !ticket.slaPausedAt;
                const minutesLeft = Math.floor((slaDue.getTime() - now.getTime()) / (60 * 1000));

                return (
                  <tr key={ticket.id} className="hover:bg-surface-3/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-accent-cyan">{ticket.ticketId}</td>
                    <td className="px-6 py-4 text-white/80">{ticket.summary}</td>
                    <td className="px-6 py-4">
                      <span className={`severity-badge ${severityColors[ticket.severity]}`}>
                        {ticket.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`status-badge ${statusColors[ticket.status]}`}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-white/60">{ticket.category}</td>
                    <td className="px-6 py-4">
                      {breached ? (
                        <div className="flex items-center gap-2 text-sev-p0">
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-xs font-mono">BREACHED</span>
                        </div>
                      ) : ticket.status === 'RESOLVED' ? (
                        <span className="text-green-400 text-xs font-mono">CLOSED</span>
                      ) : (
                        <div className="flex items-center gap-1 text-white/60">
                          <Clock className="w-4 h-4" />
                          <span className="text-xs font-mono">{minutesLeft}m</span>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
