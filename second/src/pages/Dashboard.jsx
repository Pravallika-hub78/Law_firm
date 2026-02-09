import React, { useState } from 'react';

import { FileText, DollarSign } from 'lucide-react';
import Sidebar from '../components/Dashboard/Sidebar';
import Topbar from '../components/Dashboard/Topbar';
import TodaysAgenda from '../components/Dashboard/TodaysAgenda';
import TodaysHearings from '../components/Dashboard/TodaysHearings';
import MetricsGrid from '../components/Dashboard/MetricsGrid';
import UpcomingHearings from '../components/Dashboard/UpcomingHearings';
import PendingTasks from '../components/Dashboard/PendingTasks';
import CalendarWidget from '../components/Dashboard/CalendarWidget';
import QuickActions from '../components/Dashboard/QuickActions';
import { styles } from '../styles/dashboardstyles';
export default function Dashboard() {
 
  // Sample data
  const todaysAgenda = [
    { time: '09:00 AM', task: 'Client Meeting - Smith vs. Jones', type: 'meeting' },
    { time: '11:30 AM', task: 'Draft Contract Review', type: 'review' },
    { time: '02:00 PM', task: 'Court Hearing - Case #2024-456', type: 'hearing' }
  ];

  const todaysHearings = [
    { time: '10:00 AM', case: 'Johnson Corp. vs. State', courtroom: 'Room 304', judge: 'Hon. Martinez' },
    { time: '03:00 PM', case: 'Estate of Williams', courtroom: 'Room 102', judge: 'Hon. Chen' }
  ];

  const metrics = [
    { label: 'Active Cases', value: '47', icon: FileText },
    { label: 'Pending Drafts', value: '12', icon: FileText },
    { label: 'Awaiting Payments', value: '8', icon: DollarSign },
    { label: 'Overdue Bills', value: '3', icon: DollarSign },
    { label: 'Revenue This Month', value: '$48.5K', icon: DollarSign }
  ];

  const upcomingHearings = [
    { date: 'Jan 12', case: 'Anderson vs. Tech Corp', court: 'District Court', time: '10:00 AM' },
    { date: 'Jan 15', case: 'Estate Planning - Miller', court: 'Probate Court', time: '02:30 PM' },
    { date: 'Jan 18', case: 'Contract Dispute #2024-789', court: 'Civil Court', time: '09:00 AM' },
    { date: 'Jan 22', case: 'Thompson Family Trust', court: 'Probate Court', time: '11:00 AM' }
  ];

  const pendingTasks = [
    { task: 'Review merger agreement', assignedTo: 'Sarah Mitchell', deadline: 'Jan 11', priority: 'High' },
    { task: 'File motion for summary judgment', assignedTo: 'Michael Chen', deadline: 'Jan 13', priority: 'Critical' },
    { task: 'Client consultation follow-up', assignedTo: 'Emma Rodriguez', deadline: 'Jan 14', priority: 'Medium' },
    { task: 'Draft employment contract', assignedTo: 'David Park', deadline: 'Jan 16', priority: 'Low' }
  ];

  const notifications = [
    'New case assignment: Williams Estate',
    'Payment received: Johnson Corp ($15,000)',
    'Hearing rescheduled: Anderson vs Tech',
    'Document ready for review'
  ];

  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.main}>
        <Topbar notifications={notifications} />

        <div style={styles.content}>
          {/* Row 1: Today's Agenda & Today's Hearings */}
          <div style={styles.row}>
            <div style={styles.rowGrid3}>
              <TodaysAgenda agenda={todaysAgenda} />
              <TodaysHearings hearings={todaysHearings} />
              <CalendarWidget />
            </div>
          </div>

          {/* Row 2: Metrics */}
          <div style={styles.row}>
            <MetricsGrid metrics={metrics} />
          </div>

          {/* Row 3: Upcoming Hearings & Pending Tasks */}
          <div style={styles.row}>
            <div style={styles.rowGrid3}>
              <UpcomingHearings hearings={upcomingHearings} />
              <PendingTasks tasks={pendingTasks} />
            </div>
          </div>

          {/* Row 4: Calendar */}
        </div>
      </div>

      <QuickActions />
    </div>
  );
}