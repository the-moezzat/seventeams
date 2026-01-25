import React from 'react';
import { Image } from '@nextui-org/react';
import useTranslationStore from '../../../stores/LanguageStore';

type Props = {
  icon: string;
  title: string;
  percentage: number;
};

const Item = ({ icon, title, percentage }: Props) => {
  const { getTranslation, language } = useTranslationStore();

  const getProgressColor = () => {
    if (percentage >= 0 && percentage <= 23) return 'from-red-500 to-red-400';
    if (percentage >= 24 && percentage <= 49) return 'from-amber-500 to-amber-400';
    if (percentage >= 50 && percentage <= 99) return 'from-blue-500 to-blue-400';
    if (percentage === 100) return 'from-green-500 to-emerald-400';
    return 'from-gray-300 to-gray-200';
  };

  const getBadgeStyles = () => {
    if (percentage >= 0 && percentage <= 23) return 'border-red-500 text-red-500 bg-red-500/10';
    if (percentage >= 24 && percentage <= 49) return 'border-amber-500 text-amber-500 bg-amber-500/10';
    if (percentage >= 50 && percentage <= 99) return 'border-blue-500 text-blue-500 bg-blue-500/10';
    if (percentage === 100) return 'border-green-500 text-green-500 bg-green-500/10';
    return 'border-gray-400 text-gray-400 bg-gray-400/10';
  };

  return (
    <div
      className="
        w-full p-4 rounded-xl
        bg-gray-50/50 dark:bg-white/5
        border border-gray-200/50 dark:border-gray-700/30
        hover:bg-gray-100/50 dark:hover:bg-white/10
        transition-all duration-300
      "
      style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700/50 dark:to-gray-800/50 flex items-center justify-center p-2">
          <Image src={icon} width={32} height={32} />
        </div>

        {/* Title and Progress Bar */}
        <div className="flex-1 flex flex-col gap-2">
          <span className="font-semibold text-gray-800 dark:text-white text-sm">{title}</span>
          <div className="w-full h-2 relative bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`absolute h-full left-0 bg-gradient-to-r ${getProgressColor()} rounded-full transition-all duration-500`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>

        {/* Percentage Badge */}
        <div className="flex items-center gap-3">
          <span
            className={`
              px-3 py-1 rounded-lg border
              text-xs font-bold
              flex items-center justify-center
              ${getBadgeStyles()}
            `}
          >
            {Math.floor(percentage)}%
          </span>
          <span className="text-gray-500 dark:text-gray-400 text-xs font-medium hidden sm:block">
            {getTranslation('dateFormat')}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Item;
