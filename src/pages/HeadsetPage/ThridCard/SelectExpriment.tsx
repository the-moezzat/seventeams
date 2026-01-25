import { useReducer, useEffect } from "react";
import ArrowIcon from "../../../assets/headset page/arrow.svg";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  Image,
} from "@nextui-org/react";
import { useThemeStore } from "../../../stores/ThemeStore";
import { chemistryOptions, physicsOptions } from "../../../data/expermients";
import useTranslationStore from "../../../stores/LanguageStore";

const reducerDispatch = (state, action) => {
  switch (action.type) {
    case "chemistry":
      return chemistryOptions;
    case "physics":
      return physicsOptions;
    default:
      return state;
  }
};

const SelectExpriment = ({
  setSelectItem,
  selectedSubject,
  setSelectedSubject,
  subject,
}) => {
  const { dark } = useThemeStore();
  const { getTranslation, language } = useTranslationStore();
  const [options, dispatch] = useReducer(reducerDispatch, []);

  useEffect(() => {
    switch (selectedSubject) {
      case "chemistry":
        dispatch({ type: "chemistry" });
        break;
      case "physics":
        dispatch({ type: "physics" });
        break;
      default:
        dispatch({ type: "default" });
        break;
    }
  }, [selectedSubject]);

  return (
    <Dropdown
      classNames={{
        content:
          "bg-white/90 dark:bg-[#1e2330]/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/30 rounded-xl shadow-xl",
      }}
      className="z-10"
    >
      <DropdownTrigger>
        <Button
          className="
            px-4 py-2 gap-2
            bg-gradient-to-r from-primary to-emerald-400
            hover:from-primary hover:to-primary
            text-white font-semibold text-xs
            rounded-xl
            shadow-md shadow-primary/20
            hover:shadow-lg hover:shadow-primary/30
            hover:scale-[1.02] active:scale-[0.98]
            transition-all duration-300
          "
          onClick={() => setSelectedSubject(subject)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <span>{getTranslation("selectExperiment")}</span>
        </Button>
      </DropdownTrigger>

      <DropdownMenu
        aria-label="select-experiment"
        className="max-h-64 overflow-y-auto"
      >
        {options.length !== 0 &&
          options.map((option, index) => (
            <DropdownItem
              key={index}
              className="
                p-3 flex items-center gap-3
                text-gray-700 dark:text-gray-200
                hover:bg-primary/10 dark:hover:bg-primary/20
                rounded-lg
                transition-all duration-200
              "
              startContent={
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700/50 flex items-center justify-center">
                  <Image
                    src={option?.icon}
                    width={20}
                    height={20}
                    radius="none"
                  />
                </div>
              }
              onClick={() => {
                setSelectItem({
                  value: option?.value,
                  icon: option?.icon,
                  name: option?.name,
                  title: option?.title,
                });
              }}
            >
              <span className="font-medium text-sm">{getTranslation(option?.name)}</span>
            </DropdownItem>
          ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default SelectExpriment;
