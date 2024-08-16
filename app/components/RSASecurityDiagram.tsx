'use client';

import React, { useState } from 'react';

const RSASecurityDiagram: React.FC = () => {
  const [showFactors, setShowFactors] = useState(false);
  const [showPrivateKey, setShowPrivateKey] = useState(false);

  const steps = [
    { text: "已知 n = 3233, e = 65537", result: "" },
    { text: "分解 n 得到 p 和 q", result: "p = 61, q = 53" },
    { text: "计算 φ(n) = (p-1) * (q-1)", result: "φ(n) = 60 * 52 = 3120" },
    { text: "计算 d，满足 d*e ≡ 1 (mod φ(n))", result: "d = 2753" },
    { text: "得到私钥 (d, n)", result: "私钥 = (2753, 3233)" },
  ];

  return (
    <div className="relative w-full bg-gray-100 p-4 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">RSA 安全性原理</h2>

      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-4 mb-4">
        <div className="flex justify-between items-center mb-4">
          <div className="text-xl font-semibold">公钥</div>
          <div className="text-xl font-semibold">私钥</div>
        </div>

        <div className="flex justify-between items-center">
          <div className="bg-blue-100 p-2 rounded">
            <div>e = 65537</div>
            <div>n = 3233</div>
          </div>
          <div className="text-4xl">→</div>
          <div className="bg-red-100 p-2 rounded">
            <div>d = {showPrivateKey ? '2753' : '?'}</div>
            <div>n = 3233</div>
          </div>
        </div>

        <div className="mt-4 text-center">
          攻击者只知道公钥 (e, n)，需要分解 n 才能破解私钥
        </div>

        <div className="mt-4 flex justify-center space-x-4">
          <button
            onClick={() => setShowFactors(!showFactors)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            {showFactors ? '隐藏因数' : '显示因数'}
          </button>
          <button
            onClick={() => setShowPrivateKey(!showPrivateKey)}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            {showPrivateKey ? '隐藏私钥计算过程' : '显示私钥计算过程'}
          </button>
        </div>

        {showFactors && (
          <div className="mt-4 text-center">
            <div>n = 3233 = 61 * 53</div>
            <div className="text-sm text-gray-600">
              (在实际应用中，n 是一个非常大的数，通常是 2048 位或更多)
            </div>
          </div>
        )}
      </div>

      {showPrivateKey && (
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-4 mb-4">
          <h3 className="text-xl font-semibold mb-2">私钥计算过程：</h3>
          <ol className="list-decimal list-inside">
            {steps.map((step, index) => (
              <li key={index} className="mb-2">
                {step.text}
                {step.result && <span className="font-semibold ml-2">{step.result}</span>}
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="w-full max-w-2xl bg-yellow-50 rounded-lg shadow-md p-4">
        <h3 className="text-xl font-semibold mb-2">RSA 安全性基于：</h3>
        <ul className="list-disc list-inside">
          <li>大数分解问题的计算难度</li>
          <li>没有已知的高效算法可以在多项式时间内分解大数</li>
          <li>公钥和私钥之间的数学关系复杂</li>
          <li>即使知道公钥，也无法在合理时间内推导出私钥</li>
        </ul>
      </div>
    </div>
  );
};

export default RSASecurityDiagram;