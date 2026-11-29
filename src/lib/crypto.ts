const ITERATIONS = 310000;
const HASH_ALGORITHM = "SHA-256";

function toBase64(bytes: Uint8Array<ArrayBufferLike>): string {
  let binary = "";

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary);
}

function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  const binary = atob(value);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);

  for (let index = 0; index < binary.length; index++) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

export function generateSalt(): string {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return toBase64(salt);
}

export async function hashPassword(
  password: string,
  salt: string,
): Promise<string> {
  if (!crypto.subtle) {
    throw new Error("Web Crypto API is unavailable in this browser.");
  }

  const encoder = new TextEncoder();

  const passwordBytes = encoder.encode(password);
  const saltBytes = fromBase64(salt);

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    passwordBytes,
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations: ITERATIONS,
      hash: HASH_ALGORITHM,
    },
    keyMaterial,
    256,
  );

  return toBase64(new Uint8Array(hash));
}

export async function verifyPassword(
  password: string,
  salt: string,
  storedHash: string,
): Promise<boolean> {
  try {
    const candidateHash = await hashPassword(password, salt);

    const candidate = fromBase64(candidateHash);
    const stored = fromBase64(storedHash);

    if (candidate.length !== stored.length) {
      return false;
    }

    let difference = 0;

    for (let index = 0; index < candidate.length; index++) {
      difference |= candidate[index] ^ stored[index];
    }

    return difference === 0;
  } catch {
    return false;
  }
}
