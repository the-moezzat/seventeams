import React, { useEffect, useState } from "react";
import { useThemeStore } from "@/stores/ThemeStore.ts";
import Select from "react-select";
import CustomStyle from "../CustomStyle.tsx";
import useTranslationStore from "@/stores/LanguageStore.ts";

// Dropdown Indicator Component
const DropdownIndicator = ({ selectedOption }: { selectedOption: any }) => (
  <div className="px-2">
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-colors duration-300 ${selectedOption ? "text-white" : "text-gray-400"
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

const SelectSubject = (props) => {
  const { dark } = useThemeStore();
  const [selectedOption, setSelectedOption] = useState(props.SelectdSubject);
  const { language, getTranslation } = useTranslationStore();

  const handleChange = (selectedOption) => {
    props.setSelectedChapter(null);
    props.setSelectedExpriemnt(null);
    setSelectedOption(selectedOption);
    props.setSelectedSubject(selectedOption.value);
  };

  useEffect(() => {
    if (props.SelectdSubject == null) setSelectedOption(props.SelectdSubject);
  }, [props.SelectdSubject]);

  const transformedOptions = Object.keys(props.options).map((field) => {
    return {
      value: field,
      label: props.options[field].name,
      image: props.options[field].icon,
    };
  });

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
      options={transformedOptions}
      styles={customStyles}
      placeholder={getTranslation("select_course_placeholder")}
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
        <div className="flex items-center gap-3">
          <img
            src={option.image}
            alt={option.label}
            className="w-8 h-8 rounded-lg object-cover"
          />
          <span className="font-medium">{getTranslation(option.label)}</span>
        </div>
      )}
    />
  );
};

export default SelectSubject;
