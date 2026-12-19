import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';

const asDate = (value) => {
  if (!value) return null;
  const date = value instanceof Date ? value : parseISO(String(value));
  return isValid(date) ? date : null;
};

export const formatDate = (value) => {
  const date = asDate(value);
  return date ? format(date, 'd MMM yyyy') : '—';
};

export const formatRelative = (value) => {
  const date = asDate(value);
  return date ? formatDistanceToNow(date, { addSuffix: true }) : '';
};

export const daysSince = (value) => {
  const date = asDate(value);
  if (!date) return null;
  const diff = Date.now() - date.getTime();
  return Math.max(0, Math.floor(diff / 86400000));
};

export const isOverdue = (application) => {
  if (!application?.followUpDate) return false;
  if (application.status === 'Offer' || application.status === 'Rejected') return false;
  const date = asDate(application.followUpDate);
  return Boolean(date && date.getTime() < Date.now());
};

export const toDateInput = (value) => {
  const date = asDate(value);
  return date ? format(date, 'yyyy-MM-dd') : '';
};

export const greetingFor = (date = new Date()) => {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

export const firstName = (name = '') => name.trim().split(/\s+/)[0] || 'there';


/** 75 -> "1:15" */
export const formatClock = (totalSeconds) => {
  const safe = Math.max(0, Math.round(totalSeconds || 0));
  const minutes = Math.floor(safe / 60);
  const seconds = String(safe % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
};
