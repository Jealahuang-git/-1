/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Send, HelpCircle, RefreshCw, Layers } from 'lucide-react';
import { TerminalMessage, FAQItem } from '../types';
import { GENERAL_FAQ, EXHIBITION_MODE } from '../data';
import { playKeySound } from '../utils/audio';

// Interactive Typewriter sub-component for FAQ console with proper i18n tooltips
function TypewriterMessage({ text, currentLang = 'zh' }: { text: string; currentLang?: 'zh' | 'en' | 'ko' }) {
  const [phase, setPhase] = useState<'accessing' | 'decrypting' | 'ready' | 'typing'>('accessing');
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const i18nType = {
    zh: {
      skipTitle: "点击跳过加载动画 / CLICK_TO_SKIP",
      directTitle: "点击直接输出 / DIRECT_OUTPUT",
      clickSkip: "点击直接显示完整答复 / CLICK TO SKIP ANIMATION",
      clickSkipText: "[单击此区域直接显示完整答复 / Click to skip]"
    },
    en: {
      skipTitle: "Click to skip connection animation",
      directTitle: "Click for instant decryption output",
      clickSkip: "Click to display fully decrypted record immediately",
      clickSkipText: "[Click area to skip typing animation]"
    },
    ko: {
      skipTitle: "클릭하여 애니메이션 건너뛰기",
      directTitle: "클릭 즉시 출력",
      clickSkip: "클릭하여 답변을 즉시 정밀 복원하기",
      clickSkipText: "[이 영역을 클릭하면 답변이 즉시 출력됩니다]"
    }
  }[currentLang];

  // Phases of terminal decryption loading – fast and snappy loading
  useEffect(() => {
    const t1 = setTimeout(() => {
      setPhase('decrypting');
      playKeySound('type');
    }, 280);

    const t2 = setTimeout(() => {
      setPhase('ready');
      playKeySound('type');
    }, 560);

    const t3 = setTimeout(() => {
      setPhase('typing');
      playKeySound('accept');
    }, 840);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  // Text typing sequencing
  useEffect(() => {
    if (phase !== 'typing') return;

    if (currentIndex < text.length) {
      timerRef.current = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
        if (currentIndex % 3 === 0) {
          playKeySound('type');
        }
      }, 12);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      }
    }
  }, [phase, currentIndex, text]);

  // Handle immediate keyboard skip actions
  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase('typing');
    setDisplayedText(text);
    setCurrentIndex(text.length);
    playKeySound('accept');
  };

  if (phase === 'accessing') {
    return (
      <div 
        onClick={handleSkip}
        className="font-mono text-[16px] text-[#ff4b4b] animate-pulse py-1 select-none cursor-pointer hover:brightness-125 space-y-1.5"
        title={i18nType.skipTitle}
      >
        <div>&gt;&gt; ACCESSING ARCHIVE...</div>
        <div className="text-xs text-[#ff4b4b]/80 font-mono tracking-widest">[██████░░░░░░░░░░] 37% AUTHENTICATING_CERTIFICATE_KEY</div>
      </div>
    );
  }
  if (phase === 'decrypting') {
    return (
      <div 
        onClick={handleSkip}
        className="font-mono text-[16px] text-brand-purple animate-pulse py-1 select-none cursor-pointer hover:brightness-125 space-y-1.5"
        title={i18nType.skipTitle}
      >
        <div>&gt;&gt; DECRYPTING RECORD...</div>
        <div className="text-xs text-brand-purple/80 font-mono tracking-widest">[████████████░░░░] 75% ALIGNED_QUANTUM_ENTROPY_MUTATOR</div>
      </div>
    );
  }
  if (phase === 'ready') {
    return (
      <div 
        onClick={handleSkip}
        className="font-mono text-[16px] text-brand-mint font-bold py-1 select-none cursor-pointer hover:brightness-125 animate-pulse space-y-1.5"
        title={i18nType.directTitle}
      >
        <div>&gt;&gt; OUTPUT READY</div>
        <div className="text-xs text-brand-mint/85 font-mono tracking-widest">[████████████████] 100% DECRYPTION_SUCCESS_SECURE</div>
      </div>
    );
  }

  const isComplete = currentIndex >= text.length;

  return (
    <div 
      onClick={handleSkip}
      className="cursor-pointer relative group leading-relaxed active:opacity-90 transition-opacity"
      title={isComplete ? undefined : i18nType.clickSkip}
    >
      <span>{displayedText}</span>
      {!isComplete && (
        <span className="inline-block w-2.5 h-4 ml-0.5 bg-brand-mint animate-pulse align-middle" />
      )}
      {!isComplete && (
        <span className="absolute bottom-1 right-2 text-[11px] font-mono select-none opacity-0 group-hover:opacity-100 text-[#555] transition-opacity uppercase font-bold">
          {i18nType.clickSkipText}
        </span>
      )}
    </div>
  );
}

