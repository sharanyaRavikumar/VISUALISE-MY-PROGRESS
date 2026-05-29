export interface JiraTicket {
  id: string;
  key: string;
  summary: string;
  status: JiraTicketStatus;
  priority: string;
  created: string;
  updated: string;
  resolved?: string;
}

export type JiraTicketStatus = "To Do" | "In Progress" | "Done" | "Blocked";

export interface JiraProject {
  id: string;
  key: string;
  name: string;
  tickets: JiraTicket[];
}
