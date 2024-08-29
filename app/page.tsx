import RSADemo from './components/RSADemo';
import RSADiagram from './components/RSADiagram';
import RSAKeyGenDiagram from './components/RSAKeyGenDiagram';
import RSASecurityDiagram from './components/RSASecurityDiagram';
import RSAEnhancedSecurity from './components/RSAEnhancedSecurity';
import RSASideChannelProtection from './components/RSASideChannelProtection';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">RSA 加密系统全面解析</h1>
      <text className='text-xl mb-4'>RSA算法是一种非对称加密算法，由Ron Rivest、Adi Shamir和Leonard Adleman三位密码学家于1977年共同提出。</text><br></br>
      <text className='text-xl mb-4'>RSA算法的核心思想基于大整数的质因数分解难题，即将一个大整数分解成两个较小的质数相乘非常困难，而利用这个特点可以有效地进行加密和解密操作。</text>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">RSA 密钥生成过程</h2>
        <RSAKeyGenDiagram />
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">RSA 安全性原理</h2>
        <RSASecurityDiagram />
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">RSA 加密通信过程</h2>
        <RSADiagram />
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">RSA 加密通信演示</h2>
        <RSADemo />
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">增强 RSA 安全性</h2>
        <RSAEnhancedSecurity />
      </div>      
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">RSA 侧信道攻击防护</h2>
        <RSASideChannelProtection />
      </div>
    </main>
  );
}