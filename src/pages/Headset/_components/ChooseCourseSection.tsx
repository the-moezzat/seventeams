import SelectSubject from "./SelectCourse/SelectSubject";
import SelectChapter from "./SelectCourse/SelectChapter";
import SelectExpirment from "./SelectCourse/SelectExpriment";
import SelectHowToStart from "./SelectCourse/SelectHowToOpen";
import { Button } from "@nextui-org/react";
import { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATELOG, GETLOGS } from "@/graphql/LogsQuery";
import options from "./SelectCourse/options";
import db from "@/config/firebase";
import { ref, update } from "firebase/database";
import useTranslationStore from "@/stores/LanguageStore";
import { PACKAGE_SCIENCE_EXPERIMENTS } from "@/data/expermients";

const NON_CURRICULUM_SUBJECT = "non_curriculum";
/** VR app mode when user skips “how to start” (non-curriculum flow). */
const DEFAULT_NON_CURRICULUM_START_TYPE = "FullCourse";

type ChooseCourseSectionProps = {
  selectedHeadsets: any[];
  setSelectedHeadsets: React.Dispatch<any>;
};

const ChooseCourseSection = ({
  selectedHeadsets,
  setSelectedHeadsets,
}: ChooseCourseSectionProps) => {
  const [
    createLog,
    { loading: loadingCreateLog, error: errorCreateLog, data: dataCreateLog },
  ] = useMutation(CREATELOG, {
    refetchQueries: [{ query: GETLOGS }],
  });
  const { language, getTranslation } = useTranslationStore();

  const [SelectdSubject, setSelectedSubject] = useState(null);
  const [SelectedChapter, setSelectedChapter] = useState(null);
  const [SelectedExpirment, setSelectedExpriemnt] = useState(null);
  const [SelectedHowToStart, setSelectedHowToStart] = useState(null);
  const [key, setKey] = useState(0);

  const handelOpenCourse = () => {
    selectedHeadsets.forEach((headset) => {
      if (headset.selected) {
        handelStartCourse(headset.macAddress);
        setSelectedHeadsets((prev: any) => {
          const newSelectedHeadsets = [...prev];
          newSelectedHeadsets[headset.index] = {
            ...newSelectedHeadsets[headset.index],
            started: true,
          };
          return newSelectedHeadsets;
        });
        setSelectedExpriemnt(null);
        setSelectedChapter(null);
        setSelectedSubject(null);
        setSelectedHowToStart(null);
        setKey(key + 1);
      }
    });
  };

  const handelStartCourse = async (macAddress) => {
    const deviceQuery = ref(db, `/MarketingDevices/${macAddress}`);
    const startType =
      SelectdSubject === NON_CURRICULUM_SUBJECT
        ? DEFAULT_NON_CURRICULUM_START_TYPE
        : SelectedHowToStart;
    try {
      update(deviceQuery, {
        "Control-App": {
          Course: SelectedExpirment.packageName ?? PACKAGE_SCIENCE_EXPERIMENTS,
          ExperimentId: SelectedExpirment.value,
          ExperimentName: SelectedExpirment.title,
          Type: startType,
          Command: "Open",
        },
      });
      await createLog({
        variables: {
          data: {
            action: `Start ${startType} ${SelectedExpirment.title} on device number ${macAddress}`,
          },
        },
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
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
        flex flex-wrap items-center gap-4
      "
      style={{ direction: language === "ar" ? "rtl" : "ltr" }}
      key={key}
    >
      <SelectSubject
        options={options}
        SelectdSubject={SelectdSubject}
        setSelectedSubject={setSelectedSubject}
        setSelectedChapter={setSelectedChapter}
        setSelectedExpriemnt={setSelectedExpriemnt}
      />
      {SelectdSubject !== NON_CURRICULUM_SUBJECT && (
        <SelectChapter
          options={options}
          SelectdSubject={SelectdSubject}
          SelectedChapter={SelectedChapter}
          setSelectedChapter={setSelectedChapter}
          setSelectedExpriemnt={setSelectedExpriemnt}
        />
      )}
      <SelectExpirment
        options={options}
        SelectdSubject={SelectdSubject}
        SelectedChapter={SelectedChapter}
        SelectedExpirment={SelectedExpirment}
        setSelectedExpriemnt={setSelectedExpriemnt}
      />
      {SelectdSubject !== NON_CURRICULUM_SUBJECT && (
        <SelectHowToStart
          SelectHowToStart={SelectedHowToStart}
          setSelectedHowToStart={setSelectedHowToStart}
        />
      )}

      <Button
        className="
          w-full lg:w-auto
          h-12 px-5 gap-3
          bg-gradient-to-r from-primary to-emerald-400
          hover:from-primary hover:to-primary
          text-white font-semibold
          rounded-xl
          shadow-lg shadow-primary/25
          hover:shadow-xl hover:shadow-primary/30
          transition-all duration-300
          hover:scale-[1.02] active:scale-[0.98]
        "
        onPress={handelOpenCourse}
        isDisabled={
          SelectdSubject === NON_CURRICULUM_SUBJECT
            ? !(SelectdSubject && SelectedExpirment)
            : !(
                SelectdSubject &&
                SelectedChapter &&
                SelectedExpirment &&
                SelectedHowToStart
              )
        }
      >
        {getTranslation("start_experiment")}
      </Button>
    </div>
  );
};

export default ChooseCourseSection;
