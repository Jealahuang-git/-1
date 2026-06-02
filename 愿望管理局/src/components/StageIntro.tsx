import React, { useState } from 'react';
import { Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { playKeySound } from '../utils/audio';

interface StageIntroProps {
  currentIdx: number;
  completedIntros: Record<number, boolean>;
  onComplete: (idx: number) => void;
  currentLang?: 'zh' | 'en' | 'ko';
}

export default function StageIntro({ currentIdx, completedIntros, onComplete, currentLang = 'zh' }: StageIntroProps) {
  const [isAnimationSkipped, setIsAnimationSkipped] = useState(false);

  const isIntroVisible = 
    (currentIdx === 0 && !completedIntros[0]) || 
    (currentIdx === 5 && !completedIntros[5]) || 
    (currentIdx === 10 && !completedIntros[10]);

  if (!isIntroVisible) return null;

  // Stagger animation configuration
  const staggerDelay = isAnimationSkipped ? 0 : 0.18;
  const durationSpeed = isAnimationSkipped ? 0 : 0.45;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: isAnimationSkipped ? 0 : 0.05
      }
    }
  };

  const titleFlickerVariants = {
    hidden: { opacity: 0, scale: 0.99 },
    visible: {
      opacity: [0, 1, 0.25, 0.95, 0.45, 1],
      scale: 1,
      transition: {
        duration: isAnimationSkipped ? 0 : 0.75,
        ease: "easeOut"
      }
    }
  };

  const buttonGlowVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: isAnimationSkipped ? 0 : 0.5,
        ease: "easeOut",
        delay: isAnimationSkipped ? 0 : 0.25
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: durationSpeed,
        ease: "easeOut"
      }
    }
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    playKeySound('click');
    setIsAnimationSkipped(true);
  };

  const handleContainerClick = () => {
    if (!isAnimationSkipped) {
      playKeySound('click');
      setIsAnimationSkipped(true);
    }
  };

  const introI18n = {
    zh: {
      skip: "[ 点击任意处或此处跳过动画 SKIP_ANIM ]",
      gate: "BWR_PROBATION_STAGE_GATE // 考核阶段入场导引",
      secureOn: "SECURE ACCESS ON",
      stage1: {
        num: "[ STAGE 01 ]",
        title: "第一阶段：初级测试 / BASIC AUDIT TEST",
        subtitle: "个体执念与微观因果 (Individual Desires & Micro-Causality)",
        desc1: "审核员，您已被安全引导至『零号局区』。这一阶段，您将审阅5份涉及凡俗微观有机单体的原欲申请：求学压力、生命的物理生息存续、情感执念、以及非理性致富危险。",
        desc2: "记住，任何细微原欲的裁决，均将投射出复杂的蝴蝶效应。请秉持本局一贯的冷凝、理性、克制，谨慎对待每一滴眼泪与每一次欢欢呼。",
        btnText: "[ 破释微观因果卷宗 DECODE_DOSSIER_01 >> ]"
      },
      stage2: {
        num: "[ STAGE 02 ]",
        title: "第二阶段：中级测试 / INTERMEDIATE AUDIT TEST",
        subtitle: "群体愿望与社会学杠杆 (Collective Wills & Societal Leverage)",
        desc1: "已通过初段测试特征域评估。您已被分配至更高权限网关，开始中段社会级议题测审。",
        desc2: "在这里，个人的私欲哀鸣将被社会联合、阶级契约、以及制度化政务主权的大浪彻底替代：白栖市限谎法案、工会生存博弈、甚至高度繁荣的AI托管机制等。群体的妄念极易引发共振波。一旦参数在社会失守，局区物理秩序将在数秒内坍解。",
        btnText: "[ 破获社会级卷宗 DECODE_INTERMEDIATE_06 >> ]"
      },
      stage3: {
        num: "[ STAGE 03 // HIGH RISK ]",
        title: "第三阶段：高级测试 / ADVANCED AUDIT TEST",
        subtitle: "世界线常量、管理局本源与自由意志 (World Constants, BWR Origin & Free Will)",
        desc1: "警告！高危链路触发。您已和本局核心网道进行量子融合。",
        desc2: "在越过凡尘社会的温床之后，您将深度逼近管理局运转的隐修本质：战争红线的抹消代偿、生命的生理常数锁等。同时，你将被迫审判管理局自身的本源终极权力。每一项抉择都处于虚无与终末的深渊边缘，没有任何虚假的规训能够庇护你。",
        btnText: "[ 进入终极审度 EXECUTE_ADVANCED_AUDIT >> ]"
      }
    },
    en: {
      skip: "[ CLICK ANYWHERE TO SKIP INTRO ANIMATION ]",
      gate: "BWR_PROBATION_STAGE_GATE // ENTRY PROTOCOL",
      secureOn: "SECURE ACCESS ON",
      stage1: {
        num: "[ STAGE 01 ]",
        title: "Phase I: Basic Audit Test",
        subtitle: "Individual Desires & Micro-Causality",
        desc1: "Auditor, you have been routed to Zero Sector. In this phase, you will audit 5 dossiers concerning the desires of mundane micro-entities: academic strain, biological survival, romantic longing, and dangerous speculative wealth desires.",
        desc2: "Remember, any decision generates complex butterfly waves. Maintain the Bureau's absolute detachment, rationality, and discipline. Handle each tear and cheer with care.",
        btnText: "[ DECODE MICRO-CAUSALITY DOSSIERS DECODE_DOSSIER_01 >> ]"
      },
      stage2: {
        num: "[ STAGE 02 ]",
        title: "Phase II: Intermediate Audit Test",
        subtitle: "Collective Wills & Societal Leverage",
        desc1: "Initial cognitive metrics cleared. You are routed to a higher clearance tier for administrative collective-scale proposals.",
        desc2: "Here, micro-longings are replaced by labor unions, legislative reforms, and sovereignty bills, such as the City of Baiqi Lie Limitation Act, strike negotiations, and autonomous AI administrative networks. Collective will is volatile; systemic collapse can occur in fractions of a second.",
        btnText: "[ DECODE SOCIETAL-SCALE DOSSIERS DECODE_INTERMEDIATE_06 >> ]"
      },
      stage3: {
        num: "[ STAGE 03 // HIGH RISK ]",
        title: "Phase III: Advanced Audit Test",
        subtitle: "World Constants, BWR Origin & Free Will",
        desc1: "Warning! High-risk link established. Your cognitive paths have merged with the core quantum matrix.",
        desc2: "Moving past societal welfare, you will face the final logic of the Bureau: compensation limits, biological constants, and the ultimate sovereignty of the Bureau. Every decision borders the abyss of nullification. No simulated advice will shield you here.",
        btnText: "[ LAUNCH ADVANCED VERDICT STREAM EXECUTE_ADVANCED_AUDIT >> ]"
      }
    },
    ko: {
      skip: "[ 클릭하여 도입 애니메이션 건너뛰기 SKIP_ANIM ]",
      gate: "BWR_PROBATION_STAGE_GATE // 평가 단계 진입 안내",
      secureOn: "SECURE ACCESS ON",
      stage1: {
        num: "[ STAGE 01 ]",
        title: "제1단계: 기본 테스트 / BASIC AUDIT TEST",
        subtitle: "개인적 집착과 미시적 인과 법칙 (Individual Desires & Micro-Causality)",
        desc1: "심사원님, 보안 접속 절차에 따라 『0번 구역』으로 정당 인도되었습니다. 이 단계에서는 학업 스트레스, 생리적 생명 연장 욕망, 심리적 집착, 비합리적 재물욕 등 사사로운 개인의 소원에 관한 5가지 문건을 조율하게 됩니다.",
        desc2: "기억하십시오. 가장 사소한 소원도 복합적인 나비효과를 촉발합니다. 우리 관리국의 냉철함과 한결같은 자제력을 바탕으로 매 순간의 눈물과 환희를 냉정하게 조율하십시오.",
        btnText: "[ 미시 인과 파일 해석 DECODE_DOSSIER_01 >> ]"
      },
      stage2: {
        num: "[ STAGE 02 ]",
        title: "제2단계: 중급 테스트 / INTERMEDIATE AUDIT TEST",
        subtitle: "집단 소원과 사회적 지레 작용 (Collective Wills & Societal Leverage)",
        desc1: "초급 심사 지표 검증이 완료되었습니다. 더 높은 보안 권한망으로 인도되어 사회 단위의 거시적 쟁점을 면접 조서하기 시작합니다.",
        desc2: "여기서는 한 개인의 사사로운 이탈이 사회적 연대, 노사 대치, 시스템적 자율 AI 행정망 등의 대세 사건들로 전면 대체됩니다. 집단 지성은 쉽게 광란 상태에 진입하며, 임계 파열 발생 시 전산망이 수초 내에 완전 붕괴됩니다.",
        btnText: "[ 거시 사회 안건 디코딩 DECODE_INTERMEDIATE_06 >> ]"
      },
      stage3: {
        num: "[ STAGE 03 // HIGH RISK ]",
        title: "제3단계: 고급 테스트 / ADVANCED AUDIT TEST",
        subtitle: "세계선 상수, 소원관리국의 의도 및 자유의지 (Constants, BWR Origin & Free Will)",
        desc1: "경고! 위험 링크 가동. 귀하의 연결점이 중추 보안 양자 회로에 융합되었습니다.",
        desc2: "사회의 안락한 온실을 지나면 소원관리국 존립의 절대 기밀에 수렴하게 됩니다: 전쟁 억제용 인질 상쇄, 물리적 수명 상수의 잠금 등. 동시에 소원관리국 자체의 절대 지휘권에 정면 도전하게 될 것입니다. 모든 선택이 깊은 허공을 마주하니, 안이한 훈계 대신 귀하의 근성에만 의존하십시오.",
        btnText: "[ 초월적 심사 집행 EXECUTE_ADVANCED_AUDIT >> ]"
      }
    }
  }[currentLang || 'zh'];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      onClick={handleContainerClick}
      className="absolute inset-0 bg-[#060608] z-45 flex flex-col justify-between p-6 sm:p-10 font-mono text-slate-300 border-4 border-brand-purple/20 select-text overflow-y-auto rounded-none cursor-pointer scan-line-sweep-purple"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,16,24,0.45)_0%,#020204_100%)] pointer-events-none z-0" />
      
      {/* Skip button in top/bottom corner */}
      {!isAnimationSkipped && (
        <button
          onClick={handleSkip}
          className="absolute bottom-4 right-4 z-50 px-3 py-1 bg-black/80 border border-brand-purple/30 text-[11px] text-[#888] hover:text-brand-purple hover:border-brand-purple cursor-pointer transition-all duration-150 uppercase tracking-widest font-mono"
        >
          {introI18n.skip}
        </button>
      )}

      <div className="w-full max-w-2xl mx-auto space-y-6 z-10 my-auto">
        {/* Terminal Header Info */}
        <motion.div 
          variants={itemVariants} 
          className="border border-brand-purple/50 bg-brand-purple/5 px-4 py-2.5 flex items-center justify-between text-brand-purple select-none mb-4"
        >
          <span className="font-extrabold flex items-center gap-1.5 uppercase tracking-widest text-[14px]">
            <Terminal size={16} className="text-brand-purple animate-pulse shrink-0" />
            {introI18n.gate}
          </span>
          <span className="text-xs bg-brand-purple text-black px-2 py-0.5 font-bold uppercase tracking-wider">
            {introI18n.secureOn}
          </span>
        </motion.div>

        {currentIdx === 0 && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <motion.span variants={itemVariants} className="text-brand-mint text-[15px] font-mono tracking-widest font-black uppercase inline-block pl-0.5">{introI18n.stage1.num}</motion.span>
              <motion.h2 variants={titleFlickerVariants} className="text-2xl sm:text-3xl font-extrabold text-white font-sans tracking-wide">
                {introI18n.stage1.title}
              </motion.h2>
              <motion.p variants={itemVariants} className="text-[17px] text-brand-purple font-mono font-bold tracking-wider underline underline-offset-4 pl-0.5">
                {introI18n.stage1.subtitle}
              </motion.p>
            </div>

            <motion.p variants={itemVariants} className="font-sans text-[16px] leading-relaxed text-slate-300 font-bold">
              {introI18n.stage1.desc1}
            </motion.p>
            <motion.p variants={itemVariants} className="font-sans text-[16px] leading-relaxed text-[#cbf5db] font-bold">
              {introI18n.stage1.desc2}
            </motion.p>

            <motion.div variants={buttonGlowVariants} className="pt-4 select-none">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playKeySound('accept');
                  onComplete(0);
                }}
                className="px-8 py-3.5 bg-brand-purple text-white hover:bg-white hover:text-black hover:scale-[1.01] text-[16px] font-mono font-black tracking-widest cursor-pointer border-none shadow-[0_0_20px_rgba(157,78,221,0.45)] flex items-center gap-2 transition-all whitespace-normal break-words h-auto text-left py-2.5"
              >
                {introI18n.stage1.btnText}
              </button>
            </motion.div>
          </div>
        )}

        {currentIdx === 5 && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <motion.span variants={itemVariants} className="text-brand-mint text-[15px] font-mono tracking-widest font-black uppercase inline-block pl-0.5">{introI18n.stage2.num}</motion.span>
              <motion.h2 variants={titleFlickerVariants} className="text-2xl sm:text-3xl font-extrabold text-white font-sans tracking-wide">
                {introI18n.stage2.title}
              </motion.h2>
              <motion.p variants={itemVariants} className="text-[17px] text-brand-purple font-mono font-semibold tracking-wider underline underline-offset-4 pl-0.5 font-bold">
                {introI18n.stage2.subtitle}
              </motion.p>
            </div>

            <motion.p variants={itemVariants} className="font-sans text-[16px] leading-relaxed text-slate-300 font-bold">
              {introI18n.stage2.desc1}
            </motion.p>
            <motion.p variants={itemVariants} className="font-sans text-[16px] leading-relaxed text-[#cbf5db] font-bold">
              {introI18n.stage2.desc2}
            </motion.p>

            <motion.div variants={buttonGlowVariants} className="pt-4 select-none">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playKeySound('accept');
                  onComplete(5);
                }}
                className="px-8 py-3.5 bg-brand-purple text-white hover:bg-white hover:text-black hover:scale-[1.01] text-[16px] font-mono font-black tracking-widest cursor-pointer border-none shadow-[0_0_20px_rgba(157,78,221,0.45)] flex items-center gap-2 transition-all whitespace-normal break-words h-auto text-left py-2.5"
              >
                {introI18n.stage2.btnText}
              </button>
            </motion.div>
          </div>
        )}

        {currentIdx === 10 && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <motion.span variants={itemVariants} className="text-brand-red text-[15px] font-mono tracking-widest font-black uppercase inline-block pl-0.5 animate-pulse">{introI18n.stage3.num}</motion.span>
              <motion.h2 variants={titleFlickerVariants} className="text-2xl sm:text-3xl font-extrabold text-white font-sans tracking-wide">
                {introI18n.stage3.title}
              </motion.h2>
              <motion.p variants={itemVariants} className="text-[17px] text-brand-red font-mono font-bold tracking-wider underline underline-offset-4 pl-0.5 animate-pulse">
                {introI18n.stage3.subtitle}
              </motion.p>
            </div>

            <motion.p variants={itemVariants} className="font-sans text-[16px] leading-relaxed text-slate-300 font-bold">
              {introI18n.stage3.desc1}
            </motion.p>
            <motion.p variants={itemVariants} className="font-sans text-[16px] leading-relaxed text-[#ffa1a1] font-bold">
              {introI18n.stage3.desc2}
            </motion.p>

            <motion.div variants={buttonGlowVariants} className="pt-4 select-none">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playKeySound('accept');
                  onComplete(10);
                }}
                className="px-8 py-3.5 bg-brand-red text-white hover:bg-white hover:text-black hover:scale-[1.01] text-[16px] font-mono font-black tracking-widest cursor-pointer border-none shadow-[0_0_25px_rgba(255,100,100,0.55)] flex items-center gap-2 transition-all whitespace-normal break-words h-auto text-left py-2.5"
              >
                {introI18n.stage3.btnText}
              </button>
            </motion.div>
          </div>
        )}

      </div>
    </motion.div>
  );
}
