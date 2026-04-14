'use client';

import { getTicketsByStatus, DEMO_TECHNICIANS } from '@/lib/demo-data';
import { MapPin, Zap, TrendingUp } from 'lucide-react';

const severityColors: Record<string, string> = {
  P0: 'severity-p0',
  P1: 'severity-p1',
  P2: 'severity-p2',
  P3: 'severity-p3',
};

export default function DispatchPage() {
  const inProgress = getTicketsByStatus('IN_PROGRESS');
  const availableTechs = DEMO_TECHNICIANS.filter((t) => t.available);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Dispatch Management</h1>
        <p className="text-white/60">Real-time assignment and technician tracking</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="card p-6">
          <p className="text-white/60 text-sm">Active Tickets</p>
          <p className="text-3xl font-bold text-accent-cyan mt-2">{inProgress.length}</p>
        </div>
        <div className="card p-6">
          <p className="text-white/60 text-sm">Available Techs</p>
          <p className="text-3xl font-bold text-green-400 mt-2">{availableTechs.length}</p>
        </div>
        <div className="card p-6">
          <p className="text-white/60 text-sm">Avg Workload</p>
          <p className="text-3xl font-bold text-accent-cyan mt-2">
            {(DEMO_TECHNICIANS.reduce((sum, t) => sum + t.workload, 0) / DEMO_TECHNICIANS.length).toFixed(1)}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-white/60 text-sm">Total Technicians</p>
          <p className="text-3xl font-bold text-accent-cyan mt-2">{DEMO_TECHNICIANS.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active assignments */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-white">Active Assignments</h2>
          {inProgress.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-white/60">No active assignments</p>
            </div>
          ) : (
            inProgress.map((ticket) => {
              const tech = ticket.assignedTechId
                ? DEMO_TECHNICIANS.find((t) => t.id === ticket.assignedTechId)
                : null;

              return (
                <div key={ticket.id} className="card p-6 hover:bg-surface-3/80 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-accent-cyan font-semibold">
                          {ticket.ticketId}
                        </span>
                        <span className={`severity-badge ${severityColors[ticket.severity]}`}>
                          {ticket.severity}
                        </span>
                      </div>
                      <p className="text-white font-medium">{ticket.summary}</p>
                    </div>
                  </div>

                  {tech && (
                    <div className="mt-4 p-4 bg-surface-3 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-white/60">Assigned To</p>
                          <p className="text-white font-medium">{tech.name}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 text-white/60 text-sm">
                            <MapPin className="w-4 h-4" />
                            {tech.distance} km
                          </div>
                          <div className="flex items-center gap-2 text-white/60 text-sm mt-1">
                            <Zap className="w-4 h-4" />
                            {tech.workload}/6 load
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Available technicians */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Available Technicians</h2>
          {availableTechs.length === 0 ? (
            <div className="card p-6 text-center">
              <p className="text-white/60 text-sm">No available technicians</p>
            </div>
          ) : (
            <div className="space-y-3">
              {availableTechs
                .sort((a, b) => a.workload - b.workload)
                .map((tech) => (
                  <div key={tech.id} className="card p-4 hover:bg-surface-3/80 transition-colors">
                    <p className="font-medium text-white text-sm">{tech.name}</p>
                    <p className="text-xs text-white/60 mt-1">
                      <MapPin className="inline w-3 h-3 mr-1" />
                      {tech.distance} km
                    </p>

                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/60">Workload</span>
                        <span className="text-xs font-mono text-accent-cyan">
                          {tech.workload}/6
                        </span>
                      </div>
                      <div className="w-full bg-surface-4 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-green-500 to-yellow-500 h-1.5 rounded-full"
                          style={{ width: `${(tech.workload / 6) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {tech.skills.slice(0, 2).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 bg-accent-cyan/10 text-accent-cyan text-xs rounded"
                        >
                          {skill.split('_')[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
