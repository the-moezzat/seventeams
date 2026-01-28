import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";

type FormInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

const FormInput = ({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
  className,
}: FormInputProps) => {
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
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder ? getTranslation(placeholder) : ""}
        className={cn(
          "h-12 md:h-14 px-3 md:px-4 rounded-lg md:rounded-xl",
          "bg-gray-100/80 dark:bg-white/5",
          "border border-gray-200/50 dark:border-gray-700/50",
          "text-gray-800 dark:text-white",
          "placeholder:text-gray-400 dark:placeholder:text-gray-500",
          "text-sm font-medium",
          "transition-all duration-300",
          "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50",
          "hover:border-gray-300 dark:hover:border-gray-600",
          disabled && "opacity-60 cursor-not-allowed bg-gray-200 dark:bg-gray-800"
        )}
      />
    </div>
  );
};

export default FormInput;
