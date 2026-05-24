export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Open' | 'In Progress' | 'Closed';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface ActivityEntry {
  action: string;
  user: string;
  timestamp: string;
}

export interface Ticket {
  _id: string;
  title: string;
  description: string;
  priority: Priority;
  category: string;
  assignedTo: string;
  status: Status;
  createdBy: string;
  activity: ActivityEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketFormData {
  title: string;
  description: string;
  priority: Priority;
  category: string;
  assignedTo: string;
  status: Status;
}

export interface TicketsResponse {
  tickets: Ticket[];
  total: number;
  page: number;
  totalPages: number;
}

export interface DashboardStats {
  total: number;
  open: number;
  inProgress: number;
  closed: number;
}
