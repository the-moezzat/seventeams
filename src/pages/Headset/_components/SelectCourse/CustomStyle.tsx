import useTranslationStore from "@/stores/LanguageStore";

type customStylesProps = {
  dark: boolean;
  selectedOption: any;
};

const CustomStyle = ({ dark, selectedOption }: customStylesProps) => {
  const { language } = useTranslationStore();
  const isRTL = language === "ar";

  const customStyles = {
    control: (provided: any, state: any) => ({
      ...provided,
      direction: isRTL ? "rtl" : "ltr",
      backgroundColor: selectedOption
        ? "linear-gradient(135deg, #50D766 0%, #3ABD4C 100%)"
        : dark
          ? "rgba(255, 255, 255, 0.05)"
          : "rgba(255, 255, 255, 0.9)",
      background: selectedOption
        ? "linear-gradient(135deg, #50D766 0%, #3ABD4C 100%)"
        : dark
          ? "rgba(255, 255, 255, 0.05)"
          : "rgba(255, 255, 255, 0.9)",
      backdropFilter: "blur(20px)",
      borderRadius: "12px",
      cursor: "pointer",
      minWidth: "180px",
      border: state.isFocused
        ? "2px solid rgba(80, 215, 102, 0.5)"
        : selectedOption
          ? "2px solid transparent"
          : dark
            ? "1px solid rgba(255, 255, 255, 0.1)"
            : "1px solid rgba(0, 0, 0, 0.1)",
      padding: "4px 8px",
      boxShadow: state.isFocused
        ? "0 0 0 4px rgba(80, 215, 102, 0.15)"
        : selectedOption
          ? "0 4px 15px rgba(80, 215, 102, 0.3)"
          : "0 2px 10px rgba(0, 0, 0, 0.05)",
      transition: "all 0.3s ease",
      "&:hover": {
        borderColor: selectedOption ? "transparent" : "rgba(80, 215, 102, 0.5)",
        boxShadow: selectedOption
          ? "0 6px 20px rgba(80, 215, 102, 0.4)"
          : "0 4px 15px rgba(0, 0, 0, 0.1)",
        transform: "translateY(-1px)",
      },
    }),

    singleValue: (provided: any) => ({
      ...provided,
      color: selectedOption ? "white" : dark ? "#e5e7eb" : "#374151",
      cursor: "pointer",
      display: "flex",
      flexDirection: isRTL ? "row-reverse" : "row",
      alignItems: "center",
      gap: "10px",
      fontSize: "14px",
      fontWeight: "600",
      marginLeft: isRTL ? "0" : "4px",
      marginRight: isRTL ? "4px" : "0",
      whiteSpace: "normal",
      wordBreak: "break-word",
      lineHeight: "1.4",
    }),

    option: (provided: any, state: any) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? "rgba(80, 215, 102, 0.2)"
        : state.isFocused
          ? dark
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(80, 215, 102, 0.1)"
          : "transparent",
      color: state.isSelected ? "#50D766" : dark ? "#e5e7eb" : "#374151",
      display: "flex",
      alignItems: "flex-start",
      padding: "10px 12px",
      cursor: "pointer",
      gap: "12px",
      fontSize: "14px",
      fontWeight: "500",
      borderRadius: "8px",
      margin: "4px 8px",
      width: "calc(100% - 16px)",
      transition: "all 0.2s ease",
      whiteSpace: "normal",
      wordBreak: "break-word",
      lineHeight: "1.4",
      "&:active": {
        backgroundColor: "rgba(80, 215, 102, 0.25)",
      },
    }),

    menu: (provided: any) => ({
      ...provided,
      direction: isRTL ? "rtl" : "ltr",
      minWidth: "220px",
      backgroundColor: dark ? "#1e2330" : "white",
      backdropFilter: "blur(20px)",
      borderRadius: "16px",
      border: dark
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.08)",
      boxShadow: dark
        ? "0 10px 40px rgba(0, 0, 0, 0.5)"
        : "0 10px 40px rgba(0, 0, 0, 0.15)",
      overflow: "hidden",
      zIndex: 9999,
      padding: "8px 0",
      animation: "dropdownFadeIn 0.2s ease",
    }),

    menuPortal: (provided: any) => ({
      ...provided,
      zIndex: 9999,
    }),

    menuList: (provided: any) => ({
      ...provided,
      padding: "4px",
      cursor: "pointer",
      maxHeight: "280px",
      overflowX: "hidden",
      "&::-webkit-scrollbar": {
        width: "6px",
      },
      "&::-webkit-scrollbar-track": {
        background: "transparent",
      },
      "&::-webkit-scrollbar-thumb": {
        background: "#50D766",
        borderRadius: "10px",
      },
    }),

    indicatorSeparator: () => ({
      display: "none",
    }),

    dropdownIndicator: (provided: any, state: any) => ({
      ...provided,
      color: selectedOption ? "white" : dark ? "#9ca3af" : "#6b7280",
      padding: "8px",
      transition: "all 0.3s ease",
      transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : "rotate(0)",
      "&:hover": {
        color: selectedOption ? "white" : "#50D766",
      },
    }),

    placeholder: (provided: any) => ({
      ...provided,
      color: dark ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.4)",
      fontSize: "14px",
      fontWeight: "500",
      marginLeft: isRTL ? "0" : "4px",
      marginRight: isRTL ? "4px" : "0",
    }),

    input: (provided: any) => ({
      ...provided,
      caretColor: "#50D766",
      color: selectedOption ? "white" : dark ? "#e5e7eb" : "#374151",
      fontSize: "14px",
    }),

    clearIndicator: (provided: any) => ({
      ...provided,
      color: selectedOption ? "white" : dark ? "#9ca3af" : "#6b7280",
      padding: "8px",
      cursor: "pointer",
      "&:hover": {
        color: selectedOption ? "white" : "#ef4444",
      },
    }),
  };

  return customStyles;
};

export default CustomStyle;
