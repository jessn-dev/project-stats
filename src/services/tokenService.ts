export interface TokenHealth {
  status: 'OK' | 'WARNING' | 'EXPIRED';
  daysRemaining: number;
}

export const checkTokenHealth = (expirationDateStr: string): TokenHealth => {
  if (!expirationDateStr) {
    return { status: 'OK', daysRemaining: 999 };
  }

  const expirationDate = new Date(expirationDateStr);
  const now = new Date();
  
  const diffTime = expirationDate.getTime() - now.getTime();
  const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (daysRemaining <= 0) {
    return { status: 'EXPIRED', daysRemaining };
  } else if (daysRemaining <= 7) {
    return { status: 'WARNING', daysRemaining };
  }
  
  return { status: 'OK', daysRemaining };
};
