export type Role = 'STUDENT' | 'ADMIN';

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}

export interface User {
  id: number;
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  role: Role;
  cetPercentile?: number;
  jeePercentile?: number;
  marks12th?: number;
  profile?: StudentProfile;
}

export interface StudentProfile {
  age?: number;
  cetPercentile?: number;
  jeePercentile?: number;
  marks12th?: number;
  city?: string;
  state?: string;
}

export interface College {
  id: string;
  name: string;
  slug: string;
  description: string;
  city: string;
  state: string;
  fees: number;
  website: string;
  phone?: string;
  contactEmail: string;
  contactPhone: string;
  imageUrl: string;
  programs: Program[];
  isBookmarked?: boolean;
}

export interface Program {
  id: number;
  name: string;
  degree: string;
  durationYears: number;
  cutoffs: Cutoff[];
}

export interface Cutoff {
  id: number;
  year: number;
  exam: 'CET' | 'JEE';
  percentileCutoff: number;
}

export interface Ticket {
  id: number;
  subject: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority?: 'LOW' | 'MEDIUM' | 'HIGH';
  createdAt: string;
  updatedAt?: string;
  collegeId?: number;
  collegeName?: string;
}

export interface TicketMessage {
  id: string;
  content: string;
  senderId: string;
  senderName: string;
  isAdmin: boolean;
  createdAt: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  authorName: string;
  publishedAt: string;
  imageUrl?: string;
  tags?: string[];
}
