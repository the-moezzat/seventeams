import { Image } from "@nextui-org/react";
import SelectExpriment from "./SelectExpriment";
import useTranslationStore from "@/stores/LanguageStore";
export function Item({
  icon,
  title,
  subject,
  setSelectedItem,
  setSelectedSubject,
  selectedSubject,
}) {
  const { language, getTranslation } = useTranslationStore();

  return (
    <div
      className="
        h-20 px-4 mx-2 w-auto
        flex items-center justify-between
        text-sm font-semibold
        rounded-xl
        bg-gray-50/50 dark:bg-white/5
        hover:bg-gray-100 dark:hover:bg-white/10
        border border-transparent
        hover:border-gray-200/50 dark:hover:border-gray-700/30
        transition-all duration-300
        cursor-pointer
        mb-2
      "
      onClick={() => setSelectedSubject(subject)(subject)}
      style={{ direction: language === "ar" ? "rtl" : "ltr" }}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700/50 dark:to-gray-800/50 flex items-center justify-center p-2">
          <Image src={icon} width={32} height={36} />
        </div>
        <span className="text-gray-800 dark:text-white">{title}</span>
      </div>

      <SelectExpriment
        setSelectItem={setSelectedItem}
        selectedSubject={selectedSubject}
        subject={subject}
        setSelectedSubject={setSelectedSubject}
      />
    </div>
  );
}
