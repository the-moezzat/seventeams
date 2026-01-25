import { Item } from "./item";
import { useState } from "react";
import Chemistry from "../../../assets/SelectCourse/SelectSubject/chemistry.svg";
import Physics from "../../../assets/SelectCourse/SelectSubject/physics.svg";
import SelectedCourse from "./SelectedCourse";
import useTranslationStore from "../../../stores/LanguageStore";

const ThridCard = () => {
  const { getTranslation, language } = useTranslationStore();
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  return (
    <div className="relative w-full">
      <div
        className="
          w-full min-h-[450px]
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-2xl
          border border-gray-200/50 dark:border-gray-700/30
          py-6 flex flex-col gap-5
          text-gray-800 dark:text-white
        "
        style={{ direction: language === "ar" ? "rtl" : "ltr" }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-lg font-bold">
            {getTranslation("courseCurriculums")}
          </h3>
        </div>

        {/* Table Header */}
        <div className="flex flex-col gap-4">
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
            <span>{getTranslation("status")}</span>
          </div>

          {/* Course Items */}
          <div className="flex flex-col w-full px-2">
            <Item
              icon={Chemistry}
              title={getTranslation("chemistry")}
              setSelectedItem={setSelectedItem}
              subject="chemistry"
              setSelectedSubject={setSelectedSubject}
              selectedSubject={selectedSubject}
            />
            <Item
              icon={Physics}
              title={getTranslation("physics")}
              setSelectedItem={setSelectedItem}
              subject="physics"
              setSelectedSubject={setSelectedSubject}
              selectedSubject={selectedSubject}
            />
          </div>
        </div>
      </div>

      {/* Selected Course Overlay */}
      {selectedItem && (
        <div className="absolute inset-0 z-10">
          <SelectedCourse
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
          />
        </div>
      )}
    </div>
  );
};

export default ThridCard;
