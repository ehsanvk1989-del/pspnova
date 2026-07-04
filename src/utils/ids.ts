// Mock ID generators. These produce realistic-looking identifiers for the demo.
// None of these map to anything real.

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';

function randomToken(length: number): string {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return out;
}

export function txnId(): string {
  return `txn_${randomToken(6)}`;
}

export function payId(): string {
  return `pay_${randomToken(6)}`;
}

export function evtId(): string {
  return `evt_${randomToken(6)}`;
}

export function setId(): string {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(Math.random() * 900) + 100);
  return `set_${year}_${seq}`;
}

export function merId(): string {
  return `mer_${String(Math.floor(Math.random() * 900000) + 100000)}`;
}

export function ordId(): string {
  return `ord_${String(Math.floor(Math.random() * 90000) + 10000)}`;
}

export function genericId(prefix: string): string {
  return `${prefix}_${randomToken(8)}`;
}

// Generate a PayNova-branded public/secret key pair. These are fake demo
// strings — deliberately NOT in any real provider's key format.
export function apiKeyPair(mode: 'live' | 'test'): {
  publicKey: string;
  secretKey: string;
} {
  const seed = randomToken(16);
  return {
    publicKey: `pnk_pub_${mode}_${seed.slice(0, 10)}`,
    secretKey: `pnk_sec_${mode}_${seed}`,
  };
}
