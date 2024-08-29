'use client';

import React, { useState } from 'react';

interface ProtectionMethod {
  name: string;
  description: string;
  implementation: string[];
}

const RSASideChannelProtection: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<ProtectionMethod | null>(null);

  const protectionMethods: ProtectionMethod[] = [
    {
      name: "恒定时间实现",
      description: "确保加密操作的执行时间不依赖于密钥或明文，防止时间侧信道攻击。",
      implementation: [
        "使用恒定时间的模幂运算算法，如 Montgomery 算法",
        "避免使用依赖于数据的分支语句",
        "使用位掩码操作替代条件语句",
        "确保所有密钥相关的操作都具有相同的执行路径"
      ]
    },
    {
      name: "功耗均衡",
      description: "平衡加密操作的功耗消耗，防止功耗分析攻击。",
      implementation: [
        "实施双轨逻辑（Dual-rail logic）设计",
        "使用恒定功耗的硬件组件",
        "添加随机的虚假操作来掩盖实际的功耗模式",
        "使用功耗均衡的专用加密协处理器"
      ]
    },
    {
      name: "电磁辐射屏蔽",
      description: "减少设备的电磁辐射泄露，防止电磁分析攻击。",
      implementation: [
        "使用金属屏蔽层包裹关键硬件组件",
        "实施电磁干扰（EMI）滤波器",
        "优化电路布局以最小化电磁辐射",
        "在关键操作期间生成随机电磁噪声"
      ]
    },
    {
      name: "故障注入防护",
      description: "防止通过故障注入操纵加密过程，如电压毛刺或时钟故障。",
      implementation: [
        "实施冗余计算和结果验证",
        "使用错误检测和纠正码（ECC）",
        "监控环境参数（如电压、温度）并在异常时中止操作",
        "实施传感器来检测物理篡改尝试"
      ]
    },
    {
      name: "缓存攻击防护",
      description: "防止通过观察缓存行为推断密钥信息的攻击。",
      implementation: [
        "使用恒定时间、恒定缓存访问模式的算法实现",
        "预加载所有可能使用的查找表到缓存",
        "禁用或仔细管理共享缓存在加密操作中的使用",
        "实施缓存清除或刷新机制"
      ]
    }
  ];

  return (
    <div className="w-full bg-gray-100 p-4 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">RSA 侧信道攻击防护方法</h2>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-xl font-semibold mb-2">防护方法</h3>
          <ul className="space-y-2">
            {protectionMethods.map((method, index) => (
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
              <h5 className="font-medium mb-1">实施方法：</h5>
              <ul className="list-disc list-inside">
                {selectedMethod.implementation.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p>请从左侧选择一个防护方法查看详情</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RSASideChannelProtection;