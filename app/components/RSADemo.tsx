'use client';

import React, { useState } from 'react';
import { generateKeyPair, sign, verify, encrypt, decrypt } from '../utils/rsa';

export default function RSADemo() {
  const [bobKeys, setBobKeys] = useState({ publicKey: '', privateKey: '' });
  const [allenKeys, setAllenKeys] = useState({ publicKey: '', privateKey: '' });
  const [message, setMessage] = useState('');
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [signature, setSignature] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [verificationResult, setVerificationResult] = useState<boolean | null>(null);

  const generateKeys = () => {
    setBobKeys(generateKeyPair());
    setAllenKeys(generateKeyPair());
  };

  const handleSendMessage = () => {
    const encrypted = encrypt(allenKeys.publicKey, message);
    setEncryptedMessage(encrypted);
    const sig = sign(bobKeys.privateKey, encrypted);
    setSignature(sig);
  };

  const handleReceiveMessage = () => {
    const isValid = verify(bobKeys.publicKey, encryptedMessage, signature);
    setVerificationResult(isValid);
    if (isValid) {
      const decrypted = decrypt(allenKeys.privateKey, encryptedMessage);
      setDecryptedMessage(decrypted);
    } else {
      setDecryptedMessage('签名验证失败，消息可能被篡改');
    }
  };

  return (
    <div className="space-y-4">
      <button onClick={generateKeys} className="bg-blue-500 text-white px-4 py-2 rounded">
        生成密钥对
      </button>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-bold">Bob的公钥：</h3>
          <textarea value={bobKeys.publicKey} readOnly className="w-full h-32 p-2 border rounded" />
          <h3 className="font-bold mt-2">Bob的私钥：</h3>
          <textarea value={bobKeys.privateKey} readOnly className="w-full h-32 p-2 border rounded" />
        </div>
        <div>
          <h3 className="font-bold">Allen的公钥：</h3>
          <textarea value={allenKeys.publicKey} readOnly className="w-full h-32 p-2 border rounded" />
          <h3 className="font-bold mt-2">Allen的私钥：</h3>
          <textarea value={allenKeys.privateKey} readOnly className="w-full h-32 p-2 border rounded" />
        </div>
      </div>

      <div className="space-y-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Bob要发送的消息"
          className="w-full p-2 border rounded"
        />
        <button onClick={handleSendMessage} className="bg-green-500 text-white px-4 py-2 rounded">
          Bob发送消息（加密并签名）
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="font-bold">加密后的消息：</h3>
        <textarea value={encryptedMessage} readOnly className="w-full h-16 p-2 border rounded" />
        <h3 className="font-bold">签名：</h3>
        <textarea value={signature} readOnly className="w-full h-16 p-2 border rounded" />
      </div>

      <button onClick={handleReceiveMessage} className="bg-yellow-500 text-white px-4 py-2 rounded">
        Allen接收消息（验证签名并解密）
      </button>

      <div className="space-y-2">
        <h3 className="font-bold">验证结果：</h3>
        <p>{verificationResult === null ? '未验证' : verificationResult ? '验证成功' : '验证失败'}</p>
        <h3 className="font-bold">解密后的消息：</h3>
        <textarea value={decryptedMessage} readOnly className="w-full h-16 p-2 border rounded" />
      </div>
    </div>
  );
}