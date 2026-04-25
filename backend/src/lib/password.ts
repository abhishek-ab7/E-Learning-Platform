import bcrypt from 'bcryptjs';

function getSaltRounds(): number {
  const rounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '12', 10);
  if (isNaN(rounds) || rounds < 10) {
    throw new Error('BCRYPT_SALT_ROUNDS must be a number >= 10');
  }
  return rounds;
}

export async function hashPassword(plaintext: string): Promise<string> {
  return bcrypt.hash(plaintext, getSaltRounds());
}

export async function comparePassword(plaintext: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plaintext, hash);
}
