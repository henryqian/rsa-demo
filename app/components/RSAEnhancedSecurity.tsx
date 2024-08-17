'use client';

import React, { useState } from 'react';

interface SecurityMethod {
  name: string;
  description: string;
  details: string[];
}

const RSAEnhancedSecurity: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<SecurityMethod | null>(null);

  const securityMethods: SecurityMethod[] = [
    {
      name: "增加密钥长度",
      description: "使用更长的密钥来增加分解难度",
      details: [
        "目前推荐使用至少 2048 位的密钥",
        "考虑使用 3072 位或 4096 位密钥以应对未来的计算能力提升",
        "密钥长度增加会略微降低性能，但大幅提高安全性"
      ]
    },
    {
      name: "使用强随机数生成器",
      description: "确保 p 和 q 的选择具有足够的随机性",
      details: [
        "使用密码学安全的随机数生成器（CSPRNG）",
        "避免使用可预测的种子或弱随机源",
        "定期更新随机数生成器的熵源"
      ]
    },
    {
      name: "实施填充方案",
      description: "使用现代填充方案来防止各种攻击",
      details: [
        "使用 OAEP（最优非对称加密填充）进行加密",
        "使用 PSS（概率签名方案）进行签名",
        "避免使用过时的 PKCS#1 v1.5 填充"
      ]
    },
    {
      name: "定期更新密钥",
      description: "定期生成新的密钥对以限制潜在的损害",
      details: [
        "根据密钥长度和使用情况制定密钥轮换策略",
        "在更新密钥时确保安全地销毁旧密钥",
        "使用密钥管理系统来自动化密钥轮换过程"
      ]
    },
    {
      name: "实施侧信道攻击防护",
      description: "防止通过时间、功耗等侧信道泄露信息",
      details: [
        "使用恒定时间算法实现来防止时间侧信道攻击",
        "实施功耗均衡技术来防止功耗分析攻击",
        "考虑使用专门的硬件安全模块（HSM）来存储和使用密钥"
      ]
    }
  ];

  return (
    <div className="w-full bg-gray-100 p-4 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">增强 RSA 算法安全性的方法</h2>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-xl font-semibold mb-2">安全增强方法</h3>
          <ul className="space-y-2">
            {securityMethods.map((method, index) => (
              <li 
                key={index}
                className="cursor-pointer hover:bg-blue-100 p-2 rounded"
                onClick={() => setSelectedMethod(method)}
              >
                {method.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-xl font-semibold mb-2">方法详情</h3>
          {selectedMethod ? (
            <div>
              <h4 className="text-lg font-medium mb-2">{selectedMethod.name}</h4>
              <p className="mb-2">{selectedMethod.description}</p>
              <ul className="list-disc list-inside">
                {selectedMethod.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p>请从左侧选择一个方法查看详情</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RSAEnhancedSecurity;