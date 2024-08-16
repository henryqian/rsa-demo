import React from 'react';

const RSADiagram: React.FC = () => {
  return (
    <div className="relative w-full h-96 bg-gray-100 p-4">
      {/* Bob */}
      <div className="absolute left-4 top-12 w-36 h-36 bg-blue-200 rounded-full flex items-center justify-center">
        Bob
      </div>
      
      {/* Allen */}
      <div className="absolute right-4 top-12 w-36 h-36 bg-green-200 rounded-full flex items-center justify-center">
        Allen
      </div>
      
      {/* Bob's keys */}
      <div className="absolute left-4 bottom-4 w-40">
        <div className="bg-blue-300 p-2 mb-2 text-center">Bob 公钥（公开）</div>
        <div className="bg-blue-500 p-2 text-center text-white">Bob 私钥（保密）</div>
      </div>
      
      {/* Allen's keys */}
      <div className="absolute right-4 bottom-4 w-40">
        <div className="bg-green-300 p-2 mb-2 text-center">Allen 公钥（公开）</div>
        <div className="bg-green-500 p-2 text-center text-white">Allen 私钥（保密）</div>
      </div>
      
      {/* Encryption process */}
      <div className="absolute left-40 top-16 w-64 bg-yellow-100 p-2">
        1. Bob 用 Allen 的公钥加密消息
      </div>
      <div className="absolute left-40 top-32 w-64 bg-yellow-100 p-2">
        2. Bob 用自己的私钥签名加密后的消息
      </div>
      
      {/* Message transfer */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-red-100 rounded-full flex items-center justify-center text-center">
        加密的消息 + 签名
      </div>
      
      {/* Decryption process */}
      <div className="absolute right-40 top-16 w-64 bg-purple-100 p-2 text-right">
        3. Allen 用 Bob 的公钥验证签名
      </div>
      <div className="absolute right-40 top-32 w-64 bg-purple-100 p-2 text-right">
        4. Allen 用自己的私钥解密消息
      </div>
      
      {/* Arrows */}
      <svg className="absolute inset-0 w-full h-full" style={{pointerEvents: 'none'}}>
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#000" />
          </marker>
        </defs>
        <line x1="30%" y1="30%" x2="44%" y2="50%" stroke="#000" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <line x1="55%" y1="50%" x2="70%" y2="30%" stroke="#000" strokeWidth="2" markerEnd="url(#arrowhead)" />
      </svg>
    </div>
  );
};

export default RSADiagram;