// Type aliases for reusable unions
export type Priority = "Critical" | "High" | "Medium" | "Low";
export type Status = "Open" | "In Progress" | "Blocked" | "Closed";

// Main Ticket interface
export interface Ticket {
  ticketId: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignedTo: string;
}

// Filter state interface
export interface FilterState {
  search: string;
  priority: "" | Priority;
  status: "" | Status;
}
