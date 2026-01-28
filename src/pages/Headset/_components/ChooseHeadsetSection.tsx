import React, { useEffect, useState } from "react";
import { Checkbox, cn, Image, Tooltip } from "@nextui-org/react";
import HeadsetImage from "@/assets/Landing/ChooseHeadset/headset.svg";
import useTranslationStore from "@/stores/LanguageStore";

// Search Icon Component
const SearchIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-gray-400"
  >
    <path
      d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 22L20 20"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type Props = {
  setSelectedHeadsets: React.Dispatch<any>;
  selectedHeadsets?: any[];
  setSearchQuery?: React.Dispatch<React.SetStateAction<string>>;
  showConnected?: boolean;
  setShowConnected?: React.Dispatch<React.SetStateAction<boolean>>;
};

const ChooseHeadsetSection = ({
  setSelectedHeadsets,
  selectedHeadsets,
  setSearchQuery,
  showConnected,
  setShowConnected,
}: Props) => {
  const [isTrue, setIsTrue] = useState(false);
  const [connectedLength, setConnectedLength] = useState(0);
  const { language, getTranslation } = useTranslationStore();

  const toggleSelected = () => {
    if (connectedLength === 0) return;
    setIsTrue(!isTrue);
    selectedHeadsets.forEach((device: any, index: number) => {
      if (device.Connected) {
        if (isTrue) {
          setSelectedHeadsets((prev: any) => {
            const newSelectedHeadsets = [...prev];
            newSelectedHeadsets[index] = {
              ...newSelectedHeadsets[index],
              selected: false,
            };
            return newSelectedHeadsets;
          });
        } else {
          setSelectedHeadsets((prev: any) => {
            const newSelectedHeadsets = [...prev];
            newSelectedHeadsets[index] = {
              ...newSelectedHeadsets[index],
              selected: true,
            };
            return newSelectedHeadsets;
          });
        }
      }
    });
  };

  useEffect(() => {
    const selectedDevices = selectedHeadsets.filter(
      (device) => device.selected
    );
    const connectedDevices = selectedHeadsets.filter(
      (device) => device.Connected
    );
    setConnectedLength(connectedDevices.length);
    if (selectedDevices.length === 0) {
      setIsTrue(false);
    }
    if (
      selectedDevices.length === connectedDevices.length &&
      connectedDevices.length !== 0
    ) {
      setIsTrue(true);
    }
    if (selectedDevices.length < connectedDevices.length) {
      setIsTrue(false);
    }
  }, [selectedHeadsets]);

  const handleSearch = (event) =>
    setSearchQuery(event.target.value.toString().toLowerCase());

  const showConnectedDevices = () => {
    localStorage.setItem("showConnected", JSON.stringify(!showConnected));
    setShowConnected(!showConnected);
  };

  return (
    <div
      className="
        w-full
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        rounded-2xl
        border border-gray-200/50 dark:border-gray-700/30
        p-4
        flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between
      "
    >
      {/* Left side - Select all and connected count */}
      <div className="flex flex-wrap flex-col lg:flex-row items-center gap-3">
        {/* Checkbox Section */}
        <Checkbox
          classNames={{
            base: cn(
              "h-12",
              "py-2",
              "px-5",
              "hidden lg:flex",

              "items-center",
              "gap-x-3",
              "bg-gray-100",
              "dark:bg-[#464B52]",
              "text-gray-800",
              "dark:text-white",
              "font-medium",
              "rounded-xl",
              "cursor-pointer",
              "data-[selected=true]:bg-gradient-to-r",
              "data-[selected=true]:from-primary",
              "data-[selected=true]:to-emerald-400",
              "data-[selected=true]:text-white",
              "hover:bg-gray-200",
              "dark:hover:bg-[#555]",
              "transition-all",
              "duration-300",
              "w-full lg:w-auto max-w-auto lg:max-w-fit",
            ),
          }}
          radius="sm"
          onValueChange={toggleSelected}
          isSelected={isTrue}
          color="primary"
        >
          <span
            className={`font-medium ${language === "ar" ? "text-sm" : "text-xs"}`}
          >
            {getTranslation("headset-select")}
          </span>
        </Checkbox>

        {/* Connected Headset Info */}
        <div
          className="
            h-12 py-2 px-5
            flex items-center justify-center
            rounded-xl gap-x-3
            bg-gradient-to-r from-primary to-emerald-400
            shadow-lg shadow-primary/25
            w-full lg:w-auto
          "
        >
          <Image src={HeadsetImage} width={20} height={20} />
          <span
            className={`text-white font-semibold ${language === "ar" ? "text-sm" : "text-xs"}`}
          >
            {connectedLength} {getTranslation("connected-headsets-no")}
          </span>
          <div className="w-[10px] h-[10px] rounded-full bg-[#45FF5F] animate-pulse" />
        </div>

        {/* Show connected filter */}
        {/* <Tooltip
          content={getTranslation("show-connected-headsets")}
          placement="top"
          color="primary"
          offset={4}
        >
          <div
            className="
              h-12 px-4
              flex items-center gap-2
              bg-gray-100 dark:bg-[#464B52]
              rounded-xl
              border border-gray-200/50 dark:border-gray-700/30
              cursor-pointer
              hover:bg-gray-200 dark:hover:bg-[#555]
              transition-all duration-300
            "
          >
            <Checkbox
              color="primary"
              isSelected={showConnected}
              onValueChange={showConnectedDevices}
              size="sm"
            />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300 hidden sm:inline">
              {getTranslation("show-connected-headsets")}
            </span>
          </div>
        </Tooltip> */}
      </div>

      {/* Right side - Search */}
      <div className="flex-1 max-w-md">
        <div
          className="
            relative w-full h-12
            bg-gray-100/80 dark:bg-[#464B52]/80
            rounded-xl
            border border-gray-200/50 dark:border-gray-700/30
            flex items-center gap-3
            px-4
            focus-within:ring-2 focus-within:ring-primary/30
            focus-within:border-primary/50
            transition-all duration-300
          "
        >
          <SearchIcon />
          <input
            className="
              w-full h-full
              bg-transparent
              text-gray-800 dark:text-white
              placeholder:text-gray-400 dark:placeholder:text-gray-500
              text-sm font-medium
              outline-none
            "
            placeholder={getTranslation("search")}
            onChange={handleSearch}
          />
        </div>
      </div>
    </div>
  );
};

export default ChooseHeadsetSection;
