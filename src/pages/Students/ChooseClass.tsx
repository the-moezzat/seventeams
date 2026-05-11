import { useEffect, useState } from "react";
import Select from "react-select";
import { useThemeStore } from "@/stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";
import CustomStyle from "./CustomStyles";

// Class Icon Component
const ClassIcon = ({ isSelected }: { isSelected: boolean }) => (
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
        d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
        stroke={isSelected ? "white" : "#50D766"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 9.75C16.3284 9.75 17 9.07843 17 8.25C17 7.42157 16.3284 6.75 15.5 6.75C14.6716 6.75 14 7.42157 14 8.25C14 9.07843 14.6716 9.75 15.5 9.75Z"
        stroke={isSelected ? "white" : "#50D766"}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 9.75C9.32843 9.75 10 9.07843 10 8.25C10 7.42157 9.32843 6.75 8.5 6.75C7.67157 6.75 7 7.42157 7 8.25C7 9.07843 7.67157 9.75 8.5 9.75Z"
        stroke={isSelected ? "white" : "#50D766"}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.4 13.3H15.6C16.1 13.3 16.5 13.7 16.5 14.2C16.5 16.69 14.49 18.7 12 18.7C9.51 18.7 7.5 16.69 7.5 14.2C7.5 13.7 7.9 13.3 8.4 13.3Z"
        stroke={isSelected ? "white" : "#50D766"}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const options = [
  { value: "first", label: "first_grade" },
  { value: "second", label: "second_grade" },
  { value: "third", label: "third_grade" },
  { value: "fourth", label: "fourth_grade" },
  { value: "fifth", label: "fifth_grade" },
  { value: "sixth", label: "sixth_grade" },
];

type ChooseClassProps = {
  selectedClass: string;
  setSelectedClass: (classValue: string) => void;
  emptyCourse?: boolean;
  setEmptyCourse?: (empty: boolean) => void;
  grades?: any;
};

const ChooseClass = ({
  selectedClass,
  setSelectedClass,
  emptyCourse,
  setEmptyCourse,
  grades,
}: ChooseClassProps) => {
  const { dark } = useThemeStore();
  const { getTranslation } = useTranslationStore();
  const [selectedOption, setSelectedOption] = useState<any>(null);

  const handleChange = (option: any) => {
    setSelectedOption(option);
    setSelectedClass(option?.value || "");
  };

  useEffect(() => {
    if (selectedClass === "") {
      setSelectedOption(null);
    }
  }, [selectedClass]);

  useEffect(() => {
    if (emptyCourse && setEmptyCourse) {
      setSelectedOption(null);
      setEmptyCourse(false);
    }
  }, [emptyCourse, setEmptyCourse]);

  const customStyles = CustomStyle({ dark, selectedOption });

  return (
    <Select
      options={grades}
      styles={customStyles}
      placeholder={getTranslation("choose_class")}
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
          {/* <ClassIcon isSelected={context === "value" && !!selectedOption} /> */}
          <span className="font-medium">{getTranslation(option.label)}</span>
        </div>
      )}
    />
  );
};

export default ChooseClass;
