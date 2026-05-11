import React, { useState, useEffect } from "react";
import { Button, Image, Tooltip } from "@nextui-org/react";
import OnlineIcon from "../../../../assets/Landing/HeadsetCard/online.svg";
import OfflineIcon from "../../../../assets/Landing/HeadsetCard/wifi-square.svg";
import HeadsetImage from "../../../../assets/Landing/HeadsetCard/headset.png";
import SelectCard from "../../../../assets/Landing/HeadsetCard/select.png";
import StartGif from "../../../../assets/Landing/HeadsetCard/Selected.gif";
import PingIcon from "../../../../assets/Landing/HeadsetCard/ping.svg";
import { useNavigate } from "react-router-dom";
import { set, ref } from "firebase/database";
import db from "../../../../config/firebase";
import useTranslationStore from "../../../../stores/LanguageStore";

type HeadsetProps = {
  index?: number;
  device: {
    name: string;
    macAddress: string;
    StudentPing: false;
    student: { name: string; facilityId: string }[];
    selected: boolean;
    AppStatus: string;
    Battery: number;
    Connected: boolean;
    started: boolean;
    showen: boolean;
    generatedId: string;
  };
  selectedHeadsets: any;
  setSelectedHeadsets: React.Dispatch<any>;
  showConnected?: boolean;
};

