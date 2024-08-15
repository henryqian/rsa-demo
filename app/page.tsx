import RSADemo from './components/RSADemo';
import RSADiagram from './components/RSADiagram';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">RSA 加密通信演示</h1>
      <RSADiagram />
      <div className="mt-8">
        <RSADemo />
      </div>
    </main>
  );
}