'use client';

import { DEMO_TECHNICIANS, getTicketsByStatus } from '@/lib/demo-data';
import { Phone, MapPin, Zap, Award } from 'lucide-react';

export default function TechPWAPage() {
  const inProgress = getTicketsByStatus('IN_PROGRESS');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Technician Dashboard PWA</h1>
        <p className="text-white/60">Mobile-first field operations interface</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-xs text-white/60 uppercase">Total Techs</p>
          <p className="text-2xl font-bold text-accent-cyan mt-2">{DEMO_TECHNICIANS.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-white/60 uppercase">Available</p>
          <p className="text-2xl font-bold text-green-400 mt-2">
            {DEMO_TECHNICIANS.filter((t) => t.available).length}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-white/60 uppercase">On Shift</p>
          <p className="text-2xl font-bold text-blue-400 mt-2">{inProgress.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-white/60 uppercase">Avg Distance</p>
          <p className="text-2xl font-bold text-accent-cyan mt-2">
            {(DEMO_TECHNICIANS.reduce((sum, t) => sum + t.distance, 0) / DEMO_TECHNICIANS.length).toFixed(1)}
            <span className="text-sm ml-1">km</span>
          </p>
        </div>
      </div>

      {/* Technician grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEMO_TECHNICIANS.map((tech) => {
          const assignedTickets = inProgress.filter((t) => t.assignedTechId === tech.id);

          return (
            <div
              key={tech.id}
              className={`card p-6 transition-all hover:border-accent-cyan/30 ${
                !tech.available ? 'opacity-60' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{tech.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    {tech.available ? (
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    ) : (
                      <div className="w-2 h-2 bg-gray-500 rounded-full" />
                    )}
                    <span className="text-xs text-white/60">
                      {tech.available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-accent-cyan">{tech.matchScore}%</div>
                  <p className="text-xs text-white/60">Match Score</p>
                </div>
              </div>

              {/* Location and contact */}
              <div className="space-y-3 mb-4 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2 text-white/60">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{tech.distance} km away</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">Available for dispatch</span>
                </div>
              </div>

              {/* Workload */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-white/60 uppercase font-semibold">Workload</p>
                  <span className="text-sm font-mono text-accent-cyan">
                    {tech.workload}/6
                  </span>
                </div>
                <div className="w-full bg-surface-4 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      tech.workload <= 2
                        ? 'bg-green-500'
                        : tech.workload <= 4
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                    }`}
                    style={{ width: `${(tech.workload / 6) * 100}%` }}
                  />
                </div>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <p className="text-xs text-white/60 uppercase font-semibold mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {tech.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-accent-cyan/10 text-accent-cyan text-xs rounded-full"
                    >
                      {skill.split('_')[0]}
                    </span>
                  ))}
                </div>
              </div>

              {/* Assigned tickets */}
              {assignedTickets.length > 0 && (
                <div className="pt-4 border-t border-white/5">
                  <p className="text-xs text-white/60 uppercase font-semibold mb-2 flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    Active Tickets ({assignedTickets.length})
                  </p>
                  <div className="space-y-1">
                    {assignedTickets.map((ticket) => (
                      <p
                        key={ticket.id}
                        className="text-xs text-accent-cyan font-mono truncate"
                      >
                        {ticket.ticketId}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* PWA features notice */}
      <div className="card p-6 bg-accent-violet/5 border-accent-violet/20">
        <h3 className="font-semibold text-accent-violet mb-2 flex items-center gap-2">
          <Award className="w-5 h-5" />
          Progressive Web App Features
        </h3>
        <ul className="space-y-1 text-sm text-accent-violet/80">
          <li>• Offline-first incident tracking and form submissions</li>
          <li>• Real-time GPS location streaming to dispatch center</li>
          <li>• Photo/video capture for on-site documentation</li>
          <li>• Native app install prompt on mobile devices</li>
          <li>• Push notifications for new assignments</li>
        </ul>
      </div>
    </div>
  );
}
