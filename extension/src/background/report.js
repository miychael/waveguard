import { api } from './api.js';
import { getReporterId } from './storage.js';
import { hostnameOf } from '../lib/normalize.js';

// fields: { url?, sender_email?, sender_display_name?, excerpt?, reason? }
export async function submitReport(fields) {
  const reporter_id = await getReporterId();
  const result = await api('/api/reports', { method: 'POST', body: { ...fields, reporter_id }, timeoutMs: 5000 });
  await rememberReport(fields.url);
  return result;
}

// Remember which sites this user reported, so the side panel can say so.
async function rememberReport(url) {
  const host = hostnameOf(url);
  if (!host) return;
  const { myReports = {} } = await chrome.storage.local.get('myReports');
  myReports[host] = Date.now();
  await chrome.storage.local.set({ myReports });
}