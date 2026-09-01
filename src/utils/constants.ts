import { EmailAnalysisRequest } from '../types/analysis';

export interface SampleEmailScenario {
  id: string;
  name: string;
  badge: string;
  type: 'PHISHING' | 'HIGH_RISK' | 'SAFE';
  data: EmailAnalysisRequest;
}

export const SAMPLE_SCENARIOS: SampleEmailScenario[] = [
  {
    id: 'paypal-phish',
    name: 'PayPal Account Suspension',
    badge: 'CRITICAL PHISHING',
    type: 'PHISHING',
    data: {
      senderEmail: 'security@paypa1-login.com',
      senderName: 'PayPal Security Support',
      subject: 'Your account will be suspended!',
      body: 'Your account will be suspended due to suspicious activity.\nPlease verify your account immediately.\n\nTo restore full access, click the secure verification link:\nhttp://paypa1-login.com/verify\n\nFailure to verify within 24 hours will result in permanent account termination.',
      attachments: [],
    },
  },
  {
    id: 'm365-phish',
    name: 'Microsoft 365 Password Expiry',
    badge: 'HIGH RISK LURE',
    type: 'PHISHING',
    data: {
      senderEmail: 'admin@micros0ft-security-update.com',
      senderName: 'Microsoft 365 Team',
      subject: 'Action Required: Your password expires in 2 hours',
      body: 'Dear user,\n\nYour Office 365 domain credentials are set to expire today.\nTo keep your current password and avoid losing email access, re-authenticate immediately:\n\nhttp://micros0ft-security-update.com/login\n\nThank you,\nMicrosoft IT Administration',
      attachments: [],
    },
  },
  {
    id: 'amazon-decoy',
    name: 'Amazon Fake Refund / Invoice',
    badge: 'SUSPICIOUS REFUND',
    type: 'PHISHING',
    data: {
      senderEmail: 'billing@amaz0n-support-portal.net',
      senderName: 'Amazon Prime Billing',
      subject: 'Refund Confirmation: Order #938210 - Action Required',
      body: 'Thank you for your order. We charged your account $849.99 for Apple iPhone 15 Pro.\nIf you did not authorize this payment, please review the refund link immediately and cancel the unauthorized transaction: http://amaz0n-support-portal.net/refund',
      attachments: [],
    },
  },
  {
    id: 'bank-alert',
    name: 'Bank Unauthorized Wire Alert',
    badge: 'FINANCIAL THREAT',
    type: 'PHISHING',
    data: {
      senderEmail: 'alerts@chase-secure-verify.net',
      senderName: 'Chase Fraud Prevention',
      subject: 'URGENT: Unauthorized Wire Transfer Detected ($4,250.00)',
      body: 'A wire transfer request of $4,250.00 was requested from your checking account.\nIf you did not authorize this transfer, click below to lock your account immediately:\n\nhttp://chase-secure-verify.net/auth/dispute\n\nSecurity Reference: #TXN-90234',
      attachments: [],
    },
  },
  {
    id: 'safe-internal',
    name: 'Safe Internal Company Memo',
    badge: 'VERIFIED SAFE',
    type: 'SAFE',
    data: {
      senderEmail: 'hr@company.com',
      senderName: 'Corporate People Operations',
      subject: 'Q3 All-Hands Meeting & Team Lunch Schedule',
      body: 'Hi Team,\n\nPlease join us for our quarterly all-hands meeting this Thursday at 2:00 PM in the main auditorium.\n\nYou can view the full agenda and submit questions here:\nhttps://company.com/allhands-agenda\n\nLooking forward to seeing everyone!',
      attachments: [],
    },
  },
];
