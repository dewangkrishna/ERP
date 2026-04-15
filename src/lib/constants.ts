export const INITIAL_DEPLOYMENTS = [
  { id: 1, site: "Skyline Towers", manager: "Mark Stevens", status: "Ongoing", color: "#f59e0b" },
  { id: 2, site: "Metro Bridge", manager: "Sarah Connor", status: "Critical", color: "#f87171" },
];

export const INITIAL_SHIFTS = [
  { id: 101, deploymentId: 1, shiftType: "Morning", payMode: "Day", clientPayAmount: "150", companyPayAmount: "120", employees: ["BF-L-001", "BF-L-002"], fromDate: "2026-04-13", toDate: "2026-04-19" },
  { id: 102, deploymentId: 1, shiftType: "Night", payMode: "Hour", clientPayAmount: "20", companyPayAmount: "15", employees: ["BF-L-003"], fromDate: "2026-04-13", toDate: "2026-04-15" },
];

export const MOCK_EMPLOYEES = [
  { id: "BF-L-001", name: "Robert Miller", role: "Master Mason" },
  { id: "BF-L-002", name: "Samuel Chen", role: "Electrician" },
  { id: "BF-L-003", name: "David Goggins", role: "General Labor" },
  { id: "BF-L-004", name: "Maria Garcia", role: "Safety Inspector" },
  { id: "BF-L-005", name: "Alex Thompson", role: "Carpenter" },
  { id: "BF-L-006", name: "James Wilson", role: "Plumber" },
];
