import { useEffect, useState } from "react";
import Select from "react-select";
import { useThemeStore } from "@/stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";
import CustomStyle from "./CustomStyles";

// Grade Icon Component
const GradeIcon = ({ isSelected }: { isSelected: boolean }) => (
  <div
    className={`
      w-9 h-9 rounded-xl flex items-center justify-center
      transition-all duration-300
      ${
        isSelected
          ? "bg-white/20"
          : "bg-gradient-to-br from-primary/20 to-emerald-500/10"
      }
    `}
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.05 2.53L4.03 6.46C2.1 7.72 2.1 10.54 4.03 11.8L10.05 15.73C11.13 16.44 12.91 16.44 13.99 15.73L19.98 11.8C21.9 10.54 21.9 7.73 19.98 6.47L13.99 2.54C12.91 1.82 11.13 1.82 10.05 2.53Z"
        stroke={isSelected ? "white" : "#4F29B5"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.63 13.08L5.62 17.77C5.62 19.04 6.6 20.4 7.8 20.8L10.99 21.86C11.54 22.04 12.45 22.04 13.01 21.86L16.2 20.8C17.4 20.4 18.38 19.04 18.38 17.77V13.13"
        stroke={isSelected ? "white" : "#4F29B5"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.4 15V9"
        stroke={isSelected ? "white" : "#4F29B5"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

// const options = [
//   { value: "High", label: "high_school" },
//   { value: "Middle", label: "middle_school" },
//   { value: "Primary", label: "primary_school" },
// ];

type ChooseGradeProps = {
  selectedLevel: string;
  setSelectedLevel: (level: string) => void;
  emptyCourse?: boolean;
  setEmptyCourse?: (empty: boolean) => void;
  stages: any[];
};

const ChooseGrade = ({
  selectedLevel,
  setSelectedLevel,
  emptyCourse,
  setEmptyCourse,
  stages,
}: ChooseGradeProps) => {
  const { dark } = useThemeStore();
  const { getTranslation } = useTranslationStore();
  const [selectedOption, setSelectedOption] = useState<any>(null);

  useEffect(() => {
    console.log(stages);
  }, [stages]);

  const handleChange = (option: any) => {
    setSelectedOption(option);
    setSelectedLevel(option?.value || "");
  };

  useEffect(() => {
    if (selectedLevel === "") {
      setSelectedOption(null);
    }
  }, [selectedLevel]);

  useEffect(() => {
    if (emptyCourse && setEmptyCourse) {
      setSelectedOption(null);
      setEmptyCourse(false);
    }
  }, [emptyCourse, setEmptyCourse]);

  const customStyles = CustomStyle({ dark, selectedOption });

  return (
    <Select
      options={stages}
      styles={customStyles}
      placeholder={getTranslation("choose_grade")}
      value={selectedOption}
      onChange={handleChange}
      isSearchable={false}
      isClearable
      components={{
        DropdownIndicator: () => (
          <div className="px-2">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`transition-colors duration-300 ${
                selectedOption ? "text-white" : "text-gray-400"
              }`}
            >
              <path
                d="M19.92 8.95L13.4 15.47C12.63 16.24 11.37 16.24 10.6 15.47L4.08 8.95"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        ),
      }}
      formatOptionLabel={(option: any, { context }) => (
        <div className="flex items-center gap-3">
          {/* <GradeIcon isSelected={context === "value" && !!selectedOption} /> */}
          <span className="font-medium">{getTranslation(option.label)}</span>
        </div>
      )}
    />
  );
};

export default ChooseGrade;
