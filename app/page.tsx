import RSADemo from './components/RSADemo';
import RSADiagram from './components/RSADiagram';
import RSAKeyGenDiagram from './components/RSAKeyGenDiagram';
import RSASecurityDiagram from './components/RSASecurityDiagram';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">RSA 加密系统全面解析</h1>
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
    </main>
  );
}