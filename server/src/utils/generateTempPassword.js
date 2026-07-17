import crypto from 'crypto';

const PASSWORD_LENGTH = 8;

export const generateTempPassword = () => {
  const ALLOWED_CHARACTERS = process.env.ALLOWED_CHARACTERS;

  if (!ALLOWED_CHARACTERS) {
    throw new Error(
      'Server configuration error: ALLOWED_CHARACTERS environment variable is missing.',
    );
  }

  let password = '';

  for (let i = 0; i < PASSWORD_LENGTH; i++) {
    const index = crypto.randomInt(0, ALLOWED_CHARACTERS.length);
    password += ALLOWED_CHARACTERS[index];
  }

  return password;
};
