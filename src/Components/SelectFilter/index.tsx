import { useEffect, useState } from "react";
import Select from "react-select";
import { useThemeStore } from "@/stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";
import CustomStyle from "./CustomStyles";

// Class Icon Component


type SelectFilterProps = {
  options: { value: string; label: string }[];
  selectedValue: string;
  //   setSelectedValue: (classValue: string) => void;
  handleReset?: () => void;
  handleSelect?: (option: any) => void;
  translated?: boolean;
  empty?: boolean;
  setEmpty?: (empty: boolean) => void;
  placeholder?: string;
};

const SelectFilter = ({
  options,
  selectedValue,
  //   setSelectedValue,
  handleSelect,
  handleReset,
  translated = true,
  empty,
  setEmpty,
  placeholder,
}: SelectFilterProps) => {
  const { dark } = useThemeStore();
  const { getTranslation } = useTranslationStore();
  const [selectedOption, setSelectedOption] = useState<any>(null);

  const handleChange = (option: any) => {
    setSelectedOption(option);
    handleSelect && handleSelect(option);
    console.log("option", option);
    if (option === null) {
      handleReset && handleReset();
    }
  };

  useEffect(() => {
    if (selectedValue === "") {
      setSelectedOption(null);
    }
  }, [selectedValue]);

  useEffect(() => {
    if (empty && setEmpty) {
      setSelectedOption(null);
      handleReset && handleReset();
      setEmpty(false);
    }
  }, [empty, setEmpty]);

  const customStyles = CustomStyle({ dark, selectedOption });

  return (
    <Select
      options={options}
      styles={customStyles}
      className="w-full lg:w-auto"
      placeholder={placeholder || ""}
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
        ),
      }}
      formatOptionLabel={(option: any, { context }) => (
        <div className="flex items-center gap-3">
          <span className="font-medium">{translated ? getTranslation(option.label) : option.label}</span>
        </div>
      )}
    />
  );
};

export default SelectFilter;
