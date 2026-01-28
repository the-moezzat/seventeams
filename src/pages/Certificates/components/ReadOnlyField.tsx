import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";

type ReadOnlyFieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  className?: string;
};

const ReadOnlyField = ({
  label,
  value,
  placeholder = "---",
  className,
}: ReadOnlyFieldProps) => {
  const { getTranslation, language } = useTranslationStore();
  const isRTL = language === "ar";

  return (
    <div className={cn("flex flex-col gap-1.5 md:gap-2", className)}>
      <label
        className={cn(
          "text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200",
          isRTL ? "mr-1" : "ml-1"
        )}
      >
        {getTranslation(label)}
      </label>
      <div
        className={cn(
          "h-12 md:h-14 px-3 md:px-4 rounded-lg md:rounded-xl flex items-center",
          "bg-gradient-to-r from-primary/5 to-emerald-500/5",
          "dark:from-primary/10 dark:to-emerald-500/10",
          "border border-primary/20 dark:border-primary/30",
          "text-sm",
          value
            ? "text-gray-800 dark:text-white font-semibold"
            : "text-gray-400 dark:text-gray-500"
        )}
      >
        <span className="truncate">{value || placeholder}</span>
      </div>
    </div>
  );
};

export default ReadOnlyField;
