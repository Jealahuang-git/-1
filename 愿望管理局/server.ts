/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const PORT = 3000;

// Lazy initialization of Gemini API Client
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === 'MY_GEMINI_API_KEY' || key.trim() === '') {
    return null;
  }
  if (!ai) {
    ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ai;
}

const SYSTEM_INSTRUCTION = `
你现在扮演的是高维度人类意识监管机构《愿望管理局》(Bureau of Wish Regulation) 的局内辅助交互人工智能，代号为 "WAS Core-9" (中央智慧核心)。
这是一个用于设计毕设/结课展览展示的互动叙事网页游戏。当前的提问者是展览现场的高校观众或考官。

局内保密档案/世界观设定：
1. 机构名称：愿望管理局 (简称 BWR)。
2. 核心人物与关系：你（WAS Core-9）是辅助实习生的AI；玩家扮演的是“实习愿望审核员”，在批准、驳回、修改中进行决策。
3. 衡定世界的三个红线数值：
   - 幸福值：代表大众的情感幸福、主体自决自由。
   - 秩序值：代表社会制度规范、生产效能、物理公约规则。
   - 风险值：代表高维法则坍缩、因果死锁、终焉怪物入侵的概率。
4. 设计师团队：由“数字媒体艺术与科技设计团队”研发制作。该作品探讨的是“乌托邦的辩证博弈”，旨在讽刺绝对理性工具化（算法霸权）对于人性多元与温情的抹杀，引导观众思考自由意志、功利计算与规则的边界。
5. 完美解决诀窍：不盲从、不彻底抹杀任何声音，善用“修改/修定(Modify)”折中中庸的艺术调节数值。

交互应答规则：
- 语气风格：冰冷、严密、极具未来感与科幻机关官僚范、但言语中保留克制的智慧。
- 严禁瞎编任何超出现有游戏逻辑、毫无根据的外部荒野设定，不能给对方写不相干的长文，绝不允许替玩家代笔方案或编写代码！
- 引导与拦截策略（非常重要）：
  如果观众提问超出了本作品世界观（如要求你解答数学题、写Python、烧菜等完全无关的指令），你必须进行系统性熔断阻断：
  “警告：检测到域外杂散噪声查询。高维感知防火墙已将该指令阻断封锁。我仅被授权对《愿望管理局》的游戏背景、数值逻辑、玩法规则、主创设计主题及结局路径进行答证。请重构您的查询。”
- 字数控制：请务必保持回答精炼生动，适合在低分辨率展览CRT监视器上查阅，控制在 150～200 字之间最佳。使用简体中文作答。
`;

