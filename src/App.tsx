/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  GraduationCap, 
  CreditCard, 
  FileText, 
  Bell, 
  Search, 
  User,
  LogOut,
  ChevronRight,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  BookOpen
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Types
import { Student, AttendanceRecord, ExamResult, Payment, Resource } from './types';

// Mock Data
const MOCK_STUDENT: Student = {
  id: 'STU12345',
  name: 'Raza Ali',
  email: 'raza.ali@edu.flow',
  grade: 'Grade 11 - Science',
  avatar: 'https://picsum.photos/seed/alex/200'
};

const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { date: '2024-03-10', status: 'present', subject: 'Mathematics' },
  { date: '2024-03-11', status: 'present', subject: 'Physics' },
  { date: '2024-03-12', status: 'late', subject: 'Chemistry' },
  { date: '2024-03-13', status: 'present', subject: 'Biology' },
  { date: '2024-03-14', status: 'absent', subject: 'English' },
];

const MOCK_EXAMS: ExamResult[] = [
  { id: '1', subject: 'Mathematics', score: 88, total: 100, date: '2024-02-15', grade: 'A' },
  { id: '2', subject: 'Physics', score: 92, total: 100, date: '2024-02-18', grade: 'A+' },
  { id: '3', subject: 'Chemistry', score: 75, total: 100, date: '2024-02-22', grade: 'B' },
  { id: '4', subject: 'Biology', score: 84, total: 100, date: '2024-03-01', grade: 'A-' },
];

const MOCK_PAYMENTS: Payment[] = [
  { id: 'PAY-001', description: 'Tuition Fee - Q1', amount: 1200, date: '2024-01-15', status: 'paid', method: 'Credit Card' },
  { id: 'PAY-002', description: 'Lab Equipment Fee', amount: 150, date: '2024-02-10', status: 'paid', method: 'PayPal' },
  { id: 'PAY-003', description: 'Library Membership', amount: 50, date: '2024-03-05', status: 'pending' },
  { id: 'PAY-004', description: 'Tuition Fee - Q2', amount: 1200, date: '2024-04-15', status: 'pending' },
];

const MOCK_RESOURCES: Resource[] = [
  { id: 'RES-001', title: 'Advanced Calculus Notes', type: 'pdf', subject: 'Mathematics', size: '2.4 MB', url: '#' },
  { id: 'RES-002', title: 'Quantum Mechanics Basics', type: 'pdf', subject: 'Physics', size: '4.1 MB', url: '#' },
  { id: 'RES-003', title: 'Organic Chemistry Guide', type: 'pdf', subject: 'Chemistry', size: '3.8 MB', url: '#' },
  { id: 'RES-004', title: 'Cell Biology Diagrams', type: 'pdf', subject: 'Biology', size: '1.2 MB', url: '#' },
  { id: 'RES-005', title: 'World History Timeline', type: 'pdf', subject: 'History', size: '5.5 MB', url: '#' },
];

