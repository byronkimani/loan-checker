/**
 * Validation utilities for loan application search
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates a phone number input
 * - Must be exactly 10 digits
 * - Must start with 0 or 1
 * - Only numeric characters allowed
 */
export const validatePhoneNumber = (phone: string): ValidationResult => {
  // Check if empty
  if (!phone || phone.trim() === "") {
    return {
      isValid: false,
      error: "Phone number is required",
    };
  }

  // Check if contains only digits
  if (!/^\d+$/.test(phone)) {
    return {
      isValid: false,
      error: "Phone number must contain only digits",
    };
  }

  // Check length
  if (phone.length !== 10) {
    return {
      isValid: false,
      error: "Phone number must be exactly 10 digits",
    };
  }

  // Check if starts with 0 or 1 (Kenyan format)
  if (!phone.startsWith("0") && !phone.startsWith("1")) {
    return {
      isValid: false,
      error: "Phone number must start with 0 or 1",
    };
  }

  return { isValid: true };
};

/**
 * Validates an application ID input
 * - Minimum 5 characters
 * - Alphanumeric only (letters and numbers)
 * - Case-insensitive
 */
export const validateApplicationId = (appId: string): ValidationResult => {
  // Check if empty
  if (!appId || appId.trim() === "") {
    return {
      isValid: false,
      error: "Application ID is required",
    };
  }

  // Check minimum length
  if (appId.length < 5) {
    return {
      isValid: false,
      error: "Application ID must be at least 5 characters",
    };
  }

  // Check if alphanumeric (letters, numbers, and hyphens allowed)
  if (!/^[a-zA-Z0-9-]+$/.test(appId)) {
    return {
      isValid: false,
      error: "Application ID must contain only letters, numbers, and hyphens",
    };
  }

  return { isValid: true };
};

/**
 * Filters input to allow only numeric characters
 * Used for phone number input masking
 */
export const filterNumericInput = (value: string): string => {
  return value.replace(/\D/g, "");
};

/**
 * Formats a phone number for display
 * Example: 0712345678 -> 0712 345 678
 */
export const formatPhoneNumber = (phone: string): string => {
  if (phone.length !== 10) return phone;
  return `${phone.slice(0, 4)} ${phone.slice(4, 7)} ${phone.slice(7)}`;
};

/**
 * Formats currency for display (Kenyan Shillings)
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formats date for display
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-KE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};
