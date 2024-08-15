import NodeRSA from 'node-rsa';

export function generateKeyPair(): { publicKey: string; privateKey: string } {
  const key = new NodeRSA({ b: 2048 });
  return {
    publicKey: key.exportKey('public'),
    privateKey: key.exportKey('private')
  };
}

export function sign(privateKey: string, data: string): string {
  const key = new NodeRSA(privateKey);
  return key.sign(Buffer.from(data), 'base64', 'utf8');
}

export function verify(publicKey: string, data: string, signature: string): boolean {
  const key = new NodeRSA(publicKey);
  return key.verify(Buffer.from(data), signature, 'utf8', 'base64');
}

export function encrypt(publicKey: string, data: string): string {
  const key = new NodeRSA(publicKey);
  return key.encrypt(data, 'base64');
}

export function decrypt(privateKey: string, encryptedData: string): string {
  const key = new NodeRSA(privateKey);
  return key.decrypt(encryptedData, 'utf8');
}