export interface Student {
  id: string;
  name: string;
  email: string;
  grade: string;
  avatar: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'present' | 'absent' | 'late';
  subject: string;
}

export interface ExamResult {
  id: string;
  subject: string;
  score: number;
  total: number;
  date: string;
  grade: string;
}

export interface Payment {
  id: string;
  description: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
  method?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'link';
  subject: string;
  size?: string;
  url: string;
}
