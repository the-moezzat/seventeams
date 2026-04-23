import React, { useEffect, useState } from "react";
import Select from "react-select";
import { useThemeStore } from "@/stores/ThemeStore.ts";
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

const SelectChapter = (props) => {
  const { dark } = useThemeStore();
  const { language, getTranslation } = useTranslationStore();
  const [selectedOption, setSelectedOption] = useState(props.SelectedChapter);

  const handleChange = (selectedOption) => {
    props.setSelectedExpriemnt(null);
    setSelectedOption(selectedOption);
    props.setSelectedChapter(selectedOption.value);
  };

  useEffect(() => {
    if (props.SelectedChapter == null) setSelectedOption(props.SelectedChapter);
  }, [props.SelectedChapter]);

  const selectedSubjectChapters = props.SelectdSubject
    ? props.options[props.SelectdSubject]?.chapters
    : [];

  const transformedChapters = Object.entries(selectedSubjectChapters).map(
    ([, chapter]: any) => ({
      value: chapter.value,
      label: chapter.name,
    }),
  );

  const customStyles = CustomStyle({ dark, selectedOption });

  return (
    <Select
      className="w-full lg:w-auto"
      options={transformedChapters}
      styles={customStyles}
      placeholder={getTranslation("select_chapter_placeholder")}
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
        <span className="font-medium">{getTranslation(option.label)}</span>
      )}
    />
  );
};

export default SelectChapter;
