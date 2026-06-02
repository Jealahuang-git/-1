/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Calendar, FileText, BadgeAlert } from 'lucide-react';
import { ApplicantWish } from '../types';
import { playKeySound } from '../utils/audio';

interface DossierCardProps {
  wish: ApplicantWish;
  isProcessing: boolean;
  currentLang?: 'zh' | 'en' | 'ko';
}

export default function DossierCard({ wish, isProcessing, currentLang = 'zh' }: DossierCardProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  const name = currentLang === 'en' && wish.nameEn ? wish.nameEn :
               currentLang === 'ko' && wish.nameKo ? wish.nameKo :
               wish.name;

  const category = currentLang === 'en' && wish.categoryEn ? wish.categoryEn :
                   currentLang === 'ko' && wish.categoryKo ? wish.categoryKo :
                   wish.category;

  const title = currentLang === 'en' && wish.titleEn ? wish.titleEn :
                currentLang === 'ko' && wish.titleKo ? wish.titleKo :
                wish.title;

  const content = currentLang === 'en' && wish.contentEn ? wish.contentEn :
                  currentLang === 'ko' && wish.contentKo ? wish.contentKo :
                  wish.content;

  const cardI18n = {
    zh: {
      photoLabel: "[ 申请人头像 / ID_PHOTO ]",
      ageLabel: "年龄: ",
      yearsLabel: " 岁",
      tierLabel: " | 级别: AA",
      dossierId: "[ 档案库编号 / DOSSIER_ID ] : ",
      subject: "案由：《",
      subjectEnd: "》",
      rawStream: "RAW_STREAM_EST",
      wishHeader: "愿望描述 / THE WISH CONTENT",
      footerMsg: "正在监听系统操作... 高维安全因果隔离带 [STABLE]"
    },
    en: {
      photoLabel: "[ APPLICANT PHOTO // ID_PHOTO ]",
      ageLabel: "Age: ",
      yearsLabel: " Yrs",
      tierLabel: " | Tier: AA",
      dossierId: "[ REGISTRATION ID // DOSSIER_ID ] : ",
      subject: 'Subject: "',
      subjectEnd: '"',
      rawStream: "RAW_STREAM_EST",
      wishHeader: "THE WISH CONTENT // APPLICANT ADVOCATION",
      footerMsg: "System active... High-security causal isolation barrier [STABLE]"
    },
    ko: {
      photoLabel: "[ 신청인 인물상 // ID_PHOTO ]",
      ageLabel: "나이: ",
      yearsLabel: " 세",
      tierLabel: " | 등급: AA",
      dossierId: "[ 아카이브 고유번호 // DOSSIER_ID ] : ",
      subject: "사건 개요: 《",
      subjectEnd: "》",
      rawStream: "RAW_STREAM_EST",
      wishHeader: "원망 고백 서신 / THE WISH CONTENT",
      footerMsg: "시스템 조정 동향 감시 중... 신성 인간성 평형 장벽 계측기 [STABLE]"
    }
  }[currentLang || 'zh'];

  // Typewriter effect when active wish changes or language changes
  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, [wish.id, currentLang]);

  useEffect(() => {
    if (currentIndex < content.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + content[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
        
        // Random micro audio beeps for realism (every 3 chars to prevent heavy overlapping)
        if (currentIndex % 3 === 0) {
          playKeySound('type');
        }
      }, 25); // Fast typewriter speed
      return () => clearTimeout(timer);
    }
  }, [currentIndex, content, wish.id, currentLang]);

  return (
    <div id={`dossier-${wish.id}`} className="bg-[#0d0d0e] border border-[#222222] rounded-none p-6 md:p-8 relative overflow-hidden transition-all duration-300 flex flex-col md:flex-row gap-6">
      {/* Decorative Stamp for confidential status */}
      <div className="absolute top-4 right-4 z-0 pointer-events-none select-none">
        <div className="w-20 h-20 border border-[#222222] flex flex-col items-center justify-center opacity-25 rotate-12 uppercase text-[#888]">
          <span className="text-[8px] font-mono tracking-widest font-bold">BWR</span>
          <span className="text-[10px] font-mono tracking-widest font-extrabold text-brand-mint">WAITING</span>
          <span className="text-[7px] font-mono tracking-wider">ACTIVE</span>
        </div>
      </div>

      {/* Profile Column */}
      <div className="flex flex-col items-center md:w-1/4 select-none shrink-0 border-b md:border-b-0 md:border-r border-[#222222] pb-6 md:pb-0 md:pr-6 z-10">
        <h4 className="text-[9px] font-mono text-[#555] tracking-widest uppercase mb-3 w-full text-center">
          {cardI18n.photoLabel}
        </h4>
        
        {/* Terminal Avatar simulation using custom matrix hashes of seeds */}
        <div className="w-24 h-24 bg-black border border-[#222222] rounded-none flex flex-wrap p-3 items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[#0d0d0e]/40 pointer-events-none" />
          
          {/* Synthesizing retro pixel matrix representations */}
          <div className="grid grid-cols-4 gap-1 w-14 h-14">
            {Array.from({ length: 16 }).map((_, i) => {
              const active = ((wish.id.charCodeAt(0) + i) * 17) % 3 === 0;
              return (
                <div 
                  key={i} 
                  className={`rounded-none transition-colors duration-200 ${
                    active ? 'bg-brand-mint/90 shadow-[0_0_5px_#00FF9C]' : 'bg-[#1a1a1a]'
                  }`} 
                />
              );
            })}
          </div>
        </div>

        <div className="text-center mt-4 w-full">
          <p className="text-base font-bold tracking-tight text-white flex items-center justify-center gap-1.5 font-sans">
            <User size={14} className="text-brand-mint" />
            {name}
          </p>
          <p className="text-[10px] font-mono text-[#888] mt-1.5 flex items-center justify-center gap-1 uppercase">
            <Calendar size={11} className="text-[#555]" />
            {cardI18n.ageLabel}{wish.age}{cardI18n.yearsLabel}{cardI18n.tierLabel}
          </p>
          <div className="mt-3 px-3 py-1 border border-[#222222] bg-black rounded-none inline-block font-bold">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#888] select-none uppercase">
              {category}
            </span>
          </div>
        </div>
      </div>

      {/* Case Details File Column */}
      <div className="flex flex-col flex-1 justify-between gap-4 z-10">
        <div>
          {/* Header info */}
          <div className="flex justify-between items-center pb-2 border-b border-[#222222] font-mono text-[10px] text-[#555] select-none">
            <span className="flex items-center gap-1">
              <FileText size={11} className="text-[#555]" /> 
              {cardI18n.dossierId}<strong className="text-slate-300 font-bold">{wish.dossierId}</strong>
            </span>
            <span className="text-brand-mint text-[9px] flex items-center gap-1 font-bold">
              <BadgeAlert size={10} className="animate-pulse" /> INTERNAL_AUDIT_SEC
            </span>
          </div>

          <div className="mt-4">
            <span className="text-[10px] font-mono text-[#555] block mb-1">
              [ APPLICANT FILE ]
            </span>
            {/* Wish content title */}
            <h3 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-brand-mint inline-block" />
              {cardI18n.subject}{title}{cardI18n.subjectEnd}
            </h3>
          </div>

          {/* Styled typewriter printing block matching output spec */}
          <div className="mt-4">
            <h4 className="text-[10px] font-mono text-[#555] mb-2 underline decoration-brand-mint underline-offset-4 uppercase">
              {cardI18n.wishHeader}
            </h4>
            
            <div className="bg-[#050505] border border-[#222222] p-5 rounded-none min-h-[140px] text-sm text-[#e0e0e0] leading-relaxed font-mono relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1 select-none opacity-20 text-[8px] font-mono text-brand-mint tracking-wider">
                {cardI18n.rawStream}
              </div>
              
              <p className="whitespace-pre-wrap select-text">
                {displayedText}
                {currentIndex < content.length && (
                  <span className="inline-block w-1.5 h-4 ml-0.5 bg-brand-mint animate-[fade_0.8s_infinite]" />
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Audit footer indicator */}
        <div className="flex items-center gap-2.5 font-mono text-[10px] text-[#555]">
          <span className="w-2 h-2 rounded-none bg-brand-mint animate-pulse shrink-0" />
          <span>{cardI18n.footerMsg}</span>
        </div>
      </div>
    </div>
  );
}