interface FaqConsoleProps {
  internName: string;
  currentLang?: 'zh' | 'en' | 'ko';
}

export default function FaqConsole({ internName, currentLang }: FaqConsoleProps) {
  const lang: 'zh' | 'en' | 'ko' = (currentLang as any) || 'zh';
  const [messages, setMessages] = useState<TerminalMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeFaqCategory, setActiveFaqCategory] = useState<'immersive' | 'academic'>('immersive');
  const scrollRef = useRef<HTMLDivElement>(null);

  const faqI18n = {
    zh: {
      title: "BWR_CENTRAL_CONSOLE // 《愿望管理局》中央问答档案库",
      exhibitMode: "展览专用脱机模式",
      clrTooltip: "重起终端并销毁记录",
      classifiedFaq: "[ 局内常设档案库 / CLASSIFIED_FAQ ]",
      immersiveBtn: "游戏沉浸问答",
      academicBtn: "展览答辩问答",
      footerWarn: "* 智能系统受安全协议约束，支持实时纠缠，考官提问和局内设定一网打尽。",
      operatorHeader: " [实习生提问 // OPERATOR]",
      aiHeader: "[WAS CORE-9 AI] ",
      sysHeader: "[SYS_ALERT_DUMP] ",
      typingMsg: "CS-Core-9 正在纠缠概率流提取回答...",
      inputPlaceholder: "向中央意志核心发出任何提问（支持：谁/玩法/规则/数值/结局等）...",
      submitTooltip: "提交查询命令",
      clearText: "【控制台重启动完毕】所有旧有通讯明文已粉碎销毁。控制网正常运行中。请输入指令或点击疑问查询。",
      initMsg: (name: string, mode: string) => `【核心通证校验通过】
系统名称: 愿望管理局中央意志辅助终端 v1.9-Core
校验操作员: ${name}
运行模式: ${mode}

“实习生，欢迎接入 WAS Core-9 询问核心。本控制台随时准备解决您或阅卷考官所有的困惑及世界线因果质疑。请直接在左侧点击不同分类的基础条目进行查询，亦可在底部提示行输入您的自定义哲学质询。”`,
      modeEx: "展览级冷起不妥协防护模式 [LOCAL_GUARDIAN_ON]",
      modeOn: "联机概率因果状态 [ONLINE]",
      errLabel: "【高危险警示】云端因果发生微波振荡闪断。\n已强制启动备用防线。\n\n",
      offPrefix: "【本地智防保障机制已启动，答复毫秒级脱机响应】",
      secLevel: "SEC_LEVEL_A",
      clrBtn: "CLR"
    },
    en: {
      title: "BWR_CENTRAL_CONSOLE // WISHDOM ARCHIVAL INQUIRY SYSTEM",
      exhibitMode: "EXHIBIT OFFLINE MODE",
      clrTooltip: "Restart console and purge diagnostic traces",
      classifiedFaq: "[ REGULATORY CLASSIFIED DIRECTORY // CLASSIFIED_FAQ ]",
      immersiveBtn: "Lore & Immersion FAQ",
      academicBtn: "Defense & Academic FAQ",
      footerWarn: "* Neural system encrypted. Custom operators and grading panels may ask questions.",
      operatorHeader: " [OPERATOR PHILOSOPHICAL INQUIRY]",
      aiHeader: "[WAS CORE-9 AI ARCHIVE] ",
      sysHeader: "[SYS_CRITICAL_ALERT] ",
      typingMsg: "CS-Core-9 parsing probability manifolds for optimal decryption...",
      inputPlaceholder: "Send custom inquiries to WAS Central Intelligence (e.g. Creator, Guide, Ends)...",
      submitTooltip: "Submit BWR Command Request",
      clearText: "[CONSOLE FLUSH COMPLETED] All previous communication logs have been safely overwritten. Net integrity 100%. Operational status green.",
      initMsg: (name: string, mode: string) => `[SECURE HANDSHAKE VERIFIED]
SYSTEM NAME: BWR CENTRAL COGNITIVE SUPPORT TERMINAL v1.9-Core
ACTIVE AUDITOR: ${name}
SECURITY BOUNDATION: ${mode}

"Auditor, welcome to the WAS Core-9 knowledge matrix. This channel handles live world-state lore, mechanics clarification, and grading panels' ontological inquiries. Click on preset tabs on the left, or input your customized instructions at the prompt below."`,
      modeEx: "EXHIBIT-STANDALONE LOCAL IMMUTABILITY MATRIX [LOCAL_GUARDIAN_ON]",
      modeOn: "CAUSAL QUANTUM ENTANGLEMENT MODE [ONLINE]",
      errLabel: "[SYS_WARN] Cloud cognitive buffer exception detected.\nExecuting offline contingency protocols...\n\n",
      offPrefix: "[Local protective backup system operational - millisecond offline speed]",
      secLevel: "SEC_LEVEL_A",
      clrBtn: "CLR"
    },
    ko: {
      title: "BWR_CENTRAL_CONSOLE // 소원관리국 중앙 데이터 복원 콘솔",
      exhibitMode: "전시 전용 로컬 오프라인 모드",
      clrTooltip: "터미널 세션 강제 재부팅 및 기록 삭제",
      classifiedFaq: "[ 기관 내부 대외비 아카이브 // CLASSIFIED_FAQ ]",
      immersiveBtn: "소원조율 스토리 FAQ",
      academicBtn: "학술 및 졸업 심사 FAQ",
      footerWarn: "* 본 인공지능 보조장치는 안전 협약에 따라 수능 및 면접관용 즉각 응답에 최적화되었습니다.",
      operatorHeader: " [인과 조율사 질문 // OPERATOR]",
      aiHeader: "[WAS CORE-9 중앙 AI 지향] ",
      sysHeader: "[시스템 특이점 리포트] ",
      typingMsg: "CS-Core-9 확률 궤도를 정밀 해석하여 복원 기장을 생성하는 중...",
      inputPlaceholder: "중앙 의사결정 코어에 심도 질문 전송 (예: 작가/규칙/엔딩/수치 입력 가능)...",
      submitTooltip: "양자 명령 입력",
      clearText: "【콘솔 디버깅 강제 세척 완료】모든 통신 내역은 복구 불능 상태로 소거 처리되었습니다. 명령을 재입력하십시오.",
      initMsg: (name: string, mode: string) => `【중앙 암호화 보안 통증 검증 완료】
터미널 명칭: 소원관리국 통치 중성 조핵 제어판 v1.9-Core
임장 조율사: ${name}
인과 연동 규격: ${mode}

"조율사여, WAS Core-9 사고 회로 수렴망 접속을 인정합니다. 이 지원 패널은 졸업 심사 심사원단이 제기할 수 있는 심도 있는 인과 관계 파열을 감쇄하고자 제작되었습니다. 카탈로그의 질문을 이용하거나 명령 프롬프트를 전송하십시오."`,
      modeEx: "전시 전용 로컬 상태 보호 프로토콜 [LOCAL_GUARDIAN_ON]",
      modeOn: "확률적 실시간 통신 상태 [ONLINE]",
      errLabel: "【위험 경고】클라우드 연산 회로 순간 단선 오류 검측.\n사전 백업망에 따라 오프라인 코어로 연결합니다.\n\n",
      offPrefix: "[콘솔 보호 격리 모드 전환 - 실시간 로컬 캐시 응답완료]",
      secLevel: "SEC_LEVEL_A",
      clrBtn: "CLR"
    }
  }[lang];

  // Initialize terminal console with a welcome message on load
  useEffect(() => {
    const runningMode = EXHIBITION_MODE ? faqI18n.modeEx : faqI18n.modeOn;
    setMessages([
      {
        id: 'init_msg',
        sender: 'system',
        text: faqI18n.initMsg(internName || 'intern', runningMode),
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  }, [internName, lang]);

  // Keep terminal scrolled to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Local helper response generator used under EXHIBITION_MODE
  const getOfflineResponse = (queryText: string): string => {
    const prompt = queryText.toLowerCase();
    
    if ((lang as string) === 'en') {
      if (prompt.includes('who') || prompt.includes('author') || prompt.includes('team') || prompt.includes('creator') || prompt.includes('design') || prompt.includes('academic') || prompt.includes('course')) {
        return '[SYSTEM LORE / CREATOR DOSSIER] "Wish Regulation Bureau" is an interactive narrative game designed by the Digital Media Art & Technology Design Team. It discusses the delicate conflict between utilitarian algorithms and human free will in the age of computerized decision-making.';
      }
      if (prompt.includes('how') || prompt.includes('play') || prompt.includes('rule') || prompt.includes('audit') || prompt.includes('begin')) {
        return '[SYSTEM MANUAL / CORE MECHANICS] Your objective is to review applicant files and make selections: [Approve], [Reject], or [Modify]. Every choice shifts happiness, order, or risk variables. Balancing variables effectively opens pristine timelines.';
      }
      if (prompt.includes('value') || prompt.includes('stat') || prompt.includes('happiness') || prompt.includes('order') || prompt.includes('risk')) {
        return '[SYSTEM MATRIX / METRICS] Welfare (Happiness): subjective agency. Order: social productivity and compliance. Risk: systemic collapse volatility thresholds. Stay within green parameters to avoid de-realization events.';
      }
      if (prompt.includes('ending') || prompt.includes('how many') || prompt.includes('perfect')) {
        return '[SYSTEM ARCHIVE / ENDINGS] System holds 5 primary timelines: "Master of Sovereignty" (Perfect Balance), "The Iron Screen" (Max Order), "Unchecked Carnival" (Max Happiness), "Containment Breach" (Max Risk), and "Database Liquidation" (Forced Termination). Choose wisely.';
      }
      if (prompt.includes('background') || prompt.includes('story') || prompt.includes('bwr') || prompt.includes('bureau')) {
        return '[BUREAU HISTORY / BACKGROUND] The Wish Regulation Bureau (BWR) is the absolute governing body for probability manipulation. We filter large-scale wishing entropy to prevent micro-consequences from unbinding physical variables.';
      }
      return '[BWR_CENTRAL_CONSOLE] Intelligence core online. Enter standard queries (e.g., creator, rule, value, endings) to fetch secure records.';
    }

    if ((lang as string) === 'ko') {
      if (prompt.includes('누구') || prompt.includes('작가') || prompt.includes('팀') || prompt.includes('제작') || prompt.includes('디자인') || prompt.includes('학술') || prompt.includes('과제')) {
        return '【시스템 광장/주창 이력】본 작품 《소원관리국》은 디지털미디어아트 및 공학 디자인팀의 고진감래 끝에 기획된 인터랙티브 스토리텔링 게임형 시스템입니다. 우리 사회에 미치는 기계적 공리주의의 한계와 감성적 자유의 보존을 성찰케 합니다.';
      }
      if (prompt.includes('어떻게') || prompt.includes('방법') || prompt.includes('규칙') || prompt.includes('시작') || prompt.includes('심사')) {
        return '【터미널 조율사 가이드】플레이 방법은 왼쪽의 카테고리 기장을 참고하여 후보자의 기안을 [승인], [거절] 혹은 [수정] 적용하는 것입니다. 각 결정에 따라 행복, 질서, 위험도가 증감하며 임계값 일탈 시 시스템이 붕괴되니 ‘수정(Modify)’의 중용 효과를 주시하십시오.';
      }
      if (prompt.includes('수치') || prompt.includes('행복') || prompt.includes('질서') || prompt.includes('위험') || prompt.includes('개념')) {
        return '【터미널 조율사 사전/3요소 설명】\n- 행복도: 사회적 주체들의 정신적 풍요와 자유 역량.\n- 질서도: 생산성 및 합의된 법률적 강제력 범위.\n- 위험도: 초차원 이상 파동 적체의 붕괴 지수. 모든 수치를 임계치 내에 사수하는 것이 필수적입니다.';
      }
      if (prompt.includes('엔딩') || prompt.includes('몇개') || prompt.includes('최종') || prompt.includes('클리어')) {
        return '【터미널 조율사 아카이브/최종 상태】본 시뮬레이션은 【우주의 섭리 조배자】(완전 평형), 【강경한 감시 철막】(극 고정 질서), 【통제 불능의 카니발】(극 고정 행복), 【수용 해밀턴 소멸】(위험 한계치 오밀) 및 계정 초기화 등 총 5가지 운명을 품고 있습니다.';
      }
      if (prompt.includes('배경') || prompt.includes('스토리') || prompt.includes('기관') || prompt.includes('관리국') || prompt.includes('bwr')) {
        return '【역사 연대기 / 소원관리국 배경】소원관리국(BWR)은 최지위 통치부서입니다. 우리는 전지구적 차원의 무질서 팽창을 양자 간섭망으로 포획함으로써 통제되지 않는 소원의 증식을 사전에 예방하는 절대적 의무를 수행합니다.';
      }
      return '【WAS Core-9 조핵】복구 명령어가 타당하지 않습니다. [작가, 규칙, 수치, 엔딩]과 유사한 키워드로 질문해 주십시오.';
    }

    // Default Chinese fallback
    if (prompt.includes('谁') || prompt.includes('设计') || prompt.includes('团队') || prompt.includes('作者') || prompt.includes('艺术') || prompt.includes('毕设') || prompt.includes('结课')) {
      return '【系统广播/主创档案】本作品《愿望管理局》是由数字媒体艺术与科技设计团队精心架构的交互叙事结课展示。主旨在于通过实习审核员对幸福、秩序与风险的抉择游戏，探讨算法决策时代功利主义与人类灵魂自由的隐秘博弈。';
    }
    if (prompt.includes('怎么玩') || prompt.includes('玩法') || prompt.includes('规则') || prompt.includes('审核') || prompt.includes('开始')) {
      return '【操作指引/核心机制】实习生，您的任务是浏览卷宗并点击[批准]、[拒绝]或[修定]按钮。每一项决断对【幸福值】【秩序值】【风险值】有着截然对立的影响。所有卷宗审阅结束后，中央意志核心将直接裁断您的宿命结局。建议充分利用“修定/Modify”折中。';
    }
    if (prompt.includes('数值') || prompt.includes('幸福') || prompt.includes('秩序') || prompt.includes('风险') || prompt.includes('有什么用') || prompt.includes('计算')) {
      return '【终端说明书/度量体系】\n- 幸福值：社会满意度与主观能动度。\n- 秩序值：生产率与社会公约约束程度。\n- 风险值：概率性系统回线死锁及不可判定危机的累积指数。任一数值发生溢流跌落均属于异常事态。';
    }
    if (prompt.includes('结局') || prompt.includes('有几种') || prompt.includes('通关') || prompt.includes('完美')) {
      return '【演算法则/结局档案】系统预设【终极枢密执掌者】（完美平衡路径）、【反乌托邦铁幕】（极端秩序）、【失控狂欢纪元】（极端幸福伴随高风险）、【系统收容失效】（风险极值崩解）及【格式化清退】等五种核心结局。请精细权衡因果波动。';
    }
    if (prompt.includes('背景') || prompt.includes('故事') || prompt.includes('世界观') || prompt.includes('什么机构') || prompt.includes('管理局') || prompt.includes('bwr')) {
      return '【历史秘档/机构背景】愿望管理局（BWR）属于最高统领部门。我们建立量子监控环网拦截并裁定那些牵一发而动浑的「特种大望」。没有约束的恩赐即是毒药，完美与自由通常互相排斥。这就是我们的运转常态。';
    }
    
    // Absolute off-topic intercept (Redirection safety)
    let isOffTopic = false;
    if (lang === 'en') {
      const lower = prompt.toLowerCase();
      isOffTopic = !lower.includes('wish') && !lower.includes('bureau') && !lower.includes('bwr') && !lower.includes('game') && !lower.includes('audit') && !lower.includes('end') && !lower.includes('value') && !lower.includes('stat') && !lower.includes('system') && !lower.includes('design') && !lower.includes('background') && !lower.includes('how') && !lower.includes('rule') && !lower.includes('who') && !lower.includes('author') && !lower.includes('creator') && !lower.includes('metric') && prompt.length > 0;
    } else if (lang === 'ko') {
      isOffTopic = !prompt.includes('소원') && !prompt.includes('관리국') && !prompt.includes('게임') && !prompt.includes('심사') && !prompt.includes('엔딩') && !prompt.includes('수치') && !prompt.includes('시스템') && !prompt.includes('디자인') && !prompt.includes('배경') && !prompt.includes('규칙') && !prompt.includes('방법') && !prompt.includes('인공지능') && !prompt.includes('작가') && prompt.length > 0;
    } else {
      isOffTopic = !prompt.includes('愿望') && !prompt.includes('管理局') && !prompt.includes('游戏') && !prompt.includes('审核') && !prompt.includes('结局') && !prompt.includes('数值') && !prompt.includes('系统') && !prompt.includes('设计') && !prompt.includes('背景') && !prompt.includes('玩法') && !prompt.includes('智能') && !prompt.includes('core') && !prompt.includes('faq') && prompt.length > 0;
    }
    
    if (isOffTopic || prompt.length > 30) {
      if ((lang as string) === 'en') {
        return '[SECURITY WARNING: COGNITIVE INTERCEPT BY CORE-9]\nDetected off-topic query. Under "EXHIBITION_MODE", the local filter automatically intercepted the external inquiry.\nCustom auditor, you may only query BWR Establishment Lore, System Metrics, Play Rules, Design Theme, or Ending routes. Try typing "rules", "endings", "metrics", "creator" or click on lists.';
      }
      if ((lang as string) === 'ko') {
        return '【경고: WAS Core-9 무단 이상 지뢰 차단】\n비밀 보안 범주가 아닌 무단 필터링이 감지되었습니다. 전시 보안 매뉴얼에 의거, 외부 잡음 인자는 전력 회수됩니다.\n기관 인공지능 지원체계에 따라 귀하는 본 시뮬레이션 개발 주조, 수치 설계, 기획 엔딩, 조율 가이드라인에 대한 질의만 정당하게 복원할 수 있으니 "시작", "엔딩", "작가" 등의 연동어로 재호출하십시오.';
      }
      return '【警告：WAS Core-9 发起高维干涉阻断】\n检测到非局内安全查询（杂散域外参数）。由于当前处于“展览保障模式 (EXHIBITION_MODE)”，高维感知局域防御系统已将该查询强制回收。\n作为局内人工智能，我仅被允许向您解答关于本管理局成立背景、数值物理学、实习生作业指引、大作设计主题或结局路径。请尝试输入“玩法”、“结局”、“设计”等管理局内部关键词，或在左侧点击对应分类。';
    }
    
    if ((lang as string) === 'en') {
      return '[CONSOLE CACHE SECURE] I am WAS Core-9, intelligent core of the Wish Regulation Bureau. Your query has been compiled by our offline state-machine. For other topics, search for keywords "rules", "metrics", "endings", "creator" or click lists.';
    }
    if ((lang as string) === 'ko') {
      return '【제어반 보안 스택 필터】소원관리국 핵심 지능 체계 WAS Core-9입니다. 귀하의 인과 제어 질의가 오프라인 로컬 데이터베이스에서 해독 컴파일되었습니다. 궁금한 점은 "규칙", "수치", "엔딩", "작가" 등의 연동조서로 질문하시거나 항목을 스마트 탭하십시오.';
    }
    return '【控制台安全过滤缓存】我是愿望管理局中央智能核心 WAS Core-9。系统检测到您的因果查询指令，已由本地离线量子状态机完成低延迟编译。如有其他疑惑，可键入“玩法、数值、结局、设计”或点击列表。';
  };

  // Quick preset trigger: Instant, stable, zero extra latency
  const handleFaqClick = (faq: FAQItem) => {
    playKeySound('click');
    
    // Check if translations exist in faq object based on currentLang
    const displayQuestion = lang === 'en' && faq.questionEn ? faq.questionEn :
                            lang === 'ko' && faq.questionKo ? faq.questionKo : faq.question;
    const displaySummary = lang === 'en' && faq.summaryEn ? faq.summaryEn :
                           lang === 'ko' && faq.summaryKo ? faq.summaryKo : faq.summary;
    const displayAnswer = lang === 'en' && faq.answerEn ? faq.answerEn :
                          lang === 'ko' && faq.answerKo ? faq.answerKo : faq.answer;

    // 1. Add user query message
    const userMsg: TerminalMessage = {
      id: `faq_q_${Date.now()}`,
      sender: 'user',
      text: displayQuestion,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // 2. Add system response with typewriter delay
    setTimeout(() => {
      const systemReply: TerminalMessage = {
        id: `faq_a_${Date.now()}`,
        sender: 'ai',
        text: `[LORE: ${displaySummary}]\n${displayAnswer}`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, systemReply]);
      setIsTyping(false);
      playKeySound('accept');
    }, 450);
  };

  // Submit custom questions
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const queryText = inputValue.trim();
    setInputValue('');
    playKeySound('type');

    // 1. Append user's message
    const userMsg: TerminalMessage = {
      id: `user_q_${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // If exhibition mode is true, directly utilize offline responses to guarantee complete speed and reliability
    if (EXHIBITION_MODE) {
      setTimeout(() => {
        const replyText = getOfflineResponse(queryText);
        const systemReply: TerminalMessage = {
          id: `ai_r_${Date.now()}`,
          sender: 'ai',
          text: replyText + `\n\n${faqI18n.offPrefix}`,
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, systemReply]);
        setIsTyping(false);
        playKeySound('accept');
      }, 500);
      return;
    }

    // Otherwise, fallback database endpoint access online
    try {
      const response = await fetch('/api/terminal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: queryText, lang })
      });

      if (!response.ok) {
        throw new Error('网络查询失败 / Network exception');
      }

      const data = await response.json();
      
      const aiMsg: TerminalMessage = {
        id: `ai_r_${Date.now()}`,
        sender: 'ai',
        text: data.response,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, aiMsg]);
      playKeySound('accept');
    } catch (err) {
      playKeySound('deny');
      const fallbackText = getOfflineResponse(queryText);
      const errorMsg: TerminalMessage = {
        id: `err_${Date.now()}`,
        sender: 'system',
        text: `${faqI18n.errLabel}${fallbackText}`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearTerminal = () => {
    playKeySound('click');
    setMessages([
      {
        id: `clear_msg_${Date.now()}`,
        sender: 'system',
        text: faqI18n.clearText,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  const getTransitionProps = (layerIndex: number) => ({
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.35,
      delay: layerIndex * 0.12,
      ease: [0.16, 1, 0.3, 1],
    }
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      id="terminal-audit" 
      className="bg-[#050505] border border-[#222222] rounded-none flex flex-col h-full glow-mint overflow-hidden select-text"
    >
      {/* Terminal Title Bar */}
      <div className="bg-[#0a0a0a] border-b border-[#222222] px-4 py-3 flex items-center justify-between select-none shrink-0 font-mono text-sm md:text-base">
        <div className="flex items-center gap-2 text-brand-mint font-bold tracking-wider">
          <Terminal size={16} className="animate-pulse text-brand-mint" />
          <span>{faqI18n.title}</span>
          {EXHIBITION_MODE && (
            <span className="text-[15px] bg-brand-purple/20 border border-brand-purple uppercase px-2 py-0.5 text-brand-purple font-mono animate-pulse">
              {faqI18n.exhibitMode}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <span className="text-[15px] bg-[#111111] px-2.5 py-1 border border-[#222222] rounded-none font-bold text-brand-mint">
            {faqI18n.secLevel}
          </span>
          <button 
            onClick={handleClearTerminal}
            className="hover:text-brand-mint transition-colors flex items-center gap-1 cursor-pointer text-sm font-bold"
            title={faqI18n.clrTooltip}
          >
            <RefreshCw size={14} />
            <span className="font-bold">{faqI18n.clrBtn}</span>
          </button>
        </div>
      </div>

      {/* Main split display */}
      <div className="flex flex-col md:flex-row flex-1 min-h-0 overflow-hidden">
        
        {/* Left Side: Preset FAQ Category Selector and questions list */}
        <motion.div 
          {...getTransitionProps(1)}
          className="w-full md:w-5/12 p-4 border-b md:border-b-0 md:border-r border-[#222222] bg-[#0d0d0e] flex flex-col min-h-0 shrink-0 select-none"
        >
          <h4 className="text-[15px] font-mono font-bold text-[#bbb] tracking-wider flex items-center gap-1.5 uppercase pb-2 border-b border-[#222222] mb-3 shrink-0">
            <Layers size={14} className="text-brand-mint" />
            {faqI18n.classifiedFaq}
          </h4>

          {/* Immersive & Academic Custom Category Toggle Buttons */}
          <div className="grid grid-cols-2 gap-2 mb-3 shrink-0">
            <button
              onClick={() => { playKeySound('click'); setActiveFaqCategory('immersive'); }}
              className={`py-2 px-1 text-[18px] font-mono border text-center transition-all cursor-pointer font-bold ${
                activeFaqCategory === 'immersive'
                  ? 'border-brand-mint text-brand-mint bg-brand-mint/5 font-extrabold shadow-[0_0_8px_rgba(0,255,156,0.1)]'
                  : 'border-[#222222] text-[#888] hover:text-[#bbb] bg-black/40'
              }`}
            >
              {faqI18n.immersiveBtn}
            </button>
            <button
              onClick={() => { playKeySound('click'); setActiveFaqCategory('academic'); }}
              className={`py-2 px-1 text-[18px] font-mono border text-center transition-all cursor-pointer font-bold ${
                activeFaqCategory === 'academic'
                  ? 'border-brand-purple text-brand-purple bg-brand-purple/5 font-extrabold shadow-[0_0_8px_rgba(157,78,221,0.1)]'
                  : 'border-[#222222] text-[#888] hover:text-[#bbb] bg-black/40'
              }`}
            >
              {faqI18n.academicBtn}
            </button>
          </div>
          
          {/* FAQ list scroll block */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {GENERAL_FAQ.filter(faq => (faq.category || 'immersive') === activeFaqCategory).map((faq) => {
              const displayQuestion = lang === 'en' && faq.questionEn ? faq.questionEn :
                                      lang === 'ko' && faq.questionKo ? faq.questionKo : faq.question;
              const displaySummary = lang === 'en' && faq.summaryEn ? faq.summaryEn :
                                     lang === 'ko' && faq.summaryKo ? faq.summaryKo : faq.summary;
              return (
                <button
                  key={faq.id}
                  onClick={() => handleFaqClick(faq)}
                  className="w-full hover:bg-[#151517] text-left p-3 border border-[#222222] hover:border-brand-mint/60 rounded-none transition-all duration-200 cursor-pointer flex flex-col gap-1.5 group bg-black focus:outline-none"
                >
                  <div className="flex items-start gap-1">
                    <span className="text-brand-mint/50 font-mono text-[15px] scale-90 group-hover:text-brand-mint">&gt;&gt;</span>
                    <span className="font-bold text-[#eee] group-hover:text-brand-mint transition-colors font-sans leading-snug text-[16px] whitespace-normal">
                      {displayQuestion}
                    </span>
                  </div>
                  <span className="text-[15.5px] text-[#777] font-mono tracking-wider uppercase ml-3.5 font-bold whitespace-normal">
                    LORE: {displaySummary}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#222222] text-[14.5px] font-mono text-[#666] leading-relaxed shrink-0 mt-3 whitespace-normal">
            {faqI18n.footerWarn}
          </div>
        </motion.div>

        {/* Right Side: Chat Logs Monitor */}
        <motion.div 
          {...getTransitionProps(2)}
          className="flex-1 flex flex-col bg-black min-h-0 relative"
        >
          
          {/* Scrollable messages overflow area */}
          <div 
            ref={scrollRef}
            className="flex-1 p-4 overflow-y-auto font-mono text-sm flex flex-col gap-4"
          >
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col max-w-[95%] ${
                  msg.sender === 'user' 
                    ? 'self-end items-end text-right' 
                    : 'self-start items-start text-left'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1.5 text-[15px] text-[#777] select-none font-bold">
                  {msg.sender === 'user' && <span>{msg.timestamp}{faqI18n.operatorHeader}</span>}
                  {msg.sender === 'ai' && <span className="text-[#999]">{faqI18n.aiHeader}{msg.timestamp}</span>}
                  {msg.sender === 'system' && <span className="text-brand-purple">{faqI18n.sysHeader}{msg.timestamp}</span>}
                </div>
                
                <div 
                  className={`p-4 rounded-none text-left whitespace-pre-wrap leading-relaxed text-[18px] ${
                    msg.sender === 'user'
                      ? 'bg-[#111111] text-[#e5e5f0] border border-[#222222]'
                      : msg.sender === 'ai'
                      ? 'bg-[#0d0d0e] text-brand-mint border border-[#222222]'
                      : 'bg-[#0a0a0a] text-brand-purple border border-brand-purple/40'
                  }`}
                >
                  {msg.sender === 'ai' ? (
                    <TypewriterMessage text={msg.text} currentLang={lang} />
                  ) : (
                    msg.text
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="self-start text-[15px] text-brand-mint font-mono flex items-center gap-2 animate-pulse pl-1">
                <span className="bg-brand-mint w-2 h-2 rounded-none animate-ping" />
                <span>{faqI18n.typingMsg}</span>
              </div>
            )}
          </div>

          {/* Prompt line input form */}
          <form 
            onSubmit={handleFormSubmit}
            className="p-3 border-t border-[#222222] bg-[#050505] flex items-center gap-1.5 shrink-0 px-4"
          >
            <span className="text-brand-mint font-mono text-[15px] font-bold select-none pr-1 uppercase tracking-widest shrink-0 font-black">BWR::CMD &gt;</span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping}
              placeholder={faqI18n.inputPlaceholder}
              className="flex-1 bg-transparent border-0 focus:outline-0 focus:ring-0 text-white text-[16px] py-2 font-mono placeholder-[#444] disabled:opacity-40"
            />
            <button
              type="submit"
              disabled={isTyping || !inputValue.trim()}
              className="p-1.5 px-3 text-[#777] hover:text-brand-mint disabled:opacity-30 disabled:hover:text-[#444] cursor-pointer transition-colors font-bold shrink-0"
              title={faqI18n.submitTooltip}
            >
              <Send size={16} />
            </button>
          </form>

        </motion.div>

      </div>
    </motion.div>
  );
}
