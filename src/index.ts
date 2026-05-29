import type { JiraProject, JiraTicket, JiraTicketStatus } from "./types/jira.js";

const STATUS_SYMBOLS: Record<JiraTicketStatus, string> = {
  "To Do": "🌱",
  "In Progress": "🌸",
  Done: "🌺",
  Blocked: "🥀",
};

function visualiseProgress(project: JiraProject): void {
  console.log(`\nProject: ${project.name} (${project.key})`);
  console.log("Progress:\n");

  const statusGroups: Record<JiraTicketStatus, JiraTicket[]> = {
    "To Do": [],
    "In Progress": [],
    Done: [],
    Blocked: [],
  };

  for (const ticket of project.tickets) {
    statusGroups[ticket.status].push(ticket);
  }

  for (const [status, tickets] of Object.entries(statusGroups) as [
    JiraTicketStatus,
    JiraTicket[],
  ][]) {
    const symbol = STATUS_SYMBOLS[status];
    const row = tickets.map(() => symbol).join(" ");
    console.log(`  ${status.padEnd(12)} | ${row || "-"}`);
    console.log(`               | (${tickets.length} ticket(s))`);
  }

  const total = project.tickets.length;
  const done = statusGroups["Done"].length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  console.log(`\nOverall completion: ${pct}% (${done}/${total} tickets done)`);
}

const exampleProject: JiraProject = {
  id: "1",
  key: "VMP",
  name: "Visualise My Progress",
  tickets: [
    {
      id: "1",
      key: "VMP-1",
      summary: "Set up TypeScript project",
      status: "Done",
      priority: "High",
      created: "2024-01-01",
      updated: "2024-01-02",
      resolved: "2024-01-02",
    },
    {
      id: "2",
      key: "VMP-2",
      summary: "Connect to Jira API",
      status: "In Progress",
      priority: "High",
      created: "2024-01-02",
      updated: "2024-01-03",
    },
    {
      id: "3",
      key: "VMP-3",
      summary: "Visualise tickets as flowers",
      status: "To Do",
      priority: "Medium",
      created: "2024-01-02",
      updated: "2024-01-02",
    },
    {
      id: "4",
      key: "VMP-4",
      summary: "Visualise tickets as knitting pattern",
      status: "To Do",
      priority: "Medium",
      created: "2024-01-02",
      updated: "2024-01-02",
    },
  ],
};

visualiseProgress(exampleProject);
