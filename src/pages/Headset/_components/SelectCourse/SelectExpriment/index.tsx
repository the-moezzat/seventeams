import { useEffect, useState } from "react";
import Select from "react-select";
import { useThemeStore } from "@/stores/ThemeStore";
import CustomStyle from "../CustomStyle";
import useTranslationStore from "@/stores/LanguageStore";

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
      <title>Open menu</title>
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

const SelectExpirment = (props) => {
  const [selectedOption, setSelectedOption] = useState(props.SelectedExpirment);
  const { dark } = useThemeStore();
  const { getTranslation } = useTranslationStore();

  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
    props.setSelectedExpriemnt({
      name: selectedOption.name,
      value: selectedOption.value,
      icon: selectedOption.icon,
      title: selectedOption.title,
      packageName: selectedOption.packageName,
    });
  };

  useEffect(() => {
    if (props.SelectedExpirment == null)
      setSelectedOption(props.SelectedExpirment);
  }, [props.SelectedExpirment]);

  const selectedSubjectChapters = props.SelectedChapter
    ? props.options[props.SelectdSubject]?.chapters[props.SelectedChapter]
        ?.expermients
    : [];

  const allExperiments = Object.values(selectedSubjectChapters).flatMap(
    (expermient: any) => {
      return {
        value: expermient.value,
        name: expermient.name,
        icon: expermient.icon,
        title: expermient.title,
        packageName: expermient.packageName,
      };
    },
  );

  const customStyles = CustomStyle({ dark, selectedOption });

  return (
    <Select
      className="w-full lg:w-auto"
      options={allExperiments}
      styles={customStyles}
      placeholder={getTranslation("select_expirment_placeholder")}
      value={selectedOption}
      onChange={handleChange}
      isSearchable={true}
      filterOption={(option, inputValue) => {
        const translatedLabel = getTranslation(option.data.name);
        return translatedLabel.toLowerCase().includes(inputValue.toLowerCase());
      }}
      menuPortalTarget={document.body}
      components={{
        DropdownIndicator: () => (
          <DropdownIndicator selectedOption={selectedOption} />
        ),
      }}
      formatOptionLabel={(option: any) => (
        <div className="flex items-center gap-3">
          {option.icon ? (
            <img
              src={option.icon}
              alt={getTranslation(option.name)}
              className="w-8 h-8 shrink-0 rounded-lg object-cover"
            />
          ) : null}
          <span className="font-medium whitespace-normal break-words">
            {getTranslation(option.name)}
          </span>
        </div>
      )}
    />
  );
};

export default SelectExpirment;
