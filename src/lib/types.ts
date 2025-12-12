export type TicketStatus = "Open" | "In Progress" | "Resolved";

export type Ticket = {
  id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  lastUpdated: string;
};

export type Message = {
  id: string;
  text: string;
  timestamp: string;
  sender: "user" | "agent";
  avatarUrl: string;
};
