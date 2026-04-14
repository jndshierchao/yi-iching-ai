import { NextRequest, NextResponse } from 'next/server';
import { getHexagramByPattern, tossCoins } from '@/lib/iching';
import { generateAIInterpretation } from '@/lib/openai';
import { saveDivination } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const { question, userId = 'anonymous' } = await request.json();
    
    if (!question || question.trim().length === 0) {
      return NextResponse.json({ error: '请输入您的问题' }, { status: 400 });
    }

    // 模拟摇铜钱
    const throws = tossCoins();
    const yaoPattern = throws.map(t => t.yao);
    
    // 获取卦象
    const hexagram = getHexagramByPattern(yaoPattern);
    
    if (!hexagram) {
      return NextResponse.json({ error: '未能获取卦象' }, { status: 500 });
    }

    // 选择动爻
    const movingYaoIndex = Math.floor(Math.random() * 6);
    const movingYao = hexagram.yao[movingYaoIndex];

    // AI 解读
    let aiInterpretation = '';
    if (process.env.OPENAI_API_KEY) {
      try {
        aiInterpretation = await generateAIInterpretation({
          hexagramName: hexagram.name,
          hexagramDesc: hexagram.description,
          guaCi: hexagram.guaCi,
          yao: hexagram.yao,
          movingYao: `${hexagram.yao[movingYaoIndex]}（第${movingYaoIndex + 1}爻）`,
          wuxing: hexagram.wuxing,
          question,
        });
      } catch {
        aiInterpretation = generateFallbackInterpretation(hexagram, movingYaoIndex, question);
      }
    } else {
      aiInterpretation = generateFallbackInterpretation(hexagram, movingYaoIndex, question);
    }

    // 保存到数据库
    if (userId && userId !== 'anonymous') {
      try {
        await saveDivination({
          user_id: userId,
          question,
          hexagram_name: hexagram.name,
          hexagram_id: hexagram.id,
          gua_ci: hexagram.guaCi,
          wuxing: hexagram.wuxing,
          yao_pattern: yaoPattern.join(''),
          moving_yao: `${movingYaoIndex}:${movingYao}`,
          ai_interpretation: aiInterpretation,
        });
      } catch {
        // 数据库保存失败不影响主流程
      }
    }

    return NextResponse.json({
      success: true,
      question,
      throws: throws.map((t, i) => ({ ...t, position: i + 1 })),
      hexagram,
      movingYaoIndex,
      aiInterpretation,
    });
  } catch (error) {
    console.error('Divination error:', error);
    return NextResponse.json({ error: '占卜过程中出现错误' }, { status: 500 });
  }
}

// 备用解读（当 OpenAI 不可用时）
function generateFallbackInterpretation(
  hexagram: { id: number; name: string; guaCi: string; description: string; yao: string[]; wuxing: string },
  movingYaoIndex: number,
  question: string
): string {
  return `【${hexagram.name}】

卦辞：${hexagram.guaCi}

◆ 整体分析
此卦为${hexagram.name}，五行属${hexagram.wuxing}。${hexagram.description}，与您所问"${question}"密切相关。

◆ 动爻解读
第${movingYaoIndex + 1}爻变化：${hexagram.yao[movingYaoIndex]}。此爻为卦中关键，暗示着事态发展的重要转折点。

◆ 具体建议
${getSuggestion(hexagram.id, movingYaoIndex)}

◆ 温馨提示
《易经》智慧在于"变易"与"不易"，卦象所示仅为参考，真正的命运掌握在您自己手中。`;
}

function getSuggestion(hexagramId: number, yaoIndex: number): string {
  const suggestions = [
    '此时宜静不宜动，耐心等待时机成熟。',
    '积极行动会遇到贵人相助，可把握机遇。',
    '需谨慎行事，不可冒进，三思而后行。',
    '坚守正道，光明磊落，自能逢凶化吉。',
    '把握当下，但要注意方式方法，灵活应对。',
    '保持谦逊，虚心接受他人建议，积蓄力量。',
  ];
  return suggestions[(hexagramId + yaoIndex) % suggestions.length];
}
