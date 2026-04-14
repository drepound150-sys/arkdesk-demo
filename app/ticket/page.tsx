'use client';

import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown, Pause, Play, Plus, AlertTriangle, Clock, CheckCircle, Zap, Copy } from 'lucide-react';
import { getTicket, formatRelativeTime, updateTicket, RESOLVED_SIMILAR_TICKET } from '@/lib/demo-data';

const SEVERITY_COLORS: Record<string, string> = {
  P0: 'text-sev-p0 bg-sev-p0/10 border-sev-p0/30',
  P1: 'text-sev-p1 bg-sev-p1/10 border-sev-p1/30',
  P2: 'text-sev-p2 bg-sev-p2/10 border-sev-p2/30',
  P3: 'text-sev-p3 bg-sev-p3/10 border-sev-p3/30',
  P4: 'text-sev-p4 bg-sev-p4/10 border-sev-p4/30',
};

const PART_STATUS_COLORS: Record<string, string> = {
  needed: 'bg-amber-500/20 text-amber-300',
  ordered: 'bg-blue-500/20 text-blue-300',
  available: 'bg-emerald-500/20 text-emerald-300',
  installed: 'bg-slate-500/20 text-slate-300',
};

const EVENT_COLORS: Record<string, string> = {
  CREATED: 'bg-blue-500/20 text-blue-400',
  AI_TRIAGED: 'bg-purple-500/20 text-purple-400',
  DISPATCHED: 'bg-green-500/20 text-green-400',
  SLA_WARNING: 'bg-amber-500/20 text-amber-400',
  TECH_ACCEPTED: 'bg-emerald-500/20 text-emerald-400',
  STATUS_CHANGE: 'bg-cyan-500/20 text-cyan-400',
  PART_NEEDED: 'bg-orange-500/20 text-orange-400',
  NOTE: 'bg-gray-500/20 text-gray-400',
};

