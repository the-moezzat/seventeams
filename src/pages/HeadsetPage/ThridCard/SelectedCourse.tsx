import React, { useState } from "react";
import CourseBg from "../../../assets/headset page/course.png";

import { Image, Button } from "@nextui-org/react";
import db from "../../../config/firebase";
import { ref, update } from "firebase/database";
import { useParams } from "react-router-dom";
import { useThemeStore } from "../../../stores/ThemeStore";
import { useMutation } from "@apollo/client";
import { CREATELOG, GETLOGS } from "../../../graphql/LogsQuery";

type SelectedCourseProps = {
  selectedItem: {
    value: string;
    icon: string;
    title: string;
    name: string;
  };
  setSelectedItem: React.Dispatch<any>;
};

const SelectedCourse = ({
  selectedItem,
  setSelectedItem,
}: SelectedCourseProps) => {
  const [
    createLog,
    { loading: loadingCreateLog, error: errorCreateLog, data: dataCreateLog },
  ] = useMutation(CREATELOG, {
    refetchQueries: [{ query: GETLOGS }],
  });
  const { dark } = useThemeStore();
  const { mac } = useParams<{ mac: string }>();

  const handelStartFullCourse = () => {
    handelOpenCourse("FullCourse");
  };
  const handelStartTraning = () => {
    handelOpenCourse("StartTraining");
  };
  const handelStartPracticalTest = () => {
    handelOpenCourse("Practical");
  };
  const handelStartTheoreticalTest = () => {
    handelOpenCourse("Theoretical");
  };

  const handelOpenCourse = async (type) => {
    const deviceQuery = ref(db, `/TuwaiqAcademyDevices/${mac}`);
    try {
      update(deviceQuery, {
        "Control-App": {
          Course: "com.SevenTeams.ScienceExperiments",
          ExperimentId: selectedItem.value,
          ExperimentName: selectedItem.title,
          Type: type,
          Command: "Open",
        },
      });
      await createLog({
        variables: {
          data: {
            action: `Start ${type} ${selectedItem.name} on device number ${mac}`,
          },
        },
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="selected-course absolute inset-0 z-20 rounded-2xl overflow-hidden">
      {/* Background with blur overlay */}
      <div className="absolute inset-0 bg-white/90 dark:bg-[#1e2330]/95 backdrop-blur-xl" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-6">
        {/* Experiment Icon & Title */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center p-3">
            <Image
              src={selectedItem.icon}
              width={48}
              height={52}
              radius="none"
            />
          </div>
          <span className="text-gray-800 dark:text-white text-xl font-bold text-center">
            {selectedItem.name}
          </span>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 max-w-[340px] gap-3">
          <Button
            className="
              h-14 px-4 rounded-xl font-semibold text-sm
              bg-gradient-to-r from-primary to-emerald-400
              hover:from-primary hover:to-primary
              text-white
              shadow-lg shadow-primary/25
              hover:shadow-xl hover:shadow-primary/30
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-300
            "
            onPress={handelStartFullCourse}
          >
            ابدأ التجربه كاملة
          </Button>
          <Button
            className="
              h-14 px-4 rounded-xl font-semibold text-sm
              bg-gradient-to-r from-primary to-emerald-400
              hover:from-primary hover:to-primary
              text-white
              shadow-lg shadow-primary/25
              hover:shadow-xl hover:shadow-primary/30
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-300
            "
            onPress={handelStartTraning}
          >
            ابدأ الشرح النظري
          </Button>
          <Button
            className="
              h-14 px-4 rounded-xl font-semibold text-sm
              bg-gradient-to-r from-primary to-emerald-400
              hover:from-primary hover:to-primary
              text-white
              shadow-lg shadow-primary/25
              hover:shadow-xl hover:shadow-primary/30
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-300
            "
            onPress={handelStartPracticalTest}
          >
            ابدأ الاختبار العملي
          </Button>
          <Button
            className="
              h-14 px-4 rounded-xl font-semibold text-sm
              bg-gradient-to-r from-primary to-emerald-400
              hover:from-primary hover:to-primary
              text-white
              shadow-lg shadow-primary/25
              hover:shadow-xl hover:shadow-primary/30
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-300
            "
            onPress={handelStartTheoreticalTest}
          >
            ابدأ الأختيار النظري
          </Button>
        </div>

        {/* Cancel Button */}
        <Button
          className="
            h-12 px-8 rounded-xl font-semibold text-sm
            bg-red-500/10 hover:bg-red-500/20
            text-red-500
            border border-red-500/30
            hover:scale-[1.02] active:scale-[0.98]
            transition-all duration-300
          "
          onPress={() => setSelectedItem(null)}
        >
          الغاء
        </Button>
      </div>
    </div>
  );
};

export default SelectedCourse;
