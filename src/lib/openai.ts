import OpenAI from 'openai';

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set');
    }
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
}

interface InterpretationParams {
  hexagramName: string;
  hexagramDesc: string;
  guaCi: string;
  yao: string[];
  movingYao: string;
  wuxing: string;
  question: string;
}

export async function generateAIInterpretation(params: InterpretationParams): Promise<string> {
  const { hexagramName, hexagramDesc, guaCi, yao, movingYao, wuxing, question } = params;

  const client = getOpenAIClient();

  const prompt = `你是一位精通易经的资深大师，请为求卦者解读以下卦象：

【卦象】${hexagramName}
【卦辞】${guaCi}
【五行】${wuxing}
【卦义】${hexagramDesc}

【动爻】${movingYao}

【求卦者问题】${question}

请从以下几个方面进行解读：
1. 整体运势分析
2. 动爻含义及其对当前问题的影响
3. 针对此问题的具体建议
4. 注意事项

请用古典雅致的文风，500字左右，要既专业又有温度。`;

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '你是一位精通易经的资深大师，说话文雅有内涵，擅长用古典智慧解答现代人的困惑。',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 1000,
      temperature: 0.8,
    });

    return completion.choices[0]?.message?.content || '解读生成中，请稍后再试。';
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('AI 解读服务暂时不可用');
  }
}
