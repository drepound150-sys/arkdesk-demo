export type Severity = 'P0' | 'P1' | 'P2' | 'P3';
export type Status = 'NEW' | 'TRIAGED' | 'IN_PROGRESS' | 'RESOLVED';
export type Queue = 'field_dispatch' | 'noc' | 'vendor' | 'billing';
export type PartStatus = 'on_hand' | 'ordered' | 'installed' | 'warranty';

export interface Part {
  name: string;
  partNumber: string;
  status: PartStatus;
  quantity: number;
}

export interface DemoTicket {
  id: string;
  ticketId: string;
  severity: Severity;
  status: Status;
  category: string;
  queue: Queue;
  summary: string;
  rawText: string;
  slaDueAt: Date;
  slaPausedAt: Date | null;
  slaPausedDurationMs: number;
  createdAt: Date;
  triagedAt: Date | null;
  resolvedAt: Date | null;
  assignedTechId: string | null;
  parts: Part[];
  riskFlags: string[];
  nextActions: string[];
  confidence: number;
}

export interface DemoTechnician {
  id: string;
  name: string;
  skills: string[];
  distance: number;
  workload: number;
  available: boolean;
  matchScore: number;
}

export interface DemoEvent {
  ticketId: string;
  type: string;
  message: string;
  timestamp: Date;
  actor: string | null;
}

const now = new Date();

export const DEMO_TECHNICIANS: DemoTechnician[] = [
  {
    id: 'tech-001',
    name: 'Marcus Chen',
    skills: ['ev_charging', 'solar', 'electrical'],
    distance: 2.3,
    workload: 4,
    available: true,
    matchScore: 94,
  },
  {
    id: 'tech-002',
    name: 'Sarah Johnson',
    skills: ['battery_storage', 'electrical', 'hvac'],
    distance: 5.1,
    workload: 3,
    available: true,
    matchScore: 87,
  },
  {
    id: 'tech-003',
    name: 'David Okoye',
    skills: ['ev_charging', 'hvac', 'mechanical'],
    distance: 8.7,
    workload: 5,
    available: false,
    matchScore: 76,
  },
  {
    id: 'tech-004',
    name: 'Elena Rodriguez',
    skills: ['solar', 'electrical', 'battery_storage'],
    distance: 3.2,
    workload: 2,
    available: true,
    matchScore: 91,
  },
  {
    id: 'tech-005',
    name: 'James Mitchell',
    skills: ['ev_charging', 'battery_storage'],
    distance: 12.4,
    workload: 6,
    available: false,
    matchScore: 68,
  },
  {
    id: 'tech-006',
    name: 'Priya Patel',
    skills: ['solar', 'electrical', 'mechanical'],
    distance: 4.5,
    workload: 3,
    available: true,
    matchScore: 85,
  },
];

