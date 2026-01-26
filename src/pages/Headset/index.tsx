import { useState, useEffect } from "react";
import ControlCard from "../../Components/ControlCard";
import ChooseHeadsetSection from "./_components/ChooseHeadsetSection";
import ChooseCourseSection from "./_components/ChooseCourseSection";
import HeadsetsSection from "./_components/HeadsetsSection";
import useTranslationStore from "../../stores/LanguageStore";

const HeadsetsPage = () => {
  const [selectedHeadsets, setSelectedHeadsets] = useState<any>([]);
  const [searchQuery, setSearchQuery] = useState("" as string);
  const [showConnected, setShowConnected] = useState(false);
  const { language, getTranslation } = useTranslationStore();

  const isArabic = language === "ar";

  useEffect(() => {
    const showConnected = JSON.parse(
      localStorage.getItem("showConnected") || "false"
    );
    setShowConnected(showConnected);
  }, []);

  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard
        icon="Headset"
        title="sidebar-headset"
        neasted={false}
        info="HeadsetDescription"
      />

      {/* Content area */}
      <div
        className="flex-1 px-6 py-5"
        style={{ direction: isArabic ? "rtl" : "ltr" }}
      >
        {/* Top action bar with search and filters */}
        <ChooseHeadsetSection
          selectedHeadsets={selectedHeadsets}
          setSelectedHeadsets={setSelectedHeadsets}
          setSearchQuery={setSearchQuery}
          showConnected={showConnected}
          setShowConnected={setShowConnected}
        />

        {/* Course selection */}
        <div className="mt-6">
          <ChooseCourseSection
            selectedHeadsets={selectedHeadsets}
            setSelectedHeadsets={setSelectedHeadsets}
          />
        </div>

        {/* Headsets grid */}
        <HeadsetsSection
          selectedHeadsets={selectedHeadsets}
          setSelectedHeadsets={setSelectedHeadsets}
          searchQuery={searchQuery}
          showConnected={showConnected}
        />
      </div>
    </div>
  );
};

export default HeadsetsPage;
