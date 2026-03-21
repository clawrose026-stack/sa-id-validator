export type Gender = 'male' | 'female';
export type Citizenship = 'sa-citizen' | 'permanent-resident';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  extractedData?: {
    birthDate: Date;
    gender: Gender;
    citizenship: Citizenship;
    age: number;
  };
}

export function calculateLuhnChecksum(digits: string): number {
  let oddSum = 0;
  for (let i = 0; i < 12; i += 2) {
    oddSum += parseInt(digits[i], 10);
  }
  let evenDigits = '';
  for (let i = 1; i < 12; i += 2) {
    evenDigits += digits[i];
  }
  const evenConcatenated = parseInt(evenDigits, 10);
  const evenMultiplied = evenConcatenated * 2;
  let evenSum = 0;
  for (const digit of String(evenMultiplied)) {
    evenSum += parseInt(digit, 10);
  }
  const total = oddSum + evenSum;
  return (10 - (total % 10)) % 10;
}

export function validateSAID(id: string): ValidationResult {
  const errors: string[] = [];
  
  // Check if input is exactly 13 digits
  if (!/^\d{13}$/.test(id)) {
    errors.push('SA ID must be exactly 13 digits');
    return { valid: false, errors };
  }
  
  // Extract components
  const yy = parseInt(id.substring(0, 2), 10);
  const mm = parseInt(id.substring(2, 4), 10);
  const dd = parseInt(id.substring(4, 6), 10);
  const genderDigit = parseInt(id.substring(6, 7), 10);
  const citizenshipDigit = parseInt(id.substring(10, 11), 10);
  const checksumDigit = parseInt(id.substring(12, 13), 10);
  
  // Validate date (YYMMDD)
  // Convert YY to full year (1900-1999 for 00-99)
  const fullYear = yy < 100 ? 1900 + yy : yy;
  
  // Check month validity
  if (mm < 1 || mm > 12) {
    errors.push('Invalid month in date of birth');
  }
  
  // Check day validity (basic check)
  if (dd < 1 || dd > 31) {
    errors.push('Invalid day in date of birth');
  } else {
    // More precise day validation
    const date = new Date(fullYear, mm - 1, dd);
    if (date.getFullYear() !== fullYear || 
        date.getMonth() !== mm - 1 || 
        date.getDate() !== dd) {
      errors.push('Invalid date of birth');
    }
  }
  
  // Check if date is in the future
  const birthDate = new Date(fullYear, mm - 1, dd);
  const today = new Date();
  if (birthDate > today) {
    errors.push('Date of birth cannot be in the future');
  }
  
  // Validate Luhn checksum
  const calculatedChecksum = calculateLuhnChecksum(id.substring(0, 12));
  if (calculatedChecksum !== checksumDigit) {
    errors.push('Invalid checksum');
  }
  
  // If there are any errors, return invalid
  if (errors.length > 0) {
    return { valid: false, errors };
  }
  
  // Extract gender from digit (0-4 = female, 5-9 = male for SA citizens)
  const gender: Gender = genderDigit < 5 ? 'female' : 'male';
  
  // Extract citizenship from digit (0 = SA citizen, 1 = permanent resident)
  const citizenship: Citizenship = citizenshipDigit === 0 ? 'sa-citizen' : 'permanent-resident';
  
  // Calculate age
  const age = Math.floor((today.getTime() - birthDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
  
  return {
    valid: true,
    errors: [],
    extractedData: {
      birthDate,
      gender,
      citizenship,
      age
    }
  };
}

