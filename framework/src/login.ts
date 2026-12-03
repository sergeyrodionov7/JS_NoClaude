export function cleanPhone(phone: string): string {
  return phone.replace(/[\s()-]/g, '');
}

export function normalizePhone(phone: string): string {
  const cleaned = cleanPhone(phone);
  return cleaned.startsWith('8') ? '+7' + cleaned.slice(1) : cleaned;
}

export function validatePhone(phone: string): boolean {
  return /^(\+7|8)\d{10}$/.test(cleanPhone(phone));
}

export const validatePassword = (password: string) => password.length >= 6;

// Учебная проверка данных в браузере.
export function checkCredentials(phone: string, password: string): boolean {
  return normalizePhone(phone) === '+79991234567' && password === 'dodo1234';
}
