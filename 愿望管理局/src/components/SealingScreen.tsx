import React, { useState, useEffect } from 'react';
import { AlertOctagon, ShieldCheck } from 'lucide-react';
import { playKeySound } from '../utils/audio';

interface SealingScreenProps {
  isSealing: boolean;
  internName: string;
  happiness?: number;
  order?: number;
  risk?: number;
  endingTitle?: string;
  onConfidentialComplete: () => void;
  currentLang?: 'zh' | 'en' | 'ko';
}

export default function SealingScreen({
  isSealing,
  internName,
  onConfidentialComplete,
  currentLang = 'zh'
}: SealingScreenProps) {
  const [sealingLines, setSealingLines] = useState<string[]>([]);
  const [sealingStep, setSealingStep] = useState(0);

  const sealingI18n = {
    zh: {
      lines: [
        `正在封存本轮审计记录……`,
        `正在生成行为倾向摘要……`,
        `正在注销低权限审核账户……`,
        `正在清除临时记忆缓存……`,
        `正在等待下一位测试人员接入……`
      ],
      progress: "COMMITTAL SECURE OPERATION IN PROGRESS...",
      title: "BWR_SYSTEM_SEALING // 记录安全封存程序",
      destroySession: "DESTROYING SESSION",
      warnTitle: "BWR CONFIDENTIALITY NOTICE / 保密警告",
      para1: "你已完成本轮愿望裁定测试。所有选择、犹豫、拒绝与修定行为，均已写入局内长期档案。",
      rule1: "请勿向下一位测试人员透露任何卷宗内容。",
      rule2: "请勿干扰下一位测试人员的自由裁定。",
      rule3: "请勿声称你已经理解愿望管理局的真实目的。",
      violator: "违反者将被视为未通过测试。",
      btnExit: "确认离开终端 / 等待下一位测试人员"
    },
    en: {
      lines: [
        `Sealing current audit record...`,
        `Generating behavioral tendency summary...`,
        `Revoking low-clearance audit account...`,
        `Clearing temporary memory cache...`,
        `Awaiting next candidate access...`
      ],
      progress: "COMMITTAL SECURE OPERATION IN PROGRESS...",
      title: "BWR_SYSTEM_SEALING // Record Security Sealing Procedure",
      destroySession: "DESTROYING SESSION",
      warnTitle: "BWR CONFIDENTIALITY NOTICE / Confidentiality Notice",
      para1: "You have completed this wish adjudication test. All approvals, hesitations, rejections, and modifications have been written into the Bureau’s long-term archive.",
      rule1: "Do not disclose dossier contents to the next candidate.",
      rule2: "Do not interfere with the next candidate’s free judgment.",
      rule3: "Do not claim that you understand the true purpose of the Wish Regulation Bureau.",
      violator: "Violators will be classified as failed candidates.",
      btnExit: "Confirm Terminal Exit / Await Next Candidate"
    },
    ko: {
      lines: [
        `현재 심사 기록을 봉인하는 중...`,
        `행동 성향 요약을 생성하는 중...`,
        `저권한 심사 계정을 해제하는 중...`,
        `임시 기억 캐시를 삭제하는 중...`,
        `다음 테스트 인원의 접속을 기다리는 중...`
      ],
      progress: "COMMITTAL SECURE OPERATION IN PROGRESS...",
      title: "BWR_SYSTEM_SEALING // 기록 보안 봉인 절차",
      destroySession: "DESTROYING SESSION",
      warnTitle: "BWR CONFIDENTIALITY NOTICE / 기밀 경고",
      para1: "이번 소원 판정 테스트가 완료되었습니다. 당신의 승인, 망설임, 기각, 수정 기록은 모두 관리국 장기 보관소에 저장되었습니다.",
      rule1: "다음 테스트 인원에게 문서 내용을 누설하지 마십시오.",
      rule2: "다음 테스트 인원의 자유로운 판단을 방해하지 마십시오.",
      rule3: "소원관리국의 진짜 목적을 이해했다고 주장하지 마십시오.",
      violator: "위반자는 테스트 미통과자로 분류됩니다.",
      btnExit: "터미널 종료 확인 / 다음 테스트 인원 대기"
    }
  }[currentLang];

  const lines = sealingI18n.lines;

  useEffect(() => {
    if (!isSealing) {
      setSealingLines([]);
      setSealingStep(0);
      return;
    }

    if (sealingStep < lines.length) {
      const timer = setTimeout(() => {
        setSealingLines(prev => [...prev, lines[sealingStep]]);
        setSealingStep(prev => prev + 1);
        playKeySound('type');
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isSealing, sealingStep, lines]);

  if (!isSealing) return null;

  return (
    <div className="fixed inset-0 bg-[#030304]/98 backdrop-blur-sm z-[200] flex items-center justify-center p-4 sm:p-6 font-mono text-slate-300 select-text overflow-y-auto">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-transparent pointer-events-none z-0" />
      <div className="w-full max-w-2xl bg-[#08080a] border-2 border-brand-red p-5 sm:p-8 space-y-6 shadow-[0_0_40px_rgba(255,75,75,0.25)] flex flex-col rounded-none relative z-10 my-auto scan-line-sweep-purple">
        
        {/* Header Block */}
        <div className="border border-brand-red bg-brand-red/5 px-4 py-3 flex items-center justify-between text-brand-red select-none">
          <span className="font-extrabold flex items-center gap-2 uppercase tracking-widest text-[14px] sm:text-[15px] animate-pulse">
            <AlertOctagon size={18} className="animate-ping" />
            {sealingI18n.title}
          </span>
          <span className="text-xs bg-brand-red text-black px-2 py-0.5 font-bold uppercase tracking-widest">
            {sealingI18n.destroySession}
          </span>
        </div>

        {/* Dynamic Log Feed */}
        <div className="bg-black/85 border border-brand-red/20 p-5 rounded-none min-h-[170px] text-[14px] sm:text-[15px] space-y-2.5 leading-relaxed">
          {sealingLines.map((line, idx) => (
            <div key={idx} className="text-slate-200 flex items-center gap-2 animate-fadeIn font-semibold font-mono">
              <span className="text-brand-red shrink-0 font-black">&gt;&gt;</span>
              <span>{line}</span>
            </div>
          ))}
          {sealingStep < lines.length && (
            <div className="text-brand-red font-bold animate-pulse text-[13px] sm:text-[14px] flex items-center gap-1.5 mt-2 select-none">
              <span className="inline-block w-2.5 h-2.5 bg-brand-red rounded-none animate-ping" />
              <span>{sealingI18n.progress}</span>
            </div>
          )}
        </div>

        {/* Confidential Notice & Exit Button */}
        {sealingStep >= lines.length && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* BWR CONFIDENTIALITY NOTICE panel */}
            <div className="border-l-4 border-brand-red bg-[#120707] p-5 space-y-4 border-y border-r border-[#ff4b4b]/15 text-left">
              <h4 className="text-[15px] sm:text-[16px] text-brand-red font-black tracking-widest uppercase flex items-center gap-1.5 select-none font-mono">
                <ShieldCheck size={16} />
                {sealingI18n.warnTitle}
              </h4>
              
              <div className="font-sans text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#ffa1a1] space-y-3 font-bold">
                <p>
                  {sealingI18n.para1}
                </p>
                <ul className="list-disc list-inside space-y-1 pl-1 text-slate-300 font-semibold font-mono text-[14px]">
                  <li>{sealingI18n.rule1}</li>
                  <li>{sealingI18n.rule2}</li>
                  <li>{sealingI18n.rule3}</li>
                </ul>
                <p className="text-brand-red font-black border-t border-brand-red/20 pt-2.5">
                  {sealingI18n.violator}
                </p>
              </div>
            </div>

            {/* Exit Action Button */}
            <button
              onClick={() => {
                playKeySound('alarm');
                onConfidentialComplete();
              }}
              className="w-full py-4 bg-brand-red text-white hover:bg-white hover:text-black hover:scale-[1.01] transition-all cursor-pointer text-[15px] sm:text-[16px] font-mono font-black tracking-widest uppercase shadow-[0_0_20px_rgba(255,75,75,0.3)] border-none whitespace-normal break-words h-auto py-3 px-4"
            >
              {sealingI18n.btnExit}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
