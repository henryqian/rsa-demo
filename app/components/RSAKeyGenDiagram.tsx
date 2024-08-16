'use client';

import React, { useState } from 'react';

const RSAKeyGenDiagram: React.FC = () => {
  const [step, setStep] = useState(0);

  const steps = [
    "选择两个大素数 p 和 q",
    "计算 n = p * q",
    "计算欧拉函数 φ(n) = (p-1) * (q-1)",
    "选择公钥指数 e，满足 1 < e < φ(n) 且 e 与 φ(n) 互质",
    "计算私钥指数 d，满足 d * e ≡ 1 (mod φ(n))",
    "公钥为 (e, n)，私钥为 (d, n)"
  ];

  const nextStep = () => {
    setStep((prevStep) => (prevStep + 1) % steps.length);
  };

  return (
    <div className="relative w-full h-96 bg-gray-100 p-4 flex flex-col items-center justify-center">
      <div className="mb-4 text-xl font-bold">RSA 密钥生成过程</div>
      
      {/* Steps visualization */}
      <div className="flex justify-center items-center mb-4">
        {steps.map((_, index) => (
          <div
            key={index}
            className={`w-8 h-8 rounded-full mx-2 flex items-center justify-center
              ${index === step ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}
          >
            {index + 1}
          </div>
        ))}
      </div>

      {/* Current step description */}
      <div className="text-center mb-4 h-16">
        <p className="text-lg">{steps[step]}</p>
      </div>

      {/* Visual representation */}
      <div className="w-full max-w-md h-40 bg-white rounded-lg shadow-md p-4 mb-4">
        {step === 0 && (
          <div className="flex justify-around items-center h-full">
            <div className="text-4xl">p</div>
            <div className="text-4xl">q</div>
          </div>
        )}
        {step === 1 && (
          <div className="flex justify-center items-center h-full">
            <div className="text-4xl">n = p * q</div>
          </div>
        )}
        {step === 2 && (
          <div className="flex justify-center items-center h-full">
            <div className="text-4xl">φ(n) = (p-1) * (q-1)</div>
          </div>
        )}
        {step === 3 && (
          <div className="flex justify-center items-center h-full">
            <div className="text-4xl">e</div>
          </div>
        )}
        {step === 4 && (
          <div className="flex justify-center items-center h-full">
            <div className="text-4xl">d * e ≡ 1 (mod φ(n))</div>
          </div>
        )}
        {step === 5 && (
          <div className="flex justify-around items-center h-full">
            <div className="text-2xl">公钥 (e, n)</div>
            <div className="text-2xl">私钥 (d, n)</div>
          </div>
        )}
      </div>

      {/* Next step button */}
      <button
        onClick={nextStep}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        下一步
      </button>
    </div>
  );
};

export default RSAKeyGenDiagram;