const HeadsetCard = ({
  device,
  index,
  selectedHeadsets,
  setSelectedHeadsets,
  showConnected,
}: HeadsetProps) => {
  const { language, getTranslation } = useTranslationStore();
  const [isSelected, setSelected] = useState(selectedHeadsets.selected);
  const navigate = useNavigate();

  useEffect(() => {
    if (device.selected !== isSelected) setSelected(device.selected);
    const startCourse = setTimeout(() => {
      if (device.started) {
        setSelectedHeadsets((prev: any) => {
          const newSelectedHeadsets = [...prev];
          newSelectedHeadsets[index] = {
            ...newSelectedHeadsets[index],
            started: false,
            selected: false,
          };
          return newSelectedHeadsets;
        });
      }
    }, 1360);

    return () => clearInterval(startCourse);
  }, [selectedHeadsets]);

  useEffect(() => {
    if (showConnected && !device.Connected) {
      setSelectedHeadsets((prev: any) => {
        const newSelectedHeadsets = [...prev];
        newSelectedHeadsets[index] = {
          ...newSelectedHeadsets[index],
          showen: false,
        };
        return newSelectedHeadsets;
      });
    } else if (showConnected && device.Connected) {
      setSelectedHeadsets((prev: any) => {
        const newSelectedHeadsets = [...prev];
        newSelectedHeadsets[index] = {
          ...newSelectedHeadsets[index],
          showen: true,
        };
        return newSelectedHeadsets;
      });
    } else if (!showConnected) {
      setSelectedHeadsets((prev: any) => {
        const newSelectedHeadsets = [...prev];
        newSelectedHeadsets[index] = {
          ...newSelectedHeadsets[index],
          showen: true,
        };
        return newSelectedHeadsets;
      });
    }
  }, [showConnected]);

  const toggleSelected = () => {
    setSelected(!isSelected);
    setSelectedHeadsets((prev: any) => {
      const newSelectedHeadsets = [...prev];
      newSelectedHeadsets[index] = {
        ...newSelectedHeadsets[index],
        selected: !isSelected,
      };
      return newSelectedHeadsets;
    });
  };

  const updateStudentPing = () => {
    const deviceQuery = ref(db, `/MarketingDevices/${device.macAddress}`);
    set(deviceQuery, { ...device, StudentPing: false });
  };

  const isConnected = device?.Connected;
  const hasStudent = device.student.length > 0;
  const batteryLevel = device?.Battery || 0;

  // Battery indicator component
  const BatteryIndicator = () => (
    <div className="flex items-center gap-1">
      {[0, 33, 66].map((level, idx) => (
        <div
          key={level}
          className={`
            w-3 h-1.5 rounded-sm transition-colors duration-300
            ${
              isConnected && batteryLevel > level
                ? idx === 0
                  ? "bg-red-400"
                  : idx === 1
                    ? "bg-yellow-400"
                    : "bg-primary"
                : "bg-gray-200 dark:bg-gray-600"
            }
          `}
        />
      ))}
    </div>
  );

  return (
    <div
      className={`
        group relative w-full h-full min-h-[280px]
        bg-white dark:bg-[#1e2330]
        rounded-2xl overflow-hidden
        border-2 transition-all duration-300 ease-out
        ${
          device.selected
            ? "border-primary shadow-lg shadow-primary/20"
            : "border-gray-100 dark:border-gray-800 hover:border-primary/30"
        }
        ${!isConnected && "opacity-60"}
        ${!device?.showen && "hidden"}
        hover:shadow-xl hover:-translate-y-1
      `}
    >
      {/* Top status bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-3 pt-3 z-10">
        {/* Connection icon */}
        <div
          className={`
            w-8 h-8 rounded-lg flex items-center justify-center
            ${isConnected ? "bg-primary/10" : "bg-gray-100 dark:bg-gray-700"}
            transition-colors duration-300
          `}
        >
          <img
            src={isConnected ? OnlineIcon : OfflineIcon}
            className="w-5 h-5"
            alt=""
          />
        </div>

        {/* Ping notification */}
        {device?.StudentPing && (
          <Tooltip
            content={getTranslation("student_help")}
            placement="top"
            className="bg-amber-500 text-white rounded-lg"
            offset={4}
          >
            <button
              className="
                w-8 h-8 bg-amber-500 rounded-lg
                flex items-center justify-center
                animate-pulse hover:animate-none
                hover:bg-amber-600 transition-colors
              "
              onClick={updateStudentPing}
            >
              <img src={PingIcon} alt="" className="w-4 h-4" />
            </button>
          </Tooltip>
        )}
      </div>

      {/* Status ribbon */}
      <div
        className={`
          absolute top-0 left-1/2 -translate-x-1/2
          px-3 py-1.5 rounded-b-lg
          flex items-center gap-2
          transition-all duration-300
          ${
            hasStudent
              ? "bg-gradient-to-r from-primary to-emerald-400"
              : "bg-gray-400 dark:bg-gray-600"
          }
        `}
      >
        <div
          className={`
            w-2 h-2 rounded-full
            ${hasStudent ? "bg-white animate-pulse" : "bg-gray-300"}
          `}
        />
        <span className="text-white text-[10px] font-semibold whitespace-nowrap">
          {hasStudent
            ? getTranslation("connected")
            : getTranslation("not_connected")}
        </span>
      </div>

      {/* Main content - clickable area */}
      <button
        className="w-full h-full pt-12 pb-16 px-4 flex flex-col items-center"
        onClick={() => navigate(`/headsets/${device.macAddress}`)}
        disabled={!hasStudent || !isConnected}
      >
        {/* Headset image */}
        <div
          className={`
            relative mb-3
            transition-transform duration-300
            ${isConnected ? "group-hover:scale-105" : ""}
          `}
        >
          <Image
            src={HeadsetImage}
            className="z-0"
            width={120}
            height={65}
            alt="Headset"
          />
          {/* Glow effect when connected */}
          {isConnected && (
            <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full -z-10" />
          )}
        </div>

        {/* Battery indicator */}
        <BatteryIndicator />

        {/* Student info */}
        <div className="mt-4 flex flex-col items-center gap-1.5">
          <h3
            className={`
              text-sm font-bold text-center line-clamp-1
              transition-colors duration-300
              ${
                hasStudent
                  ? "text-gray-800 dark:text-white group-hover:text-primary"
                  : "text-gray-400"
              }
            `}
          >
            {hasStudent ? device.student[0].name : getTranslation("noone")}
          </h3>
          <span
            className={`
              text-xs font-semibold px-2 py-0.5 rounded-full
              ${
                hasStudent
                  ? "text-primary bg-primary/10"
                  : "text-gray-400 bg-gray-100 dark:bg-gray-700"
              }
            `}
          >
            #{hasStudent ? device.student[0]?.facilityId : "0000"}
          </span>
        </div>
      </button>

      {/* Bottom action bar */}
      <div
        className="
          absolute bottom-0 left-0 right-0
          h-14 px-4
          bg-gray-50/80 dark:bg-gray-900/50
          backdrop-blur-sm
          border-t border-gray-100 dark:border-gray-800
          flex items-center justify-center
        "
      >
        <Button
          className={`
            px-6 h-9 text-sm font-semibold rounded-xl
            transition-all duration-300
            ${
              device.selected
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-gray-800 dark:bg-gray-700 hover:bg-primary text-white"
            }
          `}
          onPress={toggleSelected}
          isDisabled={!isConnected}
        >
          {device.selected
            ? getTranslation("deselect")
            : getTranslation("select")}
        </Button>
      </div>

      {/* Selection indicator */}
      {device.selected && (
        <div className="absolute bottom-0 left-0 pointer-events-none">
          <Image src={SelectCard} alt="" />
        </div>
      )}

      {/* Start animation overlay */}
      {device.started && (
        <div className="absolute inset-0 bg-white/95 dark:bg-[#1e2330]/95 z-50 flex items-center justify-center">
          <img src={StartGif} alt="" className="w-16 h-16" />
        </div>
      )}

      {/* Hover gradient */}
      <div
        className="
          absolute inset-0 opacity-0 group-hover:opacity-100
          bg-gradient-to-t from-primary/5 to-transparent
          pointer-events-none transition-opacity duration-300
        "
      />
    </div>
  );
};

export default HeadsetCard;
