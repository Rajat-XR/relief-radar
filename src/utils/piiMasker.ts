/**
 * PII Masker — Regex-based anonymization for GDPR compliance.
 * Masks phone numbers, emails, Aadhaar numbers, and common Indian names.
 */

// Indian phone numbers: +91, 0-prefix, or plain 10-digit starting with 6-9
const PHONE_REGEX = /\b(\+91[\s-]?)?0?[6-9]\d{9}\b/g;

// Email addresses
const EMAIL_REGEX = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;

// Aadhaar-like 12-digit numbers (grouped or plain)
const AADHAAR_REGEX = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g;

// Common Indian names (expanded list for realistic masking)
const COMMON_NAMES = [
  'Sharma', 'Patel', 'Gupta', 'Singh', 'Kumar', 'Reddy', 'Kapoor', 'Mehta',
  'Verma', 'Joshi', 'Nair', 'Rao', 'Mishra', 'Shah', 'Agarwal', 'Chopra',
  'Aarav', 'Priya', 'Rohan', 'Sneha', 'Vikram', 'Ananya', 'Karan', 'Diya',
  'Arjun', 'Meera', 'Rahul', 'Neha', 'Sanjay', 'Pooja', 'Amit', 'Divya',
  'Rajesh', 'Sunita', 'Ravi', 'Anjali', 'Suresh', 'Kavita', 'Arun', 'Rekha',
  'Mohan', 'Lakshmi', 'Ramesh', 'Geeta', 'Vikas', 'Suman', 'Ashok', 'Manju',
];

// Name pattern: Mr./Mrs./Ms./Dr. followed by a word (title + name)
const TITLE_NAME_REGEX = /\b(Mr\.|Mrs\.|Ms\.|Dr\.|Shri|Smt\.?)\s+[A-Z][a-z]+/g;

export function maskPII(text: string): string {
  let masked = text;

  // Mask phone numbers
  masked = masked.replace(PHONE_REGEX, '[REDACTED-PHONE]');

  // Mask emails
  masked = masked.replace(EMAIL_REGEX, '[REDACTED-EMAIL]');

  // Mask Aadhaar-like numbers
  masked = masked.replace(AADHAAR_REGEX, '[REDACTED-ID]');

  // Mask titled names (Mr. Sharma, Dr. Patel, etc.)
  masked = masked.replace(TITLE_NAME_REGEX, '[REDACTED-NAME]');

  // Mask known common names (case-insensitive, word boundary)
  for (const name of COMMON_NAMES) {
    const nameRegex = new RegExp(`\\b${name}\\b`, 'gi');
    masked = masked.replace(nameRegex, '[REDACTED]');
  }

  return masked;
}

/**
 * Count how many PII items were found in the text.
 */
export function countPII(text: string): number {
  let count = 0;
  count += (text.match(PHONE_REGEX) || []).length;
  count += (text.match(EMAIL_REGEX) || []).length;
  count += (text.match(AADHAAR_REGEX) || []).length;
  count += (text.match(TITLE_NAME_REGEX) || []).length;
  for (const name of COMMON_NAMES) {
    const nameRegex = new RegExp(`\\b${name}\\b`, 'gi');
    count += (text.match(nameRegex) || []).length;
  }
  return count;
}