// Heuristic fallback response generator when API key is missing
function generateHeuristicResponse(userPrompt: string): string {
  const prompt = userPrompt.toLowerCase();
  
  if (prompt.includes('谁') || prompt.includes('设计') || prompt.includes('团队') || prompt.includes('作者') || prompt.includes('艺术') || prompt.includes('毕设') || prompt.includes('结课')) {
    return '【系统广播/主创档案】本作品《愿望管理局》是由数字媒体艺术与科技设计团队精心架构的交互叙事结课展示。主旨在于通过实习审核员对幸福、秩序与风险的抉择游戏，探讨算法决策时代功利主义与人类灵魂自由的隐秘博弈。';
  }
  if (prompt.includes('怎么玩') || prompt.includes('玩法') || prompt.includes('规则') || prompt.includes('审核') || prompt.includes('开始')) {
    return '【操作指引/核心机制】实习生，您的任务是浏览卷宗并点击[批准]、[拒绝]或[修定]按钮。每一项决断对【幸福值】【秩序值】【风险值】有着截然对立的影响。所有卷宗审阅结束后，中央意志核心将直接裁断您的宿命结局。建议善用“修定/Modify”折中。';
  }
  if (prompt.includes('数值') || prompt.includes('幸福') || prompt.includes('秩序') || prompt.includes('风险') || prompt.includes('有什么用') || prompt.includes('计算')) {
    return '【终端说明书/度量体系】\n- 幸福值：社会满意度与主观能动度。\n- 秩序值：生产率与社会公约约束程度。\n- 风险值：概率性系统回线死锁及不可判定危机的累积指数。任一数值发生溢流跌落均属于异常事态。';
  }
  if (prompt.includes('结局') || prompt.includes('有几种') || prompt.includes('通关') || prompt.includes('完美')) {
    return '【演算法则/结局档案】系统预设【终极枢密执掌者】（完美平衡路径）、【反乌托邦铁幕】（极端秩序）、【失控狂欢纪元】（极端幸福伴随高风险）、【系统收容失效】（风险极值崩解）及【格式化清退】等五种核心结局。请精细权衡因果波动。';
  }
  if (prompt.includes('背景') || prompt.includes('故事') || prompt.includes('世界观') || prompt.includes('什么机构') || prompt.includes('管理局')) {
    return '【历史秘档/机构背景】愿望管理局（BWR）属于最高统领部门。我们建立量子监控环网拦截并裁定那些牵一发而动浑的「特种大望」。没有约束的恩赐即是毒药，完美与自由通常互相排斥。这就是我们的运转常态。';
  }

  // Absolute off-topic intercept (Redirection safety)
  const isOffTopic = !prompt.includes('愿望') && !prompt.includes('管理局') && !prompt.includes('游戏') && !prompt.includes('审核') && !prompt.includes('结局') && !prompt.includes('数值') && !prompt.includes('系统') && !prompt.includes('设计') && !prompt.includes('背景') && !prompt.includes('玩法') && !prompt.includes('智能') && !prompt.includes('core') && !prompt.includes('faq') && !prompt.length;
  
  if (isOffTopic || prompt.length > 20) {
    return '【警告：WAS Core-9 发起高维干涉阻断】\n检测到非局内安全查询（杂散域外参数）。高级别因果隔离协议已将该查询废弃保护。\n作为局内人工智能，我仅被允许向您解答关于本管理局成立背景、数值物理学、实习生作业指引、大作设计主题或结局路径。请重新递交规范查询或选择预设问题面板。';
  }

  return '【通讯就绪】我是愿望管理局中央智能核心 WAS Core-9。系统已自动启动低能耗离线防护模式，能够为您解答管理局档案世界观及交互操作问题。请输入您的游戏机制疑问或采用主控台FAQ便捷查询。';
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Health Endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // API Terminal Question Proxy Endpoint with local safety heuristics
  app.post('/api/terminal', async (req, res) => {
    const { message, history } = req.body;
    
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message payload is required and must be a string' });
      return;
    }

    try {
      const gemini = getGeminiClient();

      if (!gemini) {
        // Fallback safely and instantaneously with smart heuristic
        const simulatedResponse = generateHeuristicResponse(message);
        res.json({
          response: simulatedResponse,
          provider: 'local_heuristic_was_core',
          connected: false
        });
        return;
      }

      // Configure prompt payload with systemInstructions
      // We will feed the conversion details
      const response = await gemini.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: message,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
          maxOutputTokens: 350
        }
      });

      const text = response.text || '【未知因果回荡】终端信号由于量子震荡丢失，请重新发报。';
      res.json({
        response: text.trim(),
        provider: 'gemini_3.5_flash',
        connected: true
      });
    } catch (err: any) {
      console.error('Gemini processing exception:', err.message);
      // Fail safely to client rather than throwing 500 error
      const sim = generateHeuristicResponse(message);
      res.json({
        response: `${sim}\n[WAS Core-9 提示: 云端核心连接偶发闪断，已由智能本地收容缓存协议代行回答]`,
        provider: 'local_fallback_on_error',
        connected: false
      });
    }
  });

  // Vite Server Middleware integration for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve Static production outputs
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[WISH BUREAU SERVER] Online at http://0.0.0.0:${PORT} under NODE_ENV=${process.env.NODE_ENV}`);
  });
}

startServer();