export default function TicketPage() {
  const [ticket, setTicket] = useState(getTicket('ARK-2847'));
  const [slaPaused, setSlaPaused] = useState(false);
  const [slaTimeRemaining, setSlaTimeRemaining] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    triage: true,
    sla: true,
    escalation: true,
    parts: true,
  });
  const [escalationLevel, setEscalationLevel] = useState(0);
  const [partStatuses, setPartStatuses] = useState(ticket?.parts.map(p => p.status) || []);
  const [showPartForm, setShowPartForm] = useState(false);
  const [pauseReason, setPauseReason] = useState('');

  useEffect(() => {
    if (!ticket) return;

    const interval = setInterval(() => {
      const now = new Date();
      let elapsedMs = now.getTime() - ticket.slaStartAt.getTime();

      if (slaPaused && ticket.slaPausedAt) {
        elapsedMs -= (ticket.slaTotalPausedMs || 0);
        elapsedMs -= (now.getTime() - ticket.slaPausedAt.getTime());
      } else if (!slaPaused && ticket.slaPausedAt && ticket.slaTotalPausedMs) {
        elapsedMs -= ticket.slaTotalPausedMs;
      }

      const remaining = Math.max(0, ticket.slaMs - elapsedMs);
      setSlaTimeRemaining(remaining);
    }, 500);

    return () => clearInterval(interval);
  }, [ticket, slaPaused]);

  if (!ticket) {
    return (
      <div className="min-h-screen bg-surface p-8 flex items-center justify-center">
        <p className="text-gray-400">Ticket not found</p>
      </div>
    );
  }

  const handlePauseSLA = () => {
    if (!slaPaused) {
      const updated = updateTicket(ticket.id, {
        ...ticket,
        slaPausedAt: new Date(),
      });
      if (updated) setTicket(updated);
    }
    setSlaPaused(true);
  };

  const handleResumeSLA = () => {
    if (slaPaused && ticket.slaPausedAt) {
      const pauseDuration = new Date().getTime() - ticket.slaPausedAt.getTime();
      const updated = updateTicket(ticket.id, {
        ...ticket,
        slaTotalPausedMs: (ticket.slaTotalPausedMs || 0) + pauseDuration,
        slaPausedAt: undefined,
      });
      if (updated) setTicket(updated);
    }
    setSlaPaused(false);
    setPauseReason('');
  };

  const handleAdvancePartStatus = (partId: string, index: number) => {
    const statuses = ['needed', 'ordered', 'available', 'installed'];
    const currentIndex = statuses.indexOf(partStatuses[index]);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    const newStatuses = [...partStatuses];
    newStatuses[index] = nextStatus;
    setPartStatuses(newStatuses);

    const updatedParts = ticket.parts.map((p, i) =>
      i === index ? { ...p, status: nextStatus as any } : p
    );
    const updated = updateTicket(ticket.id, { ...ticket, parts: updatedParts });
    if (updated) setTicket(updated);
  };

  const handleSimulateTimeout = () => {
    if (escalationLevel < 2) {
      setEscalationLevel(escalationLevel + 1);
      const updated = updateTicket(ticket.id, {
        ...ticket,
        escalationLevel: escalationLevel + 1,
      });
      if (updated) setTicket(updated);
    }
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const slaHours = Math.floor(slaTimeRemaining / 3600000);
  const slaMinutes = Math.floor((slaTimeRemaining % 3600000) / 60000);
  const slaPercent = Math.max(0, (slaTimeRemaining / ticket.slaMs) * 100);

  let slaColorClass = 'bg-emerald-500/20 border-emerald-500/30';
  if (slaPercent < 25) slaColorClass = 'bg-red-500/20 border-red-500/30';
  else if (slaPercent < 50) slaColorClass = 'bg-amber-500/20 border-amber-500/30';

  return (
    <div className="min-h-screen bg-surface p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <a href="/" className="text-accent-cyan hover:text-accent-cyan/80 text-sm font-medium mb-4 inline-block">
            Back to Queue
          </a>
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="font-mono text-accent-cyan text-lg mb-2">{ticket.id}</p>
              <h1 className="text-3xl font-bold text-white">{ticket.title}</h1>
            </div>
            <div className="flex gap-3">
              <span className={`px-4 py-2 rounded font-bold ${SEVERITY_COLORS[ticket.severity]}`}>
                {ticket.severity}
              </span>
              <span className="px-4 py-2 rounded bg-blue-500/20 text-blue-300 font-medium">
                {ticket.status}
              </span>
              <span className="px-4 py-2 rounded bg-purple-500/20 text-purple-300 font-medium">
                {ticket.queue.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Triage Analysis */}
            <div className="bg-surface-2 rounded-xl border border-gray-700">
              <button
                onClick={() => toggleSection('triage')}
                className="w-full flex items-center justify-between p-6 hover:bg-surface-2/80 transition"
              >
                <h2 className="text-lg font-semibold text-white">AI Triage Analysis</h2>
                {expandedSections.triage ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              {expandedSections.triage && (
                <div className="px-6 pb-6 space-y-4 border-t border-gray-700">
                  <div>
                    <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Summary</p>
                    <p className="text-white">{ticket.aiSummary}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Category</p>
                    <p className="text-white">{ticket.category}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Confidence</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-surface-3 rounded-full h-2">
                        <div
                          className="bg-accent-cyan h-2 rounded-full"
                          style={{ width: `${ticket.aiTriageConfidence}%` }}
                        />
                      </div>
                      <span className="text-sm font-mono text-accent-cyan">{ticket.aiTriageConfidence}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Severity Reasoning</p>
                    <p className="text-gray-300 text-sm">{ticket.riskFlags.join(', ')}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Next Actions</p>
                    <ol className="list-decimal list-inside space-y-1 text-white">
                      {ticket.aiNextActions.map((action, i) => (
                        <li key={i} className="text-sm">{action}</li>
                      ))}
                    </ol>
                  </div>
                  {ticket.riskFlags.length > 0 && (
                    <div>
                      <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Risk Flags</p>
                      <div className="flex flex-wrap gap-2">
                        {ticket.riskFlags.map((flag, i) => (
                          <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-medium rounded-full">
                            <AlertTriangle className="w-3 h-3" />
                            {flag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* SLA Countdown */}
            <div className={`bg-surface-2 rounded-xl border p-6 ${slaColorClass}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">SLA Countdown</h2>
                <Clock className="w-5 h-5 text-white/60" />
              </div>
              <div className="text-4xl font-bold text-white font-mono mb-4">
                {slaHours}h {slaMinutes}m remaining
              </div>
              <div className="bg-surface-3 rounded-full h-3 mb-4">
                <div
                  className="bg-accent-cyan h-3 rounded-full transition-all"
                  style={{ width: `${slaPercent}%` }}
                />
              </div>
              <div className="flex gap-3">
                {!slaPaused ? (
                  <button
                    onClick={handlePauseSLA}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition font-medium"
                  >
                    <Pause className="w-4 h-4" />
                    Pause SLA
                  </button>
                ) : (
                  <button
                    onClick={handleResumeSLA}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-lg transition font-medium"
                  >
                    <Play className="w-4 h-4" />
                    Resume SLA
                  </button>
                )}
              </div>
              {slaPaused && (
                <div className="mt-4 p-3 bg-surface-3 rounded-lg border border-blue-500/20">
                  <p className="text-xs text-blue-300 mb-2 font-semibold">Pause Reason</p>
                  <input
                    type="text"
                    value={pauseReason}
                    onChange={(e) => setPauseReason(e.target.value)}
                    placeholder="Enter reason for pause..."
                    className="w-full bg-surface-4 border border-gray-700 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-400 mt-2">
                    SLA paused. Accumulated pause time: {((ticket.slaTotalPausedMs || 0) / 60000).toFixed(0)}m
                  </p>
                </div>
              )}
            </div>

            {/* Escalation Chain */}
            <div className="bg-surface-2 rounded-xl border border-gray-700">
              <button
                onClick={() => toggleSection('escalation')}
                className="w-full flex items-center justify-between p-6 hover:bg-surface-2/80 transition"
              >
                <h2 className="text-lg font-semibold text-white">Escalation Chain</h2>
                {expandedSections.escalation ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              {expandedSections.escalation && (
                <div className="px-6 pb-6 border-t border-gray-700">
                  <div className="space-y-4">
                    {ticket.escalationDeadlines.map((level, i) => (
                      <div key={i} className="relative flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${
                            escalationLevel === i ? 'bg-accent-cyan' : 'bg-gray-600'
                          }`} />
                          {i < ticket.escalationDeadlines.length - 1 && (
                            <div className="w-0.5 h-12 bg-gray-600 mt-1" />
                          )}
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="font-semibold text-white">{level.level}</p>
                          <p className="text-sm text-gray-400">
                            Deadline: {level.deadline.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                          <p className={`text-xs font-medium mt-1 ${
                            level.status === 'Active' ? 'text-accent-cyan' :
                            level.status === 'Completed' ? 'text-emerald-400' :
                            'text-gray-400'
                          }`}>
                            {level.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={handleSimulateTimeout}
                    disabled={escalationLevel >= 2}
                    className="mt-6 w-full px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 disabled:opacity-50 disabled:cursor-not-allowed text-orange-300 rounded-lg transition font-medium"
                  >
                    Simulate Timeout
                  </button>
                </div>
              )}
            </div>

            {/* Parts & Inventory */}
            <div className="bg-surface-2 rounded-xl border border-gray-700">
              <button
                onClick={() => toggleSection('parts')}
                className="w-full flex items-center justify-between p-6 hover:bg-surface-2/80 transition"
              >
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-semibold text-white">Parts & Inventory</h2>
                  <span className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-full font-mono">
                    {ticket.parts.length}
                  </span>
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full font-semibold">
                    2 needed
                  </span>
                </div>
                {expandedSections.parts ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              {expandedSections.parts && (
                <div className="px-6 pb-6 space-y-4 border-t border-gray-700">
                  {ticket.parts.map((part, i) => (
                    <div key={part.id} className="bg-surface-3 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-white">{part.name}</p>
                          <p className="font-mono text-xs text-gray-400 mt-1">{part.partNumber}</p>
                        </div>
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${PART_STATUS_COLORS[part.status]}`}>
                          {part.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300 mb-3">Qty: {part.quantity}</p>
                      <button
                        onClick={() => handleAdvancePartStatus(part.id, i)}
                        className="px-3 py-1 text-xs bg-accent-cyan/20 hover:bg-accent-cyan/30 text-accent-cyan rounded transition font-medium"
                      >
                        Advance Status
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setShowPartForm(!showPartForm)}
                    className="w-full px-4 py-2 flex items-center justify-center gap-2 border border-dashed border-gray-700 hover:border-gray-600 text-gray-400 hover:text-gray-300 rounded-lg transition"
                  >
                    <Plus className="w-4 h-4" />
                    I need a part
                  </button>
                  {showPartForm && (
                    <div className="bg-surface-4 border border-gray-700 rounded-lg p-4 space-y-3">
                      <input
                        type="text"
                        placeholder="Part name..."
                        className="w-full bg-surface bg-surface border border-gray-700 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan"
                      />
                      <input
                        type="text"
                        placeholder="Part number..."
                        className="w-full bg-surface border border-gray-700 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan font-mono"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowPartForm(false)}
                          className="flex-1 px-3 py-2 bg-accent-cyan text-surface font-medium rounded transition hover:bg-accent-cyan/90"
                        >
                          Request
                        </button>
                        <button
                          onClick={() => setShowPartForm(false)}
                          className="flex-1 px-3 py-2 bg-gray-700 hover:bg-gray-700/80 text-white rounded transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Repeat Issue Callout */}
            {ticket.similarTicketId && (
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6">
                <p className="text-sm font-semibold text-amber-300 mb-2">Similar Issue Found</p>
                <p className="text-white mb-3">
                  Similar to <span className="font-mono text-accent-cyan">{ticket.similarTicketId}</span> (resolved 3d ago)
                </p>
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-medium rounded">
                    {ticket.similarTicketMatch}% match — Equipment ID match
                  </span>
                </div>
                <p className="text-sm text-gray-300 mb-4">
                  Previous resolution: Replaced connector assembly per procedure CHG-CONN-REPLACE-V3. Issue resolved within 90 minutes.
                </p>
                <a href={`/ticket/${ticket.similarTicketId}`} className="text-accent-cyan hover:text-accent-cyan/80 text-sm font-medium">
                  View previous ticket
                </a>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="bg-surface-2 rounded-xl p-6 h-fit">
            <h3 className="text-lg font-semibold text-white mb-6">Activity Timeline</h3>
            <div className="space-y-4">
              {ticket.activity.map((event, i) => (
                <div key={event.id} className="relative flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full ${EVENT_COLORS[event.type].split(' ')[0]}`} />
                    {i < ticket.activity.length - 1 && (
                      <div className="w-0.5 h-12 bg-gray-700 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pt-0.5">
                    <p className="font-semibold text-white text-sm">{event.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatRelativeTime(event.timestamp)}</p>
                    <p className="text-xs text-gray-300 mt-2">{event.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .text-sev-p0 { --tw-text-opacity: 1; color: rgb(220 38 38 / var(--tw-text-opacity)); }
        .bg-sev-p0 { --tw-bg-opacity: 1; background-color: rgb(220 38 38 / var(--tw-bg-opacity)); }
        .text-sev-p1 { --tw-text-opacity: 1; color: rgb(234 88 12 / var(--tw-text-opacity)); }
        .bg-sev-p1 { --tw-bg-opacity: 1; background-color: rgb(234 88 12 / var(--tw-bg-opacity)); }
        .text-sev-p2 { --tw-text-opacity: 1; color: rgb(202 138 4 / var(--tw-text-opacity)); }
        .bg-sev-p2 { --tw-bg-opacity: 1; background-color: rgb(202 138 4 / var(--tw-bg-opacity)); }
        .text-sev-p3 { --tw-text-opacity: 1; color: rgb(59 130 246 / var(--tw-text-opacity)); }
        .bg-sev-p3 { --tw-bg-opacity: 1; background-color: rgb(59 130 246 / var(--tw-bg-opacity)); }
        .text-sev-p4 { --tw-text-opacity: 1; color: rgb(107 114 128 / var(--tw-text-opacity)); }
        .bg-sev-p4 { --tw-bg-opacity: 1; background-color: rgb(107 114 128 / var(--tw-bg-opacity)); }
        .bg-surface { --tw-bg-opacity: 1; background-color: rgb(17 24 39 / var(--tw-bg-opacity)); }
        .bg-surface-2 { --tw-bg-opacity: 1; background-color: rgb(31 41 55 / var(--tw-bg-opacity)); }
        .bg-surface-3 { --tw-bg-opacity: 1; background-color: rgb(55 65 81 / var(--tw-bg-opacity)); }
        .bg-surface-4 { --tw-bg-opacity: 1; background-color: rgb(75 85 99 / var(--tw-bg-opacity)); }
        .text-accent-cyan { --tw-text-opacity: 1; color: rgb(34 211 238 / var(--tw-text-opacity)); }
        .bg-accent-cyan { --tw-bg-opacity: 1; background-color: rgb(34 211 238 / var(--tw-bg-opacity)); }
      `}</style>
    </div>
  );
}
