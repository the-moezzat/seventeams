import { useState, useEffect } from "react";
import { Image } from '@nextui-org/react';
import OnlineIcon from '../../assets/Landing/HeadsetCard/online.svg';
import HeadsetImage from '../../assets/headset page/headset.png';
import PingIcon from '../../assets/Landing/HeadsetCard/ping.svg';
import { set, ref } from 'firebase/database';
import db from '../../config/firebase';
import LikeIcon from '../../assets/headset page/like.svg';
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import useTranslationStore from '../../stores/LanguageStore';
import { cn } from "@/lib/utils";

export function FirstCard({ device, deviceState }) {
  const { mac } = useParams<{ mac: string }>();
  const { language, getTranslation } = useTranslationStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [show, setShow] = useState(false);
  const connected = deviceState?.Connected;
  const battery = deviceState?.Battery;

  const batteryLevelClass = (level) => {
    if (!connected) return "bg-[#E8E2E2]";
    return level >= 66 ? "bg-[#2DEC4C]" : level >= 33 ? "bg-[#2DEC4C]" : "bg-[#E8E2E2]";
  };

  const handlePing = () => {
    const deviceQuery = ref(db, `/TuwaiqAcademyDevices/${mac}`);
    set(deviceQuery, { ...device, StudentPing: false });
    if (deviceState.StudentPing) {
      setIsClicked(true);
      setTimeout(() => {
        setIsClicked(false);
        setShow(false);
      }, 1000);
    }
  };

  useEffect(() => {
    if (deviceState.StudentPing) {
      setShow(true);
    } else if (!deviceState.StudentPing && !isClicked) {
      setShow(false);
    }
  }, [deviceState]);

  return (
    <div
      className={cn(
        `w-full min-h-[375px] rounded-2xl
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        border border-gray-200/50 dark:border-gray-700/30
        py-6 px-8 relative flex flex-col
        transition-all duration-300`,
        isClicked
          ? "ring-2 ring-gray-800 dark:ring-gray-300"
          : deviceState.StudentPing && !isHovered && !isClicked
          ? "ring-2 ring-amber-400"
          : isHovered && deviceState.StudentPing && !isClicked && "ring-2 ring-green-400"
      )}
    >
      {/* Connection Status Badge */}
      <div
        className={cn(
          `absolute top-0 px-4 py-2 flex items-center justify-center gap-2 rounded-b-xl
          text-white text-sm font-medium
          transition-all duration-300`,
          device.student.length !== 0
            ? "bg-gradient-to-r from-green-500 to-emerald-400"
            : "bg-gray-400 dark:bg-gray-600",
          language === "ar" ? "right-6" : "left-6"
        )}
      >
        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        <span>
          {device.student.length !== 0
            ? getTranslation("connected")
            : getTranslation("disconnected")}
        </span>
      </div>

      {/* Help/Ping Button - Top Right */}
      <div className="flex flex-row-reverse items-center gap-2 self-end">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center">
          <Image src={OnlineIcon} width={28} height={28} />
        </div>
        {show && (
          <button
            className={cn(
              `px-4 py-2 flex items-center cursor-pointer justify-center gap-2 
              rounded-xl font-semibold text-sm
              transition-all duration-300
              hover:scale-105 active:scale-95`,
              isClicked
                ? "bg-gray-800 text-white"
                : isHovered
                ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-lg shadow-primary/25"
                : "bg-amber-400 text-gray-800"
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handlePing}
          >
            {!isClicked && (
              <img
                src={isHovered ? LikeIcon : PingIcon}
                width={isHovered ? 15 : 10}
                height={isHovered ? 15 : 10}
                className="transition-all duration-300"
              />
            )}
            <span>
              {isClicked
                ? getTranslation("completed")
                : isHovered
                ? getTranslation("repair")
                : getTranslation("help")}
            </span>
          </button>
        )}
      </div>

      {/* Device Info - Centered */}
      <div className="flex flex-col items-center justify-center flex-1 gap-4 mt-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700/50 dark:to-gray-800/50">
          <Image src={HeadsetImage} width={140} height={90} />
        </div>
        <div className="flex flex-col gap-1 items-center text-center">
          <span className="text-xl font-bold text-gray-800 dark:text-white">
            {device.student.length !== 0
              ? device.student[0].name
              : getTranslation("noStudent")}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {device.name}
          </span>
        </div>

        {/* Battery Indicator */}
        <div className="flex flex-col items-center gap-3 mt-4 p-4 rounded-xl bg-gray-50 dark:bg-white/5">
          <div className="flex items-center gap-1">
            {[0, 33, 66].map((level) => (
              <div
                key={level}
                className={cn(
                  "w-8 h-3 rounded-md transition-all duration-300",
                  batteryLevelClass(battery)
                )}
              />
            ))}
          </div>
          <span className="text-lg font-bold text-gray-800 dark:text-white">
            {battery}%
          </span>
        </div>
      </div>
    </div>
  );
}
