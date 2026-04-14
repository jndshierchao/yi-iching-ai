'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface Throw {
  yao: number;
  result: string;
  position: number;
}

interface Hexagram {
  id: number;
  name: string;
  guaCi: string;
  yao: string[];
  wuxing: string;
  description: string;
}

interface DivinationResult {
  question: string;
  throws: Throw[];
  hexagram: Hexagram;
  movingYaoIndex: number;
}

export default function Home() {
  const [question, setQuestion] = useState('');
  const [isDivining, setIsDivining] = useState(false);
  const [result, setResult] = useState<DivinationResult | null>(null);
  const [aiInterpretation, setAiInterpretation] = useState('');
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const handleDivine = async () => {
    if (!question.trim()) {
      alert('请先输入您的问题');
      return;
    }

    setIsDivining(true);
    setAiInterpretation('');

    try {
      const res = await fetch('/api/divination', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      setResult(data);
      
      setIsLoadingAI(true);
      const interpretation = generateAIInterpretation(data);
      setAiInterpretation(interpretation);
      setIsLoadingAI(false);
    } catch (error) {
      console.error('Divination failed:', error);
      alert('占卜失败，请重试');
    } finally {
      setIsDivining(false);
    }
  };

  const generateAIInterpretation = (data: DivinationResult): string => {
    const { hexagram, question, movingYaoIndex } = data;
    return `【${hexagram.name}】

卦辞：${hexagram.guaCi}

主卦解读：
${hexagram.description}。此卦与您所问"${question}"相关，暗示事情正处于关键转折点。

动爻分析：
${hexagram.yao[movingYaoIndex]}。这一爻的变化尤为重要，提示您需要特别关注此方面的动向。

建议：
1. ${getSuggestion(hexagram.id, movingYaoIndex)}
2. 保持内心平静，顺势而为
3. 把握时机，但不可过于急躁`;
  };

  const getSuggestion = (hexagramId: number, yaoIndex: number): string => {
    const suggestions = [
      '此时宜静不宜动，应耐心等待时机',
      '积极行动会遇到贵人相助',
      '需要谨慎行事，不可冒进',
      '坚守正道，光明磊落方能化险为夷',
      '把握当下机会，但要注意方式方法',
      '保持谦逊态度，虚心接受建议',
    ];
    return suggestions[(hexagramId + yaoIndex) % suggestions.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="py-6 px-4 border-b border-amber-200/50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white text-2xl">
              ☰
            </div>
            <div>
              <h1 className="text-2xl font-bold text-amber-900">易AI</h1>
              <p className="text-sm text-amber-700">智能易经占卜</p>
            </div>
          </div>
          <nav className="flex gap-4">
            <Link href="/knowledge" className="text-amber-800 hover:text-amber-600 transition-colors">
              易经知识
            </Link>
            <Link href="/history" className="text-amber-800 hover:text-amber-600 transition-colors">
              占卜记录
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            一卦知天下
          </h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            融合千年易经智慧与现代AI技术，为您解读命运的启示
          </p>
        </motion.div>

        {/* Divination Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-amber-200"
        >
          {/* Question Input */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-amber-900 mb-3">
              请输入您的问题
            </label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例如：我最近的事业发展如何？"
              className="w-full px-4 py-3 rounded-xl border border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all resize-none"
              rows={3}
            />
          </div>

          {/* Divination Button */}
          <div className="flex justify-center mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDivine}
              disabled={isDivining}
              className="relative px-12 py-4 rounded-full text-xl font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDivining ? (
                <span className="flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="inline-block"
                  >
                    ☰
                  </motion.span>
                  占卜中...
                </span>
              ) : (
                '开始占卜'
              )}
            </motion.button>
          </div>

          {/* Result Display */}
          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Coin Throws */}
                <div className="bg-amber-50 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-amber-900 mb-4">摇卦过程</h3>
                  <div className="flex justify-center gap-4">
                    {result.throws.map((t, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className="text-center"
                      >
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-2 ${t.yao === 1 ? 'bg-amber-400 text-white' : 'bg-gray-300 text-gray-700'}`}>
                          {t.yao === 1 ? '—' : ' - -'}
                        </div>
                        <span className="text-sm text-amber-800">
                          {i === 0 ? '初' : i === 5 ? '上' : ''}{i + 1}爻
                        </span>
                        <p className="text-xs text-amber-600">{t.result}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Hexagram */}
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 text-center">
                  <h3 className="text-3xl font-bold text-amber-900 mb-2">{result.hexagram.name}</h3>
                  <p className="text-lg text-amber-800 mb-2">五行：{result.hexagram.wuxing}</p>
                  <p className="text-xl text-amber-700 italic">"{result.hexagram.guaCi}"</p>
                </div>

                {/* AI Interpretation */}
                <div className="bg-white rounded-2xl p-6 border border-amber-200">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🤖</span>
                    <h3 className="text-lg font-bold text-amber-900">AI 解读</h3>
                  </div>
                  
                  {isLoadingAI ? (
                    <div className="flex items-center gap-2 text-amber-600">
                      <motion.span animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}>
                        正在生成解读...
                      </motion.span>
                    </div>
                  ) : (
                    <pre className="whitespace-pre-wrap text-amber-800 leading-relaxed font-sans">{aiInterpretation}</pre>
                  )}
                </div>

                {/* Restart Button */}
                <div className="flex justify-center">
                  <button
                    onClick={() => { setResult(null); setAiInterpretation(''); setQuestion(''); }}
                    className="px-6 py-2 rounded-full text-amber-700 border border-amber-300 hover:bg-amber-50 transition-colors"
                  >
                    重新占卜
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <FeatureCard icon="📖" title="六十四卦" description="完整收录易经六十四卦，卦辞爻辞详尽解读" />
          <FeatureCard icon="🤖" title="AI 智能" description="结合现代AI技术，深入浅出解读卦象含义" />
          <FeatureCard icon="🔮" title="六爻占卜" description="传统六爻起卦方式，体验古人智慧" />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-amber-700 border-t border-amber-200 mt-16">
        <p>© 2026 易AI - 让传统文化触手可及</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center border border-amber-200"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-amber-900 mb-2">{title}</h3>
      <p className="text-amber-700 text-sm">{description}</p>
    </motion.div>
  );
}