type Tab = 'dashboard' | 'attendance' | 'exams' | 'payments' | 'resources';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'attendance': return <AttendanceView />;
      case 'exams': return <ExamsView />;
      case 'payments': return <PaymentsView />;
      case 'resources': return <ResourcesView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
            <span className="text-xl font-bold tracking-tight text-slate-800">RAZA ALI</span>
          </div>

          <nav className="space-y-1">
            <SidebarItem 
              icon={<LayoutDashboard size={20} />} 
              label="Dashboard" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            <SidebarItem 
              icon={<CalendarCheck size={20} />} 
              label="Attendance" 
              active={activeTab === 'attendance'} 
              onClick={() => setActiveTab('attendance')} 
            />
            <SidebarItem 
              icon={<GraduationCap size={20} />} 
              label="Exams" 
              active={activeTab === 'exams'} 
              onClick={() => setActiveTab('exams')} 
            />
            <SidebarItem 
              icon={<CreditCard size={20} />} 
              label="Payments" 
              active={activeTab === 'payments'} 
              onClick={() => setActiveTab('payments')} 
            />
            <SidebarItem 
              icon={<FileText size={20} />} 
              label="Resources" 
              active={activeTab === 'resources'} 
              onClick={() => setActiveTab('resources')} 
            />
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <img 
              src={MOCK_STUDENT.avatar} 
              alt={MOCK_STUDENT.name} 
              className="w-10 h-10 rounded-full border border-slate-200"
              referrerPolicy="no-referrer"
            />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-800 truncate">{MOCK_STUDENT.name}</p>
              <p className="text-xs text-slate-500 truncate">{MOCK_STUDENT.grade}</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-600 transition-colors w-full">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search for subjects, exams, or files..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-brand-500 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-700">Term 2, 2024</span>
              <ChevronRight size={16} className="text-slate-400" />
            </div>
          </div>
        </header>

        {/* View Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// --- Sub-Views ---

function DashboardView() {
  const attendanceRate = (MOCK_ATTENDANCE.filter(r => r.status === 'present').length / MOCK_ATTENDANCE.length) * 100;
  const avgScore = MOCK_EXAMS.reduce((acc, curr) => acc + curr.score, 0) / MOCK_EXAMS.length;

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, {MOCK_STUDENT.name.split(' ')[0]}!</h1>
          <p className="text-slate-500 mt-1">Here's what's happening with your studies today.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Current GPA</p>
          <p className="text-4xl font-bold text-brand-600">3.85</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<CalendarCheck className="text-emerald-600" />} 
          label="Attendance" 
          value={`${attendanceRate}%`} 
          trend="+2.5% from last month"
          color="emerald"
        />
        <StatCard 
          icon={<TrendingUp className="text-blue-600" />} 
          label="Avg. Exam Score" 
          value={`${avgScore.toFixed(1)}%`} 
          trend="Top 15% of class"
          color="blue"
        />
        <StatCard 
          icon={<CreditCard className="text-amber-600" />} 
          label="Pending Payments" 
          value={`$${MOCK_PAYMENTS.filter(p => p.status === 'pending').reduce((a, b) => a + b.amount, 0)}`} 
          trend="Next due in 12 days"
          color="amber"
        />
        <StatCard 
          icon={<BookOpen className="text-purple-600" />} 
          label="New Resources" 
          value="12" 
          trend="Added this week"
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">Academic Performance</h3>
            <select className="text-sm border-none bg-slate-100 rounded-lg px-3 py-1 focus:ring-0">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_EXAMS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#0ea5e9" 
                  strokeWidth={3} 
                  dot={{ r: 6, fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Upcoming Schedule</h3>
          <div className="space-y-6">
            <ScheduleItem time="09:00 AM" title="Mathematics" type="Lecture" room="Room 302" />
            <ScheduleItem time="11:30 AM" title="Physics Lab" type="Practical" room="Lab B" />
            <ScheduleItem time="02:00 PM" title="Chemistry" type="Seminar" room="Hall 1" />
            <ScheduleItem time="04:00 PM" title="Study Group" type="Discussion" room="Library" />
          </div>
          <button className="w-full mt-8 py-3 bg-slate-50 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-100 transition-colors">
            View Full Calendar
          </button>
        </div>
      </div>
    </div>
  );
}

function AttendanceView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Attendance Tracking</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50">Export Report</button>
          <button className="px-4 py-2 bg-brand-600 text-white rounded-xl text-sm font-medium hover:bg-brand-700">Request Leave</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 glass-card overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_ATTENDANCE.map((record, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">{record.date}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{record.subject}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium",
                      record.status === 'present' && "bg-emerald-100 text-emerald-700",
                      record.status === 'absent' && "bg-red-100 text-red-700",
                      record.status === 'late' && "bg-amber-100 text-amber-700"
                    )}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-brand-600 text-sm font-medium hover:underline">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-8 border-emerald-500 border-t-slate-100 mb-4">
              <span className="text-2xl font-bold text-slate-800">92%</span>
            </div>
            <h4 className="font-bold text-slate-800">Monthly Average</h4>
            <p className="text-sm text-slate-500 mt-1">Excellent consistency!</p>
          </div>
          
          <div className="glass-card p-6">
            <h4 className="font-bold text-slate-800 mb-4">Summary</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Present</span>
                <span className="font-semibold text-emerald-600">18 Days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Absent</span>
                <span className="font-semibold text-red-600">1 Day</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Late</span>
                <span className="font-semibold text-amber-600">1 Day</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExamsView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Exams & Results</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50">Exam Schedule</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_EXAMS.map((exam) => (
          <div key={exam.id} className="glass-card p-6 flex flex-col items-center text-center">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-xl font-bold",
              exam.score >= 90 ? "bg-emerald-100 text-emerald-600" : 
              exam.score >= 80 ? "bg-blue-100 text-blue-600" : "bg-amber-100 text-amber-600"
            )}>
              {exam.grade}
            </div>
            <h3 className="font-bold text-slate-800">{exam.subject}</h3>
            <p className="text-sm text-slate-500 mt-1">{exam.date}</p>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-6 overflow-hidden">
              <div 
                className={cn(
                  "h-full rounded-full",
                  exam.score >= 90 ? "bg-emerald-500" : 
                  exam.score >= 80 ? "bg-blue-500" : "bg-amber-500"
                )}
                style={{ width: `${exam.score}%` }}
              ></div>
            </div>
            <div className="flex justify-between w-full mt-2 text-xs font-medium">
              <span className="text-slate-400">Score</span>
              <span className="text-slate-700">{exam.score}/{exam.total}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Grade Distribution</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_EXAMS}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {MOCK_EXAMS.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.score >= 90 ? '#10b981' : entry.score >= 80 ? '#3b82f6' : '#f59e0b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function PaymentsView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Payments & Fees</h2>
        <button className="px-4 py-2 bg-brand-600 text-white rounded-xl text-sm font-medium hover:bg-brand-700">Make a Payment</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-800">Transaction History</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {MOCK_PAYMENTS.map((payment) => (
                <div key={payment.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-2 rounded-lg",
                      payment.status === 'paid' ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                    )}>
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{payment.description}</p>
                      <p className="text-xs text-slate-500">{payment.date} • {payment.method || 'Pending'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-800">${payment.amount}</p>
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      payment.status === 'paid' ? "text-emerald-600" : "text-amber-600"
                    )}>
                      {payment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 bg-brand-600 text-white">
            <p className="text-brand-100 text-sm font-medium">Outstanding Balance</p>
            <h3 className="text-3xl font-bold mt-1">$1,250.00</h3>
            <div className="mt-6 p-4 bg-white/10 rounded-xl border border-white/20">
              <div className="flex justify-between text-xs mb-2">
                <span>Next Payment Due</span>
                <span className="font-bold">April 15, 2024</span>
              </div>
              <div className="w-full bg-white/20 h-1.5 rounded-full">
                <div className="bg-white h-full rounded-full w-1/3"></div>
              </div>
            </div>
            <button className="w-full mt-6 py-3 bg-white text-brand-600 font-bold rounded-xl hover:bg-brand-50 transition-colors">
              Pay Now
            </button>
          </div>

          <div className="glass-card p-6">
            <h4 className="font-bold text-slate-800 mb-4">Payment Methods</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl">
                <div className="w-10 h-6 bg-slate-100 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-800">•••• 4242</p>
                  <p className="text-[10px] text-slate-500">Expires 12/25</p>
                </div>
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              </div>
              <button className="w-full py-2 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-xs font-medium hover:border-brand-300 hover:text-brand-600 transition-all">
                + Add New Method
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResourcesView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Educational Resources</h2>
        <div className="flex gap-2">
          <select className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 focus:ring-brand-500">
            <option>All Subjects</option>
            <option>Mathematics</option>
            <option>Physics</option>
            <option>Chemistry</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_RESOURCES.map((resource) => (
          <div key={resource.id} className="glass-card p-5 group hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-red-50 text-red-600 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors">
                <FileText size={24} />
              </div>
              <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                <Download size={18} />
              </button>
            </div>
            <h3 className="font-bold text-slate-800 group-hover:text-brand-600 transition-colors">{resource.title}</h3>
            <p className="text-xs text-slate-500 mt-1">{resource.subject} • {resource.size}</p>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">PDF Document</span>
              <button className="text-sm font-bold text-brand-600 hover:underline flex items-center gap-1">
                Open File <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Components ---

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all",
        active ? "sidebar-item-active" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
      )}
    >
      {icon}
      <span>{label}</span>
      {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 bg-brand-600 rounded-full" />}
    </button>
  );
}

function StatCard({ icon, label, value, trend, color }: { icon: React.ReactNode, label: string, value: string, trend: string, color: string }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-slate-50 rounded-lg">
          {icon}
        </div>
        <span className="text-xs font-medium text-slate-400">This Month</span>
      </div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
      <p className="text-[10px] font-medium text-slate-400 mt-2 flex items-center gap-1">
        <CheckCircle2 size={12} className="text-emerald-500" />
        {trend}
      </p>
    </div>
  );
}

function ScheduleItem({ time, title, type, room }: { time: string, title: string, type: string, room: string }) {
  return (
    <div className="flex gap-4">
      <div className="text-right shrink-0 w-16">
        <p className="text-xs font-bold text-slate-800">{time}</p>
        <p className="text-[10px] text-slate-400 uppercase font-bold">Starts</p>
      </div>
      <div className="relative pl-4 border-l-2 border-slate-100 pb-1">
        <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-brand-500"></div>
        <h4 className="text-sm font-bold text-slate-800">{title}</h4>
        <p className="text-xs text-slate-500">{type} • {room}</p>
      </div>
    </div>
  );
}
