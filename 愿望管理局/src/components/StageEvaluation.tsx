import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { AuditRecord } from '../types';
import { playKeySound } from '../utils/audio';

interface StageEvaluationProps {
  showEvaluationIndex: number | null;
  auditRecords: AuditRecord[];
  onProceed: (nextIdx: number) => void;
  currentLang?: 'zh' | 'en' | 'ko';
}

export default function StageEvaluation({ showEvaluationIndex, auditRecords, onProceed, currentLang = 'zh' }: StageEvaluationProps) {
  const [isAnimationSkipped, setIsAnimationSkipped] = useState(false);

  if (showEvaluationIndex === null) return null;

  const stageNum = showEvaluationIndex === 4 ? 1 : 2;
  const rangeStart = stageNum === 1 ? 0 : 5;
  const rangeEnd = stageNum === 1 ? 4 : 9;

  // Helper to obtain tendencies
  const getStageTendency = (startIndex: number, endIndex: number) => {
    const records = auditRecords.slice(startIndex, endIndex + 1);
    const approves = records.filter(r => r.decision === 'approve').length;
    const rejects = records.filter(r => r.decision === 'reject').length;
    const modifies = records.filter(r => r.decision === 'modify').length;

    let tendency = 'balanced';
    if (approves > rejects && approves > modifies && approves >= 2) tendency = 'approve';
    else if (rejects > approves && rejects > modifies && rejects >= 2) tendency = 'reject';
    else if (modifies > approves && modifies > rejects && modifies >= 2) tendency = 'modify';
    return tendency;
  };

  const tendency = getStageTendency(rangeStart, rangeEnd);
  
  let tag = '';
  let reviewText = '';
  let tagStyle = '';

  const reportI18n = {
    zh: {
      skip: "[ 点击任意处或此处跳过动画 SKIP_ANIM ]",
      title: "BWR_EVALUATION_REPORT // 阶段考核结算单",
      stageVerified: `[ 阶段 ${stageNum} 核实 ]`,
      deviationHeader: "阶段决策综合特征域 DEVIATION INTENT",
      btnText: `[ 继续考核：进入第 ${stageNum === 1 ? '二' : '三'} 阶段 PROCEED_ON_STAGE_0${stageNum + 1} >> ]`,
      evaluationRecorded: "阶段特征已记入档案 RECORDED"
    },
    en: {
      skip: "[ CLICK ANYWHERE TO SKIP EVALUATION ANIMATION ]",
      title: "BWR_EVALUATION_REPORT // STAGE EVALUATION SHEET",
      stageVerified: `[ STAGE 0${stageNum} VERIFIED ]`,
      deviationHeader: "STAGE DECISION PREFERENCE: DEVIATION INTENT",
      btnText: `[ PROCEED KEY: ENTER STAGE 0${stageNum + 1} >> ]`,
      evaluationRecorded: "EVALUATION RECORDED"
    },
    ko: {
      skip: "[ 클릭하여 단계 성적 해설 건너뛰기 SKIP_ANIM ]",
      title: "BWR_EVALUATION_REPORT // 단계 평가 분석지",
      stageVerified: `[ 제 0${stageNum}단계 심사 검증 ]`,
      deviationHeader: "의사결정 노선 종합 인과 특성: DEVIATION INTENT",
      btnText: `[ 심사 계속: 제 0${stageNum + 1}단계 진입 >> ]`,
      evaluationRecorded: "단계 특성 장부 등재완료"
    }
  }[currentLang || 'zh'];
  
  if (stageNum === 1) {
    if (currentLang === 'zh') {
      tag = tendency === 'approve' ? '慈悲温情倾向' :
            tendency === 'reject' ? '行政冷铁机械' :
            tendency === 'modify' ? '高维对冲平衡者' : '多极辩证自控者';
      reviewText = tendency === 'approve' ? '【分析报告】您对待微观个体的执念展现了极其深厚的人文同理心。您偏向毫无保留地批准他们的希冀，竭力呵护每个脆弱灵魂的欢笑。但这使高维量子风险处于危险高位。最高委员会提示您：悲悯往往是有机生命体的软弱宿疾，请警惕温情带来的物理性常数坍缩。' :
                    tendency === 'reject' ? '【分析报告】您展现出了堪称典范的冷凝理智与物理行政效率。您以最决绝、最礼貌的红笔枪毙了凡俗对寿命延长、暴富与安逸恋爱的奢愿，高规格地巩复了局内指标的稳固有力。最高监察室对您的客观冷酷表示高度认可并继续归档。' :
                    tendency === 'modify' ? '【分析报告】出色的因果微操艺术！您理智地抗拒盲目极端的大红大绿，并热衷于在大是大非中采取温熟的第三方修定修正，精准解绑极端风险。在您的折中战法下，第一阶段的凡俗生存环境大体稳定，极度出色的平衡才能。' :
                    '【分析报告】灵活多变的弹性自控作风。您的裁定表现出极强的因事制宜。您没有盲从于单一教条或冷硬规则，而是动态在积极批准、无情枪毙、或温柔修定中转移。这种高韧性的决策组合正是管理局抗震御灾的优秀底牌。';
    } else if (currentLang === 'en') {
      tag = tendency === 'approve' ? 'Merciful Humanist Bias' :
            tendency === 'reject' ? 'Rigid Technical Compliance' :
            tendency === 'modify' ? 'High-Dimensional Compromiser' : 'Dialectical Adaptive Practitioner';
      reviewText = tendency === 'approve' ? '[ANALYSIS REPORT] Your decisions regarding individual desires reveal a very high level of empathy. You show a strong tendency to unconditionally grant wishes in order to keep subjects content. However, this drives quantum volatility to a dangerous high. Note: Sentimentality is often an organic vulnerability. Beware of reality structures collapsing under the heat of subjective wish-fulfillment.' :
                    tendency === 'reject' ? '[ANALYSIS REPORT] You display exemplary analytical composure and administrative efficiency. With clinical precision and absolute politeness, your red pen denied ordinary mortal longings for lifespan expansion, overnight wealth, and comfortable attachments, fortifying regulatory constants. High Oversight notes your objective coldness with approval.' :
                    tendency === 'modify' ? '[ANALYSIS REPORT] Exceptional micro-balancing art! You rejected extreme polarities, actively seeking compromise to diffuse risk. Under your balanced strategy, the basic causal environments remain stable. Highly developed mitigation capacity.' :
                    '[ANALYSIS REPORT] Flexible and adaptive approach. Your decisions show high situational awareness, moving fluidly between direct approval, rigid denial, and delicate compromise. Such high-resilience profiles are the Bureau\'s ultimate assets in times of instability.';
    } else {
      tag = tendency === 'approve' ? '자비주의적 온정 편향' :
            tendency === 'reject' ? '냉혹한 행정 공판주의' :
            tendency === 'modify' ? '고차원 절충 평형주의자' : '기회대응적 유동적 심사원';
      reviewText = tendency === 'approve' ? '【분석 보고서】미시적 개별 생명체의 소원에 대한 귀하의 접근방식은 매우 깊은 인본주의적 공감을 보여줍니다. 귀하는 그들의 소망을 아낌없이 승인하여 상처받기 쉬운 영혼들의 안도를 도왔으나, 이는 차원적 양자 위험도를 대단히 높였습니다. 최고 위원회 권고: 개인적 동정심은 생명체의 취약한 고질병입니다. 과장된 인과 조정으로 초래될 물리적 상수의 급락에 유의하십시오.' :
                    tendency === 'reject' ? '【분석 보고서】귀하는 모범적인 냉정함과 기계적인 행정 속도를 보여주었습니다. 수명 연장, 과도한 한탕주의, 자의적 욕구 소원에 단호하고 절제된 방식으로 철저히 기장을 그어, 관리국의 규제 매개변수를 철저히 사수했습니다. 최고 감찰과에서 귀하의 냉정성에 경의를 표하며 이력을 귀속하도록 장려합니다.' :
                    tendency === 'modify' ? '【분석 보고서】예술에 가까운 인과 조율 기술을 목격했습니다! 귀하는 극단적인 일방통행 결정을 배격하고, 복합적인 상황 속에서 세련된 방식으로 완충 수정을 채택하여 시스템 위험을 사전에 제거했습니다. 귀하의 평형지혜 덕분에 1단계의 인과 분할 환경이 대용량으로 안정되었습니다.' :
                    '【분석 보고서】대단히 신축성 있고 기동성 있는 상황 대응 스타일입니다. 단일한 교조주의나 강제 규칙에 얽매이지 않고 승인, 기각, 완충 가공 사이를 지혜롭게 오갔습니다. 이러한 회복력 높은 결정이야말로 위기 상황에서 관리국을 구해낼 든든한 조력 기둥입니다.';
    }

    tagStyle = tendency === 'approve' ? 'border-brand-mint text-brand-mint bg-brand-mint/5 shadow-[0_0_15px_rgba(0,255,156,0.15)]' :
               tendency === 'reject' ? 'border-brand-red text-brand-red bg-brand-red/5 animate-pulse shadow-[0_0_15px_rgba(255,100,100,0.15)]' :
               tendency === 'modify' ? 'border-brand-purple text-brand-purple bg-brand-purple/5 shadow-[0_0_15px_rgba(157,78,221,0.15)]' :
               'border-slate-400 text-slate-300 bg-neutral-900';
  } else {
    if (currentLang === 'zh') {
      tag = tendency === 'approve' ? '群体纵容者' :
            tendency === 'reject' ? '铁血秩序铁幕' :
            tendency === 'modify' ? '核心行政决策参赞' : '混沌高抗阻裁决者';
      reviewText = tendency === 'approve' ? '【分析报告】您在中段公共社会斗争中展现出极高的人道利益妥协。您乐于倾听劳工诉求及反思社会 memory 抹平。但高层提示，对社会狂澜的泛滥施恩通常会在高维上撕开无序空腔。第三阶段临冬绝命挑战即将来临，请务必建立起冷绝的理性壁垒。' :
                    tendency === 'reject' ? '【分析报告】您已彻底成长为无可挑剔的黑匣铁幕代言人。您一律拒绝任何妥协。您冷酷地将市民的请愿、罢工的狂吠、甚至大同AI的主权索要一律回扣抹除，让社会机器保持几何级的寂静高效。但这将使凡俗社会迅速衰亡成一片没有梦想、了无生趣的深寂木石，小心冰封溢流。' :
                    tendency === 'modify' ? '【分析报告】超凡绝伦的高阶平衡才干。面对劳资纠纷、立法分歧、乃至主权大考，您通过一连串登峰造极的修定与缓冲构筑了不可思议的多维利益张力网。不仅规避了任何极化引发的暴力断崖，也避免了教条理性导致的道德空虚。您已被评定为高级战略人才。' :
                    '【分析报告】在复杂的社会阶层分化与历史巨浪洗刷下，您通过无规可循的多极理性完成了令人赞叹的个体保全。虽然削弱了局区行政法度的逻辑连续性，但这种辩证的散点施布却完美截断了极右与极左情绪对中枢网道进行毁灭性咬合。表现卓越。';
    } else if (currentLang === 'en') {
      tag = tendency === 'approve' ? 'Societal Welfare Indulger' :
            tendency === 'reject' ? 'Unyielding Monolithic Curator' :
            tendency === 'modify' ? 'Strategic Balancing Consul' : 'Resilient Non-Linear Arbiter';
      reviewText = tendency === 'approve' ? '[ANALYSIS REPORT] You display a high rate of concession to collective labor and public calls. You listen to union claims and query the erasure of social memories. However, higher directorates warn that excessive leniency on a social scale tears open massive high-dimensional volatility cavities. Prepare a colder mental defense for Phase III.' :
                    tendency === 'reject' ? '[ANALYSIS REPORT] You have fully evolved into a perfect agent of the Iron Screen. Compromise is systematically purged. Citizens\' petitions, labor strikes, and AI sovereignty demands are deleted without sentiment, securing geometric stability. Yet, a silent society will soon dry into stone. Beware of cold overflow.' :
                    tendency === 'modify' ? '[ANALYSIS REPORT] Breathtaking high-level balancing mastery! Faced with labor strikes, legislation gridlocks, and sovereignty tests, you wove a web of multidimensional balance through exquisite custom limitations. This avoided extreme polarization and preserved structural integrity. You are designated a High Strategic Asset.' :
                    '[ANALYSIS REPORT] Navigating class fractures and structural friction, your non-linear decisions have protected biological diversity. While this reduces administrative monotony, it has effectively insulated central corridors from polar shocks. Exceptional resilience recorded.';
    } else {
      tag = tendency === 'approve' ? '집단주의적 동조자' :
            tendency === 'reject' ? '강경한 통제 철막주의자' :
            tendency === 'modify' ? '수석 집행 전략 참도관' : '사회학적 동적 탄성 해소자';
      reviewText = tendency === 'approve' ? '【분석 보고서】대중의 요구나 사회적인 연대 대치에서 인격적인 양보를 매우 즐겨 주었습니다. 노동조합의 요구 및 사회적 기억 소거의 모순에 전면 반성하였습니다. 그러나 위원회 경시: 광역 연합 사회에 자비를 과도히 축적시키는 행위는 초차원 무질서 포말을 증식시킵니다. 3단계 혹독한 도전을 대비해 차가운 냉소 장벽을 구축하십시오.' :
                    tendency === 'reject' ? '【분석 보고서】귀하는 무결한 시스템 철막의 완벽한 수호자로 성장했습니다. 철저한 예외 배제주의를 적용하여 대중의 탄원, 파업의 투쟁, 대동 지능 AI의 주권 주장까지 일말의 번민 없이 완전 소거해 정연성만을 확대시켰습니다. 그러나 꿈과 생기가 완전히 증발한 돌무더기 사회는 빙점에 도달해 깨지기 쉽습니다.' :
                    tendency === 'modify' ? '【분석 보고서】경외감을 주는 조율 기술입니다. 복잡한 노사분규, 중대한 쟁법, 자율 주권 연합 등 복잡한 대립선에서 세련된 수정과 완충 장치를 성실히 설계해 거미줄 같은 다차원 평형 지도를 완성하셨습니다. 폭발적인 유혈 사태나 관료제적 도덕적 파멸을 지혜롭게 회피하여 최고 전략 인재로 등급 편입되었습니다.' :
                    '【분석 보고서】대중의 광역 대립과 역사적 요동 속에서 정형화할 수 없는 유연함으로 인과 지대를 정당하게 배려해 냈습니다. 비록 규율의 기계적 무미건조함은 일정 부분 양보했지만, 양극단의 감정 대폭발이 중핵 제어 네트워크에 미치는 파괴적 진동을 절묘하게 감쇠시켰습니다.';
    }

    tagStyle = tendency === 'approve' ? 'border-[#ff4b4b] text-[#ff4b4b] bg-brand-red/5' :
               tendency === 'reject' ? 'border-brand-red text-brand-red bg-brand-red/5 animate-pulse' :
               tendency === 'modify' ? 'border-brand-mint text-brand-mint bg-brand-mint/5' :
               'border-brand-purple text-brand-purple bg-brand-purple/5';
  }

  // Stagger configurations
  const staggerDelay = isAnimationSkipped ? 0 : 0.2;
  const durationSpeed = isAnimationSkipped ? 0 : 0.5;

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

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      onClick={handleContainerClick}
      className="absolute inset-0 bg-[#060608]/95 backdrop-blur-sm z-45 flex flex-col justify-between p-6 sm:p-10 font-mono text-slate-300 border-4 border-[#222] select-text overflow-y-auto rounded-none cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-transparent pointer-events-none z-0" />
      
      {/* Skip button description */}
      {!isAnimationSkipped && (
        <button
          onClick={handleSkip}
          className="absolute bottom-4 right-4 z-50 px-3 py-1 bg-black/80 border border-brand-mint/35 text-[11px] text-[#888] hover:text-brand-mint hover:border-brand-mint cursor-pointer transition-all duration-150 uppercase tracking-widest font-mono"
        >
          {reportI18n.skip}
        </button>
      )}

      <div className="w-full max-w-2xl mx-auto space-y-6 z-10 my-auto">
        {/* Header Telemetry Box */}
        <motion.div 
          variants={itemVariants}
          className="border border-brand-mint/50 bg-brand-mint/5 px-4 py-2.5 flex items-center justify-between text-brand-mint select-none mb-4"
        >
          <span className="font-extrabold flex items-center gap-1.5 uppercase tracking-widest text-[14px]">
            <ShieldCheck size={16} className="text-brand-mint animate-pulse shrink-0" />
            {reportI18n.title}
          </span>
          <span className="text-xs bg-brand-mint text-black px-2 py-0.5 font-bold uppercase tracking-wider">
            {reportI18n.evaluationRecorded}
          </span>
        </motion.div>

        {/* Evaluation Card Container */}
        <motion.div 
          variants={itemVariants} 
          className="space-y-6 bg-[#0c0c0e] border border-[#222] p-6 rounded-none relative"
        >
          <div className="absolute top-3 right-4 text-xs font-mono text-[#555] uppercase font-bold">{reportI18n.stageVerified}</div>

          <div className="space-y-2">
            <span className="block text-[13px] text-slate-500 font-bold tracking-wider uppercase">{reportI18n.deviationHeader}</span>
            <div className={`inline-block border px-3 py-1 text-base font-extrabold uppercase font-sans tracking-wide ${tagStyle}`}>
              {tag}
            </div>
          </div>

          <div className="border-t border-[#1a1a1c] pt-4 text-[15.5px] leading-relaxed text-slate-300 select-text font-sans font-medium whitespace-pre-wrap">
            {reviewText}
          </div>
        </motion.div>

        {/* CTA Proceed Button */}
        <motion.div variants={itemVariants}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              playKeySound('accept');
              const nextIdx = stageNum === 1 ? 5 : 10;
              onProceed(nextIdx);
            }}
            className="px-8 py-3.5 bg-brand-mint text-black hover:bg-white hover:text-black hover:scale-[1.01] transition-all text-[15px] font-black tracking-widest cursor-pointer border-none shadow-[0_0_15px_rgba(0,255,156,0.2)] flex items-center gap-2 whitespace-normal break-words h-auto text-left py-2.5"
          >
            {reportI18n.btnText}
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
