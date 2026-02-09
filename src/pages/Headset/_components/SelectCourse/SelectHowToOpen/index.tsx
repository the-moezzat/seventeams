import React, { useEffect, useState } from "react";
import Select from "react-select";
import unSelectedStart from "@/assets/SelectCourse/SelectHowtoStart/unselected.svg";
import SelectedStart from "@/assets/SelectCourse/SelectHowtoStart/selected.svg";
import { useThemeStore } from "@/stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";
import CustomStyle from "../CustomStyle";

const options = [
  {
    value: "FullCourse",
    label: "full_course",
    image: unSelectedStart,
    selected: SelectedStart,
  },
  {
    value: "StartTraining",
    label: "start_training",
    image: unSelectedStart,
    selected: SelectedStart,
  },
  {
    value: "Practical",
    label: "practical_test",
    image: unSelectedStart,
    selected: SelectedStart,
  },
  {
    value: "Theoretical",
    label: "theoretical_test",
    image: unSelectedStart,
    selected: SelectedStart,
  },
];

// Dropdown Indicator Component
const DropdownIndicator = ({ selectedOption }: { selectedOption: any }) => (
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
);

const SelectHowToStart = (props) => {
  const { dark } = useThemeStore();
  const { language, getTranslation } = useTranslationStore();
  const [selectedOption, setSelectedOption] = useState(
    props.SelectedHowToStart,
  );

  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
    props.setSelectedHowToStart(selectedOption.value);
  };

  useEffect(() => {
    if (props.SelectedHowToStart == null) setSelectedOption(null);
  }, [props.SelectedHowToStart]);

  const customStyles = CustomStyle({ dark, selectedOption });

  useEffect(() => {
    if (props.emptyCourse) {
      setSelectedOption(null);
      props.setEmptyCourse(false);
    }
  }, [props.emptyCourse]);

  return (
    <Select
      className="w-full lg:w-auto"
      options={options}
      styles={customStyles}
      placeholder={getTranslation("select_how_to_start")}
      value={selectedOption}
      onChange={handleChange}
      isSearchable={false}
      menuPortalTarget={document.body}
      components={{
        DropdownIndicator: () => (
          <DropdownIndicator selectedOption={selectedOption} />
        ),
      }}
      formatOptionLabel={(option: any) => (
        <div className="flex items-center justify-between w-full gap-3">
          <span className="font-medium line-clamp-1">
            {getTranslation(option.label)}
          </span>
          <img
            src={selectedOption === null ? option.image : option.selected}
            alt={option.label}
            className={`w-6 h-6 ${language === "ar" ? "rotate-180" : ""}`}
          />
        </div>
      )}
    />
  );
};

export default SelectHowToStart;
