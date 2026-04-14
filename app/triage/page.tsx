'use client';

import { useState, useEffect } from 'react';
import { Zap, Loader, CheckCircle, ThumbsUp, ThumbsDown, AlertTriangle } from 'lucide-react';
import { TRIAGE_SCENARIOS } from '@/lib/demo-data';

interface TriageResult {
  category: string;
  confidence: number;
  severity: string;
  severityReasoning: string;
  queue: string;
  summary: string;
  nextActions: string[];
  riskFlags: string[];
}

const SEVERITY_COLORS: Record<string, string> = {
  P0: 'text-sev-p0 bg-sev-p0/10',
  P1: 'text-sev-p1 bg-sev-p1/10',
  P2: 'text-sev-p2 bg-sev-p2/10',
  P3: 'text-sev-p3 bg-sev-p3/10',
  P4: 'text-sev-p4 bg-sev-p4/10',
};

const QUEUE_BADGE: Record<string, string> = {
  field_dispatch: 'bg-blue-500/20 text-blue-300',
  noc: 'bg-purple-500/20 text-purple-300',
  vendor: 'bg-orange-500/20 text-orange-300',
};

export default function TriagePage() {
  const [customText, setCustomText] = useState('');
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [revealedSections, setRevealedSections] = useState<Set<string>>(new Set());
  const [feedback, setFeedback] = useState<'positive' | 'negative' | null>(null);
  const [showFeedbackMessage, setShowFeedbackMessage] = useState(false);

  const performAnalysis = (text: string): TriageResult => {
    const lowerText = text.toLowerCase();
    let category = 'General — Support Request';
    let severity: string = 'P3';
    let severityReasoning = 'Standard issue, no immediate risk';
    let queue = 'noc';
    let riskFlags: string[] = [];

    if (lowerText.includes('ocpp') || lowerText.includes('charging') || lowerText.includes('connector')) {
      category = 'EV Charging — Hardware Fault';
      severity = 'P1';
      severityReasoning = 'Charging infrastructure failure affecting customers';
      queue = 'field_dispatch';
      riskFlags = ['Customer impact', 'Revenue loss'];
    } else if (lowerText.includes('solar') || lowerText.includes('inverter') || lowerText.includes('panel')) {
      category = 'Solar — Hardware Fault';
      severity = 'P2';
      severityReasoning = 'Production loss but recoverable with remote or field intervention';
      queue = 'field_dispatch';
      riskFlags = ['Revenue loss'];
    } else if (lowerText.includes('battery') || lowerText.includes('bms') || lowerText.includes('thermal')) {
      category = 'Battery — Hardware Fault';
      severity = 'P0';
      severityReasoning = 'Critical safety threat requiring immediate de-energization';
      queue = 'field_dispatch';
      riskFlags = ['Safety hazard', 'Thermal runaway risk'];
    } else if (lowerText.includes('network') || lowerText.includes('connection') || lowerText.includes('timeout')) {
      category = 'Network — Connectivity Issue';
      severity = 'P2';
      severityReasoning = 'Service degradation with potential for escalation';
      queue = 'noc';
      riskFlags = ['Monitoring gap'];
    }

    return {
      category,
      confidence: 85 + Math.random() * 10,
      severity,
      severityReasoning,
      queue,
      summary: `Automated triage: ${category}. ${severityReasoning}. Routed to ${queue.replace(/_/g, ' ')}.`,
      nextActions: [
        `Assign to ${queue === 'field_dispatch' ? 'field dispatch' : 'NOC'} team`,
        'Perform initial assessment and diagnostics',
        'Execute remediation or escalate as needed',
      ],
      riskFlags,
    };
  };

  const handleAnalyze = (text: string) => {
    if (!text.trim()) return;

    setIsAnalyzing(true);
    setRevealedSections(new Set());
    setFeedback(null);

    setTimeout(() => {
      setResult(performAnalysis(text));
      setIsAnalyzing(false);

      setTimeout(() => setRevealedSections(new Set(['category'])), 300);
      setTimeout(() => setRevealedSections((s) => new Set([...s, 'severity'])), 600);
      setTimeout(() => setRevealedSections((s) => new Set([...s, 'queue'])), 900);
      setTimeout(() => setRevealedSections((s) => new Set([...s, 'summary'])), 1200);
      setTimeout(() => setRevealedSections((s) => new Set([...s, 'actions'])), 1500);
      setTimeout(() => setRevealedSections((s) => new Set([...s, 'flags'])), 1800);
    }, 1500);
  };

  const handleScenarioClick = (id: string) => {
    const scenario = TRIAGE_SCENARIOS.find((s) => s.id === id);
    if (scenario) {
      setSelectedScenario(id);
      setCustomText(scenario.description);
      setResult(scenario.triage as TriageResult);
      setRevealedSections(new Set(['category', 'severity', 'queue', 'summary', 'actions', 'flags']));
      setFeedback(null);
    }
  };

  const handleFeedback = (type: 'positive' | 'negative') => {
    setFeedback(type);
    setShowFeedbackMessage(true);
    setTimeout(() => setShowFeedbackMessage(false), 3000);
  };

  const handleClearAndCustom = () => {
    setSelectedScenario(null);
    setCustomText('');
    setResult(null);
    setRevealedSections(new Set());
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-surface p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-8 h-8 text-accent-cyan" />
            <h1 className="text-4xl font-bold text-white">Live AI Triage</h1>
          </div>
          <p className="text-gray-400 text-lg">Watch the AI classify a ticket in real-time</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">Preset Scenarios</h2>
              <div className="grid grid-cols-1 gap-4">
                {TRIAGE_SCENARIOS.map((scenario) => (
                  <button
                    key={scenario.id}
                    onClick={() => handleScenarioClick(scenario.id)}
                    className={`text-left p-5 rounded-lg border transition-all ${
                      selectedScenario === scenario.id
                        ? 'bg-surface-2 border-accent-cyan shadow-lg shadow-accent-cyan/20'
                        : 'bg-surface-2 border-transparent hover:border-accent-cyan/50'
                    }`}
                  >
                    <h3 className="font-semibold text-white mb-2">{scenario.title}</h3>
                    <p className="text-gray-400 text-sm">{scenario.description}</p>
                  </button>
                ))}
              </div>
              {selectedScenario && (
                <button
                  onClick={handleClearAndCustom}
                  className="mt-4 px-4 py-2 text-sm bg-surface-3 hover:bg-surface-3/80 text-gray-300 rounded transition"
                >
                  Clear & Use Custom Input
                </button>
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-4">Custom Input</h2>
              <div className="bg-surface-2 rounded-lg p-6">
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Paste any ticket text..."
                  disabled={selectedScenario !== null}
                  className="w-full h-24 bg-surface-3 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan disabled:opacity-50 font-mono text-sm"
                />
                <button
                  onClick={() => handleAnalyze(customText)}
                  disabled={!customText.trim() || isAnalyzing || selectedScenario !== null}
                  className="mt-4 bg-accent-cyan text-surface font-bold rounded-lg px-6 py-3 hover:bg-accent-cyan/90 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Ticket'}
                </button>
              </div>
            </div>

            {isAnalyzing && (
              <div className="bg-surface-2 rounded-xl p-8 text-center">
                <Loader className="w-8 h-8 animate-spin text-accent-cyan mx-auto mb-4" />
                <p className="text-gray-300">AI analyzing...</p>
              </div>
            )}

            {result && !isAnalyzing && (
              <div className="space-y-4">
                {customText && selectedScenario === null && (
                  <div className="bg-surface-2 rounded-lg p-4 border border-gray-700">
                    <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Incoming Ticket</p>
                    <p className="text-white text-sm">{customText}</p>
                  </div>
                )}

                <div className="bg-surface-2 rounded-xl p-6 space-y-6">
                  {revealedSections.has('category') && (
                    <div className="animate-fadeIn">
                      <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Category</p>
                      <p className="text-white text-lg font-medium">{result.category}</p>
                      <div className="mt-2 bg-accent-cyan/20 rounded-full h-2">
                        <div
                          className="bg-accent-cyan h-2 rounded-full transition-all"
                          style={{ width: `${result.confidence}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{Math.round(result.confidence)}% confidence</p>
                    </div>
                  )}

                  {revealedSections.has('severity') && (
                    <div className="animate-fadeIn">
                      <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Severity</p>
                      <div className="flex items-center gap-3">
                        <span className={`px-4 py-2 rounded font-bold text-lg ${SEVERITY_COLORS[result.severity]}`}>
                          {result.severity}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm mt-2">{result.severityReasoning}</p>
                    </div>
                  )}

                  {revealedSections.has('queue') && (
                    <div className="animate-fadeIn">
                      <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Queue</p>
                      <span className={`inline-block px-4 py-2 rounded font-semibold text-sm ${QUEUE_BADGE[result.queue]}`}>
                        {result.queue.replace(/_/g, ' ')}
                      </span>
                    </div>
                  )}

                  {revealedSections.has('summary') && (
                    <div className="animate-fadeIn">
                      <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Summary</p>
                      <p className="text-white">{result.summary}</p>
                    </div>
                  )}

                  {revealedSections.has('actions') && (
                    <div className="animate-fadeIn">
                      <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Next Actions</p>
                      <ol className="list-decimal list-inside space-y-1 text-white">
                        {result.nextActions.map((action, i) => (
                          <li key={i} className="text-sm">
                            {action}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {revealedSections.has('flags') && result.riskFlags.length > 0 && (
                    <div className="animate-fadeIn">
                      <p className="text-xs uppercase text-gray-400 mb-2 font-semibold">Risk Flags</p>
                      <div className="flex flex-wrap gap-2">
                        {result.riskFlags.map((flag, i) => (
                          <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-medium rounded-full">
                            <AlertTriangle className="w-3 h-3" />
                            {flag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {revealedSections.has('flags') && (
                    <div className="pt-4 border-t border-gray-700 animate-fadeIn">
                      <CheckCircle className="w-5 h-5 text-emerald-400 inline mr-2" />
                      <span className="text-emerald-400 font-semibold">Triage Complete</span>
                    </div>
                  )}
                </div>

                {revealedSections.has('flags') && (
                  <div className="bg-surface-3 border-l-2 border-amber-500 p-6 rounded-lg">
                    <p className="text-sm font-semibold text-white mb-4">Help the AI learn</p>
                    <div className="flex gap-2 mb-4">
                      <button
                        onClick={() => handleFeedback('positive')}
                        className={`flex items-center gap-2 px-4 py-2 rounded transition ${
                          feedback === 'positive'
                            ? 'bg-emerald-500/30 text-emerald-300'
                            : 'bg-gray-700/50 hover:bg-gray-700 text-gray-300'
                        }`}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        Correct
                      </button>
                      <button
                        onClick={() => handleFeedback('negative')}
                        className={`flex items-center gap-2 px-4 py-2 rounded transition ${
                          feedback === 'negative'
                            ? 'bg-red-500/30 text-red-300'
                            : 'bg-gray-700/50 hover:bg-gray-700 text-gray-300'
                        }`}
                      >
                        <ThumbsDown className="w-4 h-4" />
                        Incorrect
                      </button>
                    </div>

                    {showFeedbackMessage && (
                      <p className="text-xs text-emerald-400 font-semibold">
                        Feedback recorded — AI accuracy improving
                      </p>
                    )}

                    <p className="text-xs text-gray-400 mt-4">
                      Your corrections feed back into the AI — accuracy improves over time
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-surface-2 rounded-xl p-6 h-fit">
            <h3 className="text-lg font-semibold text-white mb-4">About This Demo</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                The AI Triage system classifies tickets in real-time using natural language processing and pattern matching.
              </p>
              <p>
                Click a preset scenario to see realistic triage output, or paste custom ticket text to see keyword-based classification in action.
              </p>
              <p className="text-xs text-gray-400 pt-2">
                This is a standalone demo — no actual API calls are made.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
