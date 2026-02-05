
export type AppView = 
  | 'ONBOARDING' 
  | 'AUTH_LOGIN' 
  | 'AUTH_REGISTER' 
  | 'DASHBOARD' 
  | 'EXCHANGE' 
  | 'PAYMENTS' 
  | 'QR_PAY' 
  | 'PROFILE' 
  | 'CHAT' 
  | 'CARDS_TRANS' 
  | 'KYC';

export interface User {
  id: string;
  name: string;
  email: string;
  balanceMdl: number;
  balanceBtc: number;
  isVerified: boolean;
  avatar: string;
}

export interface Transaction {
  id: string;
  type: 'SEND' | 'RECEIVE' | 'EXCHANGE' | 'PAYMENT';
  amount: number;
  currency: 'MDL' | 'BTC' | 'ETH';
  description: string;
  date: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  isUser: boolean;
  avatar: string;
}

export interface BankCard {
  id: string;
  bank: 'MAIB' | 'Victoriabank' | 'OTP' | 'MoBank';
  last4: string;
  type: 'VISA' | 'MASTERCARD';
  expiry: string;
}
