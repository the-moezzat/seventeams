import { useState, useEffect } from "react";
import PageLayout from "../../Components/PageLayout";
import ChooseHeadsetSection from "./_components/ChooseHeadsetSection";
import ChooseCourseSection from "./_components/ChooseCourseSection";
import HeadsetsSection from "./_components/HeadsetsSection";
import useTranslationStore from "../../stores/LanguageStore";

const HeadsetsPage = () => {
  const [selectedHeadsets, setSelectedHeadsets] = useState<any>([]);
  const [searchQuery, setSearchQuery] = useState("" as string);
  const [showConnected, setShowConnected] = useState(false);
  const { getTranslation } = useTranslationStore();

  useEffect(() => {
    const showConnected = JSON.parse(
      localStorage.getItem("showConnected") || "false"
    );
    setShowConnected(showConnected);
  }, []);

  return (
    <PageLayout
      icon="Headset"
      title="sidebar-headset"
      neasted={false}
      info="HeadsetDescription"
    >
      <div className="flex flex-col gap-y-[17px]">
        <ChooseHeadsetSection
          selectedHeadsets={selectedHeadsets}
          setSelectedHeadsets={setSelectedHeadsets}
          setSearchQuery={setSearchQuery}
          showConnected={showConnected}
          setShowConnected={setShowConnected}
        />
        <ChooseCourseSection
          selectedHeadsets={selectedHeadsets}
          setSelectedHeadsets={setSelectedHeadsets}
        />
        <HeadsetsSection
          selectedHeadsets={selectedHeadsets}
          setSelectedHeadsets={setSelectedHeadsets}
          searchQuery={searchQuery}
          showConnected={showConnected}
        />
      </div>
    </PageLayout>
  );
};

export default HeadsetsPage;
