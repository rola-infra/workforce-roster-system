import crypto from 'crypto';
import EmailVerificationToken from '../models/EmailVerificationToken.js';

export const generateVerificationToken = async (employeeId) => {
  const rawToken = crypto.randomBytes(32).toString('hex');

  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await EmailVerificationToken.create({
    employeeId,
    tokenHash,
    expiresAt,
    usedAt: null,
  });

  return rawToken;
};
