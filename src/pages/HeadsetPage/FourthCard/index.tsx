import React from 'react';

import Chemistry from '../../../assets/SelectCourse/SelectSubject/chemistry.svg';
import Physics from '../../../assets/SelectCourse/SelectSubject/physics.svg';
import Item from './item';
import useTranslationStore from '../../../stores/LanguageStore';

const FourthCard = ({ physicsProgres, chemistryProgres }) => {
  const { getTranslation, language } = useTranslationStore();
  
  return (
    <div
      className="
        w-full min-h-[450px]
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        rounded-2xl
        border border-gray-200/50 dark:border-gray-700/30
        py-6 flex flex-col gap-5
      "
      style={{ direction: language === "ar" ? "rtl" : "ltr" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-800 dark:text-white">
          {getTranslation("progressRecord")}
        </h3>
      </div>

      {/* Table Header */}
      <div
        className="
          h-12 bg-gray-100/50 dark:bg-white/5
          w-full flex items-center justify-between
          px-6 text-xs font-semibold
          text-gray-500 dark:text-gray-400
          uppercase tracking-wide
        "
      >
        <span>{getTranslation("experimentName")}</span>
        <div className="flex items-center gap-8">
          <span>{getTranslation("progress")}</span>
          <span>{getTranslation("date")}</span>
        </div>
      </div>

      {/* Progress Items */}
      <div className="flex-1 flex flex-col gap-6 items-center px-6 mt-2">
        <Item
          icon={Chemistry}
          title={getTranslation("chemistry")}
          percentage={chemistryProgres ? chemistryProgres * 100 : 0}
        />
        <Item
          icon={Physics}
          title={getTranslation("physics")}
          percentage={physicsProgres ? physicsProgres * 100 : 0}
        />
      </div>
    </div>
  );
}

export default FourthCard;
