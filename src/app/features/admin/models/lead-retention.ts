import { type DocumentFields } from '@core/interfaces/i-document-store';
import { type Lead } from './lead.model';

/**
 * How long a lead keeps its personal details (0032): 12 months, as the privacy policy says.
 * `firestore.rules` (`isLeadAnonymised`) refuses an earlier anonymise with the same number.
 */
export const LEAD_KEEP_DAYS = 365;
/** A day more than the rules, so a computer whose clock runs fast never asks too early. */
const CLOCK_MARGIN_DAYS = 1;
const MS_PER_DAY = 86_400_000;

/**
 * @param lead A lead.
 * @param now The current time.
 * @returns Whether its personal details are due to be cleared: it can be dated, is older than the
 *   time leads are kept, and hasn't been anonymised yet.
 */
export function isDueForAnonymising(lead: Lead, now: Date): boolean {
  return (
    !lead.anonymised &&
    lead.receivedAt !== null &&
    now.getTime() - lead.receivedAt > (LEAD_KEEP_DAYS + CLOCK_MARGIN_DAYS) * MS_PER_DAY
  );
}

/**
 * @param lead A lead.
 * @param now The current time.
 * @returns The lead as stored, with its name, phone, email and message cleared and the time noted;
 *   everything else exactly as read (the rules refuse any other change).
 */
export function anonymisedFields(lead: Lead, now: Date): DocumentFields {
  return {
    ...lead.fields,
    name: '',
    phone: '',
    email: '',
    message: '',
    anonymisedAt: now.toISOString(),
  };
}
