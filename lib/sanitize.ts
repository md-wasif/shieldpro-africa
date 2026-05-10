import xss from 'xss';
import sanitize from 'mongo-sanitize';

/**
 * Sanitizes an object to prevent XSS (Cross-Site Scripting) and NoSQL Injection.
 * Modifies the object in place, but also returns it for convenience.
 */
export function sanitizeInput<T>(input: T): T {
  if (input === null || input === undefined) {
    return input;
  }

  // 1. Prevent NoSQL Injection by stripping keys that start with '$' or '.'
  const sanitizedNoSQL = sanitize(input) as any;

  // 2. Prevent XSS by recursively cleaning string values
  return sanitizeXSS(sanitizedNoSQL);
}

function sanitizeXSS(obj: any): any {
  if (typeof obj === 'string') {
    return xss(obj);
  }

  if (Array.isArray(obj)) {
    return obj.map(item => sanitizeXSS(item));
  }

  if (typeof obj === 'object' && obj !== null) {
    const cleaned: any = {};
    for (const key of Object.keys(obj)) {
      cleaned[key] = sanitizeXSS(obj[key]);
    }
    return cleaned;
  }

  return obj;
}