export const DEMO_TICKETS: DemoTicket[] = [
  {
    id: 'ticket-001',
    ticketId: 'ARK-2847',
    severity: 'P0',
    status: 'NEW',
    category: 'EV Charging',
    queue: 'field_dispatch',
    summary: 'ChargeHub-42 offline since 14:32 UTC, cable detection failure',
    rawText: 'Location: ChargeHub Station #42 (Metro Plaza)\nStation ID: CH-4201-MP\nOCPP Ver: 1.6\nError Code: E0042\nSymptom: Unit went offline at 14:32 UTC. LCD shows "Cable Error". Tried reboot, no response.\nLast successful charge: 2 hours ago\nAffected EVs in queue: 3 vehicles waiting\nConnection status: NO HEARTBEAT',
    slaDueAt: new Date(now.getTime() + 2 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 35 * 60 * 1000),
    triagedAt: null,
    resolvedAt: null,
    assignedTechId: null,
    parts: [],
    riskFlags: ['revenue_impact', 'customer_complaint_risk'],
    nextActions: ['immediate_dispatch', 'assess_cable_connector', 'power_cycle'],
    confidence: 0.92,
  },
  {
    id: 'ticket-002',
    ticketId: 'ARK-2848',
    severity: 'P2',
    status: 'NEW',
    category: 'Solar',
    queue: 'noc',
    summary: 'Array C output 15% below baseline for 4 hours',
    rawText: 'Site: Riverside Solar Farm, Section C\nArray ID: ARK-RS-C-001\nInverter: SMA Sunny Tripower 25000TL\nOutput: 18.2 kW vs baseline 21.4 kW\nDuration: 4h 22m\nWeather: Clear skies, optimal conditions\nPossible causes: Panel soiling, inverter throttle, string monitoring issue\nNo alarms generated yet',
    slaDueAt: new Date(now.getTime() + 8 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 4 * 60 * 60 * 1000),
    triagedAt: null,
    resolvedAt: null,
    assignedTechId: null,
    parts: [],
    riskFlags: ['performance_degradation'],
    nextActions: ['schedule_site_visit', 'check_string_health', 'clean_panels'],
    confidence: 0.76,
  },
  {
    id: 'ticket-003',
    ticketId: 'ARK-2849',
    severity: 'P3',
    status: 'NEW',
    category: 'Battery Storage',
    queue: 'vendor',
    summary: 'BMS firmware update available for Powerwall units',
    rawText: 'System: Powerwall Fleet (12 units)\nFirmware version: 2.54.3\nAvailable upgrade: 2.55.1\nCritical updates: Battery health optimization, inverter efficiency patch\nReleased: 2026-04-10\nRecommended deployment window: Next 30 days\nRisk level: Low (non-breaking change)',
    slaDueAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
    triagedAt: null,
    resolvedAt: null,
    assignedTechId: null,
    parts: [],
    riskFlags: [],
    nextActions: ['schedule_firmware_deployment', 'notify_customers'],
    confidence: 0.88,
  },
  {
    id: 'ticket-004',
    ticketId: 'ARK-2844',
    severity: 'P1',
    status: 'TRIAGED',
    category: 'EV Charging',
    queue: 'field_dispatch',
    summary: 'Connector locking mechanism seized on ChargeHub-18',
    rawText: 'Location: Downtown Terminal Station\nStation ID: CH-1801-DT\nOCPP Ver: 1.6\nConnector: Type 2 (EU standard)\nIssue: Vehicle connected 6 hours ago, connector lock failed to release\nVehicle trapped: Tesla Model 3\nDriver notified: Yes, on-site waiting\nError codes: E0118, E0119 (motor fault, timeout)\nLast service: 8 months ago',
    slaDueAt: new Date(now.getTime() + 1 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 6.5 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 5 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: null,
    parts: [
      {
        name: 'Type 2 Connector Motor Assembly',
        partNumber: 'CH-MOTOR-T2-V3',
        status: 'ordered',
        quantity: 1,
      },
    ],
    riskFlags: ['customer_on_site', 'legal_liability', 'media_risk'],
    nextActions: ['dispatch_emergency_tech', 'manual_release_procedure', 'replace_motor_assembly'],
    confidence: 0.98,
  },
  {
    id: 'ticket-005',
    ticketId: 'ARK-2845',
    severity: 'P2',
    status: 'TRIAGED',
    category: 'Battery Storage',
    queue: 'field_dispatch',
    summary: 'Passive balance drift detected on Enphase IQ battery bank',
    rawText: 'Site: Residential complex, Building 7\nSystem: Enphase IQ Battery 10.1 kWh (2 units)\nEnvoy ID: ENV-7401-residential\nIssue: Cell voltage variance 2.3% detected across series packs\nSoC: 67%\nTemperature: 22°C (normal)\nLast balancing: 6 weeks ago\nRisk: Ongoing drift may lead to reduced capacity and safety cutoff',
    slaDueAt: new Date(now.getTime() + 6 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 8.2 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 7 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: null,
    parts: [],
    riskFlags: ['safety_concern', 'warranty_implication'],
    nextActions: ['schedule_diagnostics', 'initiate_balancing_cycle', 'monitor_soc'],
    confidence: 0.84,
  },
  {
    id: 'ticket-006',
    ticketId: 'ARK-2846',
    severity: 'P3',
    status: 'TRIAGED',
    category: 'Solar',
    queue: 'noc',
    summary: 'Monthly data export for Q2 solar performance audit',
    rawText: 'Request: Monthly SCADA export from all 8 solar installations\nFormat: CSV + JSON\nDate range: April 1 - April 30, 2026\nMetrics: Irradiance, temperature, kWh production, efficiency ratios\nDeadline: April 25, 2026\nRecipient: Third-party audit firm (EnergyCheck Inc.)\nSecurity: Data requires encryption, NDA on file',
    slaDueAt: new Date(now.getTime() + 12 * 24 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 23 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: null,
    parts: [],
    riskFlags: [],
    nextActions: ['export_scada_data', 'encrypt_files', 'verify_nda', 'upload_to_audit_portal'],
    confidence: 0.95,
  },
  {
    id: 'ticket-007',
    ticketId: 'ARK-2843',
    severity: 'P2',
    status: 'TRIAGED',
    category: 'EV Charging',
    queue: 'field_dispatch',
    summary: 'Repeat issue: ChargeHub-11 contactor chattering, 3rd occurrence',
    rawText: 'Location: Airport Terminal 2 Parking\nStation ID: CH-1101-APT2\nOCPP Ver: 1.6\nProblem: AC contactor chattering during charge initiation\nOccurrence #1: Feb 22 - resolved with contactor replacement\nOccurrence #2: March 18 - resolved with main relay swap\nOccurrence #3: April 13 - chattering audible again, intermittent failures\nPattern: Appears after 200+ charge cycles\nRoot cause: Possible control board voltage regulation or feedback loop issue',
    slaDueAt: new Date(now.getTime() + 4 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 2.5 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 1.5 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: null,
    parts: [],
    riskFlags: ['repeat_issue', 'root_cause_unknown', 'equipment_defect'],
    nextActions: ['escalate_to_manufacturer', 'request_control_board_replacement', 'disable_station_preventatively'],
    confidence: 0.91,
  },
  {
    id: 'ticket-008',
    ticketId: 'ARK-2841',
    severity: 'P1',
    status: 'IN_PROGRESS',
    category: 'EV Charging',
    queue: 'field_dispatch',
    summary: 'ChargeHub-7 power delivery stuck at 6kW, customer escalation',
    rawText: 'Location: Westfield Shopping Center\nStation ID: CH-0701-WSC\nOCPP Ver: 1.6\nIssue: Delivering 6kW max instead of rated 22kW\nCustomer: Business account (high volume)\nAffected vehicles today: 8 EVs, extended charge times\nError code: E0177 (power limit enforced)\nTroubleshooting done: Firmware check, socket test\nSuspected cause: Triac failure or contactor issue\nCustomer calls: 3 in past 2 hours',
    slaDueAt: new Date(now.getTime() + 1.5 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 2.8 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: 'tech-001',
    parts: [],
    riskFlags: ['revenue_impact', 'customer_escalation', 'business_account'],
    nextActions: ['on_site_diagnostics', 'swap_power_module', 'test_under_load'],
    confidence: 0.87,
  },
  {
    id: 'ticket-009',
    ticketId: 'ARK-2842',
    severity: 'P2',
    status: 'IN_PROGRESS',
    category: 'Battery Storage',
    queue: 'field_dispatch',
    summary: 'BMS communication error on backup battery system, warranty claim pending',
    rawText: 'Site: Hospital Facility (critical backup power)\nSystem: Generac PWRcell 48V 100kW modular\nModule ID: PWR-1147-HOSP\nError: BMS serial comms timeout, CAN bus not responding\nLast successful comms: 2 days ago\nSoC display: Stale (shows 48%, actual unknown)\nNotification: Pending warranty claim, parts under review\nRisk level: System may not respond in blackout scenario\nWarranty status: PAUSED (awaiting RMA authorization)',
    slaDueAt: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
    slaPausedAt: new Date(now.getTime() - 8 * 60 * 60 * 1000),
    slaPausedDurationMs: 8 * 60 * 60 * 1000,
    createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 48 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: 'tech-002',
    parts: [
      {
        name: 'BMS Master Module',
        partNumber: 'GENERAC-BMS-100K-V2',
        status: 'warranty',
        quantity: 1,
      },
    ],
    riskFlags: ['critical_infrastructure', 'warranty_claim', 'sla_paused'],
    nextActions: ['await_rma_approval', 'schedule_replacement', 'test_restore'],
    confidence: 0.79,
  },
  {
    id: 'ticket-010',
    ticketId: 'ARK-2840',
    severity: 'P3',
    status: 'IN_PROGRESS',
    category: 'Solar',
    queue: 'noc',
    summary: 'Quarterly performance report generation for 6-site portfolio',
    rawText: 'Task: Generate Q1 2026 performance reports\nScope: 6 solar installations across region\nReport elements: kWh output, system efficiency, soiling index, temperature compensation\nData sources: SCADA, inverter logs, weather stations\nDeadline: April 30, 2026\nFormat: Professional PDF + executive summary\nRecipient: Portfolio manager, stakeholder meeting scheduled May 5',
    slaDueAt: new Date(now.getTime() + 17 * 24 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 2.8 * 24 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: null,
    parts: [],
    riskFlags: [],
    nextActions: ['compile_scada_data', 'calculate_kpis', 'design_report', 'peer_review'],
    confidence: 0.88,
  },
  {
    id: 'ticket-011',
    ticketId: 'ARK-2839',
    severity: 'P2',
    status: 'IN_PROGRESS',
    category: 'EV Charging',
    queue: 'field_dispatch',
    summary: 'Repeat issue: ChargeHub-25 LCD backlight dying, 2nd replacement',
    rawText: 'Location: Tech Park Building A\nStation ID: CH-2501-TECH\nOCPP Ver: 1.6\nIssue: LCD backlight dimming, nearly unreadable\nOccurrence #1: Nov 2025 - backlight module replaced\nOccurrence #2: Apr 2026 - backlight failing again after 4.5 months\nPattern: Early wear, possible defect in supplier batch\nSpare unit available: CH-LCD-BL-V2 in inventory\nDeployment: Can swap same-day',
    slaDueAt: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 6 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 5 * 60 * 60 * 1000),
    resolvedAt: null,
    assignedTechId: 'tech-004',
    parts: [
      {
        name: 'LCD Backlight Module',
        partNumber: 'CH-LCD-BL-V2',
        status: 'on_hand',
        quantity: 1,
      },
    ],
    riskFlags: ['repeat_issue', 'batch_defect_suspected'],
    nextActions: ['swap_backlight_module', 'log_serial_number', 'escalate_supplier'],
    confidence: 0.93,
  },
  {
    id: 'ticket-012',
    ticketId: 'ARK-2838',
    severity: 'P0',
    status: 'RESOLVED',
    category: 'EV Charging',
    queue: 'field_dispatch',
    summary: 'ChargeHub-3 complete power loss, emergency dispatch resolved',
    rawText: 'Location: Downtown Metro Station\nStation ID: CH-0301-METRO\nOCPP Ver: 1.6\nIncident: Unit went completely offline at 08:15 UTC\nRoot cause: Main AC disconnect breaker tripped, protection threshold exceeded\nInvestigation: Discovered short in AC input wiring (manufacturing defect)\nResolution: Replaced faulty AC harness, verified insulation integrity\nTesting: Load test at 22kW, 30-minute sustained charge verified\nRe-energized: 12:42 UTC\nDowntime: 4h 27m\nCustomer notified: Yes, received credit for affected charges',
    slaDueAt: new Date(now.getTime() - 3.5 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 24 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 23.7 * 60 * 60 * 1000),
    resolvedAt: new Date(now.getTime() - 11.5 * 60 * 60 * 1000),
    assignedTechId: 'tech-001',
    parts: [
      {
        name: 'AC Input Harness Assembly',
        partNumber: 'CH-AC-HARNESS-V3',
        status: 'installed',
        quantity: 1,
      },
    ],
    riskFlags: [],
    nextActions: ['quality_audit_batch', 'customer_follow_up'],
    confidence: 1.0,
  },
  {
    id: 'ticket-013',
    ticketId: 'ARK-2837',
    severity: 'P2',
    status: 'RESOLVED',
    category: 'Battery Storage',
    queue: 'field_dispatch',
    summary: 'Powerwall temperature sensor calibration drift corrected',
    rawText: 'Site: Residential installation\nSystem: Tesla Powerwall 2 (single unit)\nIssue: Temperature sensor reading 8°C higher than actual ambient\nSymptom: System unnecessarily throttling power output\nRoot cause: Sensor calibration offset accumulation (firmware bug in v2.51)\nResolution: Updated to v2.54.2, sensor re-calibrated\nValidation: Thermal baseline re-established, output normalized\nResult: System now delivering rated 5kW continuous',
    slaDueAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 4.8 * 24 * 60 * 60 * 1000),
    resolvedAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
    assignedTechId: 'tech-002',
    parts: [],
    riskFlags: [],
    nextActions: [],
    confidence: 1.0,
  },
  {
    id: 'ticket-014',
    ticketId: 'ARK-2836',
    severity: 'P1',
    status: 'RESOLVED',
    category: 'Solar',
    queue: 'field_dispatch',
    summary: 'String monitoring unit failure detected and replaced',
    rawText: 'Site: Commercial rooftop solar (72kW system)\nArray ID: COM-ROOF-NORTH-001\nIssue: String monitor STM-6.7H on string A3 went offline\nSymptom: Loss of real-time string data, monitoring blind spot\nDuration: 3.2 hours\nRoot cause: RS485 communication module failure\nResolution: Replaced faulty STM unit with spare\nVerification: All 6 strings now reporting voltage, current, temperature\nSystem output: Nominal 72kW baseline re-established',
    slaDueAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 6.9 * 24 * 60 * 60 * 1000),
    resolvedAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
    assignedTechId: 'tech-006',
    parts: [
      {
        name: 'SolarEdge String Monitor STM-6.7H',
        partNumber: 'STM-6.7H-SE',
        status: 'installed',
        quantity: 1,
      },
    ],
    riskFlags: [],
    nextActions: ['return_faulty_unit', 'rma_submission'],
    confidence: 1.0,
  },
  {
    id: 'ticket-015',
    ticketId: 'ARK-2835',
    severity: 'P3',
    status: 'RESOLVED',
    category: 'EV Charging',
    queue: 'noc',
    summary: 'Monthly site maintenance check completed for all 12 stations',
    rawText: 'Task: Routine monthly maintenance sweep\nScope: ChargeHub stations 1-12, all locations\nChecks: Visual inspection, cable integrity, connector cleanliness, firmware version\nActions: Cleaned 8 connectors, cleared minor soiling, firmware up-to-date\nIssues found: None\nRecommendations: Schedule deep cleaning cycle in Q3\nCompleted by: Marcus Chen\nTime invested: 3.5 hours\nNext scheduled check: May 13, 2026',
    slaDueAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    slaPausedAt: null,
    slaPausedDurationMs: 0,
    createdAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
    triagedAt: new Date(now.getTime() - 9.9 * 24 * 60 * 60 * 1000),
    resolvedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    assignedTechId: 'tech-001',
    parts: [],
    riskFlags: [],
    nextActions: [],
    confidence: 1.0,
  },
];

export const DEMO_EVENTS: DemoEvent[] = [
  {
    ticketId: 'ARK-2841',
    type: 'ticket_created',
    message: 'Ticket created from customer escalation call',
    timestamp: new Date(now.getTime() - 3 * 60 * 60 * 1000),
    actor: 'system',
  },
  {
    ticketId: 'ARK-2841',
    type: 'auto_triage',
    message: 'AI triage assigned P1 severity due to revenue impact and customer escalation',
    timestamp: new Date(now.getTime() - 2.8 * 60 * 60 * 1000),
    actor: 'triage_engine',
  },
  {
    ticketId: 'ARK-2841',
    type: 'tech_assigned',
    message: 'Marcus Chen assigned (match score 92%)',
    timestamp: new Date(now.getTime() - 2.7 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2841',
    type: 'tech_acknowledged',
    message: 'Tech acknowledged, ETA 18 minutes',
    timestamp: new Date(now.getTime() - 2.5 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2841',
    type: 'tech_arrived',
    message: 'Tech arrived on site at Westfield Shopping Center',
    timestamp: new Date(now.getTime() - 2.1 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2841',
    type: 'work_started',
    message: 'Diagnostics began: socket test, firmware check in progress',
    timestamp: new Date(now.getTime() - 2.0 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2841',
    type: 'note_added',
    message: 'Socket metering shows 5.8kW output, triac likely faulty. Ordered replacement.',
    timestamp: new Date(now.getTime() - 1.2 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2842',
    type: 'ticket_created',
    message: 'Ticket created from automated BMS monitoring alert',
    timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
    actor: 'system',
  },
  {
    ticketId: 'ARK-2842',
    type: 'auto_triage',
    message: 'AI triage assigned P2, critical infrastructure flag',
    timestamp: new Date(now.getTime() - 48 * 60 * 60 * 1000),
    actor: 'triage_engine',
  },
  {
    ticketId: 'ARK-2842',
    type: 'tech_assigned',
    message: 'Sarah Johnson assigned for initial diagnostics',
    timestamp: new Date(now.getTime() - 47.5 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2842',
    type: 'sla_paused',
    message: 'SLA paused: awaiting warranty RMA authorization from Generac',
    timestamp: new Date(now.getTime() - 8 * 60 * 60 * 1000),
    actor: 'claims_processor',
  },
  {
    ticketId: 'ARK-2842',
    type: 'note_added',
    message: 'Warranty claim submitted. RMA number pending. Estimated resolution: 5-7 business days',
    timestamp: new Date(now.getTime() - 7.9 * 60 * 60 * 1000),
    actor: 'tech_002',
  },
  {
    ticketId: 'ARK-2839',
    type: 'ticket_created',
    message: 'Ticket created from field report',
    timestamp: new Date(now.getTime() - 6 * 60 * 60 * 1000),
    actor: 'system',
  },
  {
    ticketId: 'ARK-2839',
    type: 'auto_triage',
    message: 'AI triage assigned P2, flagged as repeat issue (previous Nov 2025)',
    timestamp: new Date(now.getTime() - 5.9 * 60 * 60 * 1000),
    actor: 'triage_engine',
  },
  {
    ticketId: 'ARK-2839',
    type: 'repeat_issue_flag',
    message: 'System detected 2nd occurrence of backlight failure. Possible batch defect.',
    timestamp: new Date(now.getTime() - 5.8 * 60 * 60 * 1000),
    actor: 'analytics_engine',
  },
  {
    ticketId: 'ARK-2839',
    type: 'tech_assigned',
    message: 'Elena Rodriguez assigned (match score 88%)',
    timestamp: new Date(now.getTime() - 5.5 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2839',
    type: 'tech_acknowledged',
    message: 'Tech acknowledged, ETA 35 minutes',
    timestamp: new Date(now.getTime() - 5.3 * 60 * 60 * 1000),
    actor: 'tech_004',
  },
  {
    ticketId: 'ARK-2838',
    type: 'ticket_created',
    message: 'Ticket created from emergency alert: complete power loss',
    timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000),
    actor: 'system',
  },
  {
    ticketId: 'ARK-2838',
    type: 'auto_triage',
    message: 'AI triage assigned P0 (critical outage)',
    timestamp: new Date(now.getTime() - 23.7 * 60 * 60 * 1000),
    actor: 'triage_engine',
  },
  {
    ticketId: 'ARK-2838',
    type: 'tech_assigned',
    message: 'Marcus Chen emergency dispatched',
    timestamp: new Date(now.getTime() - 23.65 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2838',
    type: 'tech_arrived',
    message: 'Tech on site at Downtown Metro Station',
    timestamp: new Date(now.getTime() - 23.3 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2838',
    type: 'work_started',
    message: 'Diagnostics reveal AC input harness short circuit. Ordering replacement from stock.',
    timestamp: new Date(now.getTime() - 23.2 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2838',
    type: 'work_in_progress',
    message: 'AC harness replaced, insulation verified with megohmeter',
    timestamp: new Date(now.getTime() - 12.5 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2838',
    type: 'work_completed',
    message: 'Load test passed: sustained 22kW for 30 minutes. Unit re-energized.',
    timestamp: new Date(now.getTime() - 11.5 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2838',
    type: 'ticket_resolved',
    message: 'Ticket resolved. Customer notified and given service credit.',
    timestamp: new Date(now.getTime() - 11.3 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2837',
    type: 'ticket_created',
    message: 'Ticket created from customer report: low power output',
    timestamp: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
    actor: 'system',
  },
  {
    ticketId: 'ARK-2837',
    type: 'auto_triage',
    message: 'AI triage assigned P2, identified thermal throttling pattern',
    timestamp: new Date(now.getTime() - 4.8 * 24 * 60 * 60 * 1000),
    actor: 'triage_engine',
  },
  {
    ticketId: 'ARK-2837',
    type: 'tech_assigned',
    message: 'Sarah Johnson assigned',
    timestamp: new Date(now.getTime() - 4.7 * 24 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2837',
    type: 'work_started',
    message: 'Firmware update v2.54.2 applied. Sensor calibration re-baseline.',
    timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
    actor: 'tech_002',
  },
  {
    ticketId: 'ARK-2837',
    type: 'ticket_resolved',
    message: 'System output normalized to 5kW continuous. Ticket closed.',
    timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
    actor: 'tech_002',
  },
  {
    ticketId: 'ARK-2836',
    type: 'ticket_created',
    message: 'Ticket created from monitoring: string A3 offline',
    timestamp: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    actor: 'system',
  },
  {
    ticketId: 'ARK-2836',
    type: 'auto_triage',
    message: 'AI triage assigned P1 (monitoring blind spot on commercial array)',
    timestamp: new Date(now.getTime() - 6.9 * 24 * 60 * 60 * 1000),
    actor: 'triage_engine',
  },
  {
    ticketId: 'ARK-2836',
    type: 'tech_assigned',
    message: 'Priya Patel assigned (match score 89%)',
    timestamp: new Date(now.getTime() - 6.8 * 24 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2836',
    type: 'work_completed',
    message: 'STM-6.7H module replaced. All strings reporting nominal.',
    timestamp: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
    actor: 'tech_006',
  },
  {
    ticketId: 'ARK-2836',
    type: 'ticket_resolved',
    message: 'Resolved. Faulty unit returned for RMA.',
    timestamp: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2835',
    type: 'ticket_created',
    message: 'Monthly maintenance task created',
    timestamp: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
    actor: 'system',
  },
  {
    ticketId: 'ARK-2835',
    type: 'auto_triage',
    message: 'AI assigned P3 (routine maintenance)',
    timestamp: new Date(now.getTime() - 9.9 * 24 * 60 * 60 * 1000),
    actor: 'triage_engine',
  },
  {
    ticketId: 'ARK-2835',
    type: 'tech_assigned',
    message: 'Marcus Chen assigned',
    timestamp: new Date(now.getTime() - 9.8 * 24 * 60 * 60 * 1000),
    actor: 'dispatcher',
  },
  {
    ticketId: 'ARK-2835',
    type: 'work_completed',
    message: 'Monthly sweep completed: 3.5 hours. All 12 stations inspected. No issues found.',
    timestamp: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    actor: 'tech_001',
  },
  {
    ticketId: 'ARK-2835',
    type: 'ticket_resolved',
    message: 'Maintenance task closed. Next check scheduled May 13.',
    timestamp: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    actor: 'system',
  },
];

export function getTicketsByStatus(status: Status): DemoTicket[] {
  return DEMO_TICKETS.filter((ticket) => ticket.status === status);
}

export function getTicketById(id: string): DemoTicket | undefined {
  return DEMO_TICKETS.find((ticket) => ticket.id === id);
}

export function getEventsForTicket(ticketId: string): DemoEvent[] {
  return DEMO_EVENTS.filter((event) => event.ticketId === ticketId).sort(
    (a, b) => a.timestamp.getTime() - b.timestamp.getTime()
  );
}

/* ── Triage Scenarios (for /triage page) ── */
export interface TriageScenario {
  id: string;
  title: string;
  description: string;
  triage: {
    category: string;
    confidence: number;
    severity: string;
    severityReasoning: string;
    queue: string;
    summary: string;
    nextActions: string[];
    riskFlags: string[];
  };
}

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    id: 'scenario-ev-offline',
    title: 'EV Charger Offline — No Heartbeat',
    description:
      'Location: ChargeHub Station #42 (Metro Plaza). Station ID: CH-4201-MP. OCPP Ver: 1.6. Error Code: E0042. Unit went offline at 14:32 UTC. LCD shows "Cable Error". Tried reboot — no response. Last successful charge: 2 hours ago. 3 vehicles waiting.',
    triage: {
      category: 'EV Charging — Hardware Fault',
      confidence: 92,
      severity: 'P0',
      severityReasoning:
        'Complete station outage with customers waiting. Revenue impact and potential complaint escalation.',
      queue: 'field_dispatch',
      summary:
        'Automated triage: EV Charging — Hardware Fault. Complete station outage with queued vehicles. Immediate dispatch required.',
      nextActions: [
        'Emergency dispatch field technician',
        'Assess cable connector and OCPP comms',
        'Power cycle station at breaker level',
      ],
      riskFlags: ['Revenue impact', 'Customer complaint risk', 'Station offline'],
    },
  },
  {
    id: 'scenario-battery-thermal',
    title: 'Battery Thermal Alert — Critical Safety',
    description:
      'System: Generac PWRcell 48V at Hospital Facility. Module ID: PWR-1147-HOSP. BMS serial comms timeout, CAN bus not responding. SoC display stale (shows 48%, actual unknown). System may not respond in blackout scenario.',
    triage: {
      category: 'Battery — Safety Critical',
      confidence: 96,
      severity: 'P0',
      severityReasoning:
        'Critical infrastructure (hospital backup) with communication loss. Unknown state of charge introduces safety risk.',
      queue: 'field_dispatch',
      summary:
        'Automated triage: Battery — Safety Critical. Hospital backup system communication failure. Unknown SoC state. Immediate on-site assessment required.',
      nextActions: [
        'Dispatch senior battery technician immediately',
        'Contact hospital facilities to activate backup protocols',
        'Prepare portable backup power unit',
      ],
      riskFlags: ['Critical infrastructure', 'Safety hazard', 'Communication loss'],
    },
  },
  {
    id: 'scenario-solar-underperform',
    title: 'Solar Array Under-Performing',
    description:
      'Site: Riverside Solar Farm, Section C. Array ID: ARK-RS-C-001. Inverter: SMA Sunny Tripower 25000TL. Output: 18.2 kW vs baseline 21.4 kW. Duration: 4h 22m. Weather: Clear skies, optimal conditions. Possible causes: panel soiling, inverter throttle, string issue.',
    triage: {
      category: 'Solar — Performance Degradation',
      confidence: 76,
      severity: 'P2',
      severityReasoning:
        'Production running 15% below baseline for 4+ hours in clear conditions. Not an outage, but sustained revenue loss.',
      queue: 'noc',
      summary:
        'Automated triage: Solar — Performance Degradation. Sustained under-performance in optimal weather. NOC investigation recommended before field visit.',
      nextActions: [
        'Check string-level health via SCADA dashboard',
        'Review inverter error logs remotely',
        'Schedule field visit if remote diagnostics inconclusive',
      ],
      riskFlags: ['Revenue loss', 'Performance degradation'],
    },
  },
];

/* ── Ticket Detail Data Model (for /ticket page) ── */
export interface DetailPart {
  id: string;
  name: string;
  partNumber: string;
  status: string;
  quantity: number;
}

export interface EscalationDeadline {
  level: string;
  deadline: Date;
  status: string;
}

export interface ActivityEvent {
  id: string;
  type: string;
  title: string;
  message: string;
  timestamp: Date;
}

export interface DetailTicket {
  id: string;
  title: string;
  severity: string;
  status: string;
  queue: string;
  category: string;
  aiSummary: string;
  aiTriageConfidence: number;
  aiNextActions: string[];
  riskFlags: string[];
  slaStartAt: Date;
  slaMs: number;
  slaPausedAt?: Date;
  slaTotalPausedMs: number;
  parts: DetailPart[];
  escalationDeadlines: EscalationDeadline[];
  escalationLevel: number;
  activity: ActivityEvent[];
  similarTicketId: string | null;
  similarTicketMatch: number;
}

const detailNow = new Date();

const DETAIL_TICKETS: Record<string, DetailTicket> = {
  'ARK-2847': {
    id: 'ARK-2847',
    title: 'ChargeHub-42 offline since 14:32 UTC, cable detection failure',
    severity: 'P0',
    status: 'NEW',
    queue: 'field_dispatch',
    category: 'EV Charging — Hardware Fault',
    aiSummary:
      'Complete station outage at Metro Plaza. OCPP heartbeat lost, LCD reports cable error. Three EVs queued. Likely cable connector failure or control-board fault.',
    aiTriageConfidence: 92,
    aiNextActions: [
      'Emergency dispatch field technician',
      'Assess cable connector and OCPP comms',
      'Power cycle station at breaker level',
      'If connector faulty, replace with CH-CONN-T2-V3',
    ],
    riskFlags: ['Revenue impact', 'Customer complaint risk', 'Station offline'],
    slaStartAt: new Date(detailNow.getTime() - 35 * 60 * 1000),
    slaMs: 2 * 60 * 60 * 1000,
    slaTotalPausedMs: 0,
    parts: [
      {
        id: 'part-001',
        name: 'Type 2 Cable Assembly',
        partNumber: 'CH-CONN-T2-V3',
        status: 'ordered',
        quantity: 1,
      },
      {
        id: 'part-002',
        name: 'OCPP Control Board',
        partNumber: 'CH-OCPP-CB-1.6',
        status: 'needed',
        quantity: 1,
      },
    ],
    escalationDeadlines: [
      {
        level: 'L1 — Field Tech',
        deadline: new Date(detailNow.getTime() + 30 * 60 * 1000),
        status: 'Active',
      },
      {
        level: 'L2 — Shift Supervisor',
        deadline: new Date(detailNow.getTime() + 60 * 60 * 1000),
        status: 'Pending',
      },
      {
        level: 'L3 — Regional Manager',
        deadline: new Date(detailNow.getTime() + 90 * 60 * 1000),
        status: 'Pending',
      },
    ],
    escalationLevel: 0,
    activity: [
      {
        id: 'evt-1',
        type: 'CREATED',
        title: 'Ticket Created',
        message: 'Auto-generated from OCPP heartbeat loss alert',
        timestamp: new Date(detailNow.getTime() - 35 * 60 * 1000),
      },
      {
        id: 'evt-2',
        type: 'AI_TRIAGED',
        title: 'AI Triage Complete',
        message: 'Assigned P0 — complete outage with queued vehicles (92% confidence)',
        timestamp: new Date(detailNow.getTime() - 34 * 60 * 1000),
      },
      {
        id: 'evt-3',
        type: 'SLA_WARNING',
        title: 'SLA Warning',
        message: 'Less than 50% of SLA window remaining',
        timestamp: new Date(detailNow.getTime() - 10 * 60 * 1000),
      },
    ],
    similarTicketId: 'ARK-2838',
    similarTicketMatch: 87,
  },
};

export const RESOLVED_SIMILAR_TICKET = {
  id: 'ARK-2838',
  resolution: 'Replaced connector assembly per procedure CHG-CONN-REPLACE-V3. Issue resolved within 90 minutes.',
};

export function getTicket(id: string): DetailTicket | null {
  return DETAIL_TICKETS[id] || null;
}

export function updateTicket(id: string, updates: Partial<DetailTicket>): DetailTicket | null {
  const ticket = DETAIL_TICKETS[id];
  if (!ticket) return null;
  Object.assign(ticket, updates);
  return { ...ticket };
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ago`;
}

export function getSLAMetrics() {
  const allTickets = DEMO_TICKETS;
  const breachedTickets = allTickets.filter(
    (t) => t.status !== 'RESOLVED' && t.slaDueAt < now && !t.slaPausedAt
  );
  const atRiskTickets = allTickets.filter(
    (t) =>
      t.status !== 'RESOLVED' &&
      !t.slaPausedAt &&
      t.slaDueAt.getTime() - now.getTime() < 30 * 60 * 1000
  );

  const resolvedWithTriage = allTickets.filter((t) => t.status === 'RESOLVED' && t.triagedAt);
  const avgTriageMs =
    resolvedWithTriage.length > 0
      ? resolvedWithTriage.reduce(
          (sum, t) =>
            sum + ((t.triagedAt?.getTime() || 0) - t.createdAt.getTime()),
          0
        ) / resolvedWithTriage.length
      : 0;

  const avgResolveMs =
    resolvedWithTriage.length > 0
      ? resolvedWithTriage.reduce(
          (sum, t) =>
            sum + ((t.resolvedAt?.getTime() || 0) - t.createdAt.getTime()),
          0
        ) / resolvedWithTriage.length
      : 0;

  return {
    compliance: Math.max(0, 100 - (breachedTickets.length / allTickets.length) * 100),
    breached: breachedTickets.length,
    atRisk: atRiskTickets.length,
    avgTriage: Math.round(avgTriageMs / (60 * 1000)),
    avgResolve: Math.round(avgResolveMs / (60 * 1000)),
  };
}
