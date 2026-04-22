import { useEffect, useState, useReducer } from "react";
import { FirstCard } from "./FirstCard";
import ControlCard from "../../Components/ControlCard";
import SecondCard from "./SecondCard";
import ThridCard from "./ThridCard";
import FourthCard from "./FourthCard";
import { useParams, useNavigate } from "react-router-dom";
import { GetDevice } from "../../graphql/devices";
import { useQuery } from "@apollo/client";
import Loading from "../../Components/Loading";
import db from "../../config/firebase";
import { ref, update, onValue } from "firebase/database";
import { toast } from "sonner";
import UploadMoadl from "./_components/UploadModal";
import { useDisclosure } from "@nextui-org/react";
import UploadVideoModal from "./_components/UploadVideoModal";
import useTranslationStore from "@/stores/LanguageStore";
import { chemistryOptions, physicsOptions } from "../../data/expermients";

type isImageUploadingState = {
  isImageUploading: boolean | null;
};
type isImageUploadingAction = {
  type: "start" | "end" | "none";
};

const dispacth = (
  state: isImageUploadingState,
  action: isImageUploadingAction,
) => {
  switch (action.type) {
    case "start":
      return true;
    case "end":
      return false;
    case "none":
      return null;
    default:
      return state;
  }
};

// Check if we're in an Electron environment
const isElectron = typeof (window as any).ipcRenderer !== "undefined";

const HeadsetPage = () => {
  const { mac } = useParams<{ mac: string }>();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [deviceState, setDeviceState] = useState({});
  const [chemistryProgres, setChemistryProgres] = useState(0);
  const [physicsProgres, setPhysicsProgress] = useState(0);
  const [uploadImagePath, setUploadPath] = useState();

  const { language, getTranslation } = useTranslationStore();

  const [isImageUploading, dispatchIsImageUpload] = useReducer(dispacth, {
    isImageUploading: null,
  });

  const {
    isOpen: isOpenImage,
    onOpen: onOpenImage,
    onOpenChange: onOpenChangeImage,
  } = useDisclosure();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  // Only access ipcRenderer if in Electron environment
  const ipcRenderer = isElectron ? (window as any).ipcRenderer : null;

  const {
    data: device,
    loading,
    error,
  } = useQuery(GetDevice, {
    variables: { macAddress: mac },
    fetchPolicy: "no-cache",
  });

  useEffect(() => {
    const deviceQuery = ref(db, `/TuwaiqAcademyDevices/${mac}`);
    const ipQuery = ref(db, `/TuwaiqAcademyDevices/${mac}/Get-IP`);

    update(deviceQuery, { "Get-IP": "get" });

    const handleDeviceQuery = (snapshot) => {
      const deviceInfo = snapshot.val();
      setDeviceState(deviceInfo);
    };

    const handleIPQuery = (snapshot) => {
      const ipInfo = snapshot.val();
      if (ipInfo !== "get" && ipcRenderer) {
        ipcRenderer.send("connect", ipInfo);
      }
    };

    onValue(deviceQuery, handleDeviceQuery);
    onValue(ipQuery, handleIPQuery);

    // In web mode, don't wait for IPC connection
    if (!isElectron) {
      setIsLoading(false);
      return;
    }

    const connectReplyHandler = (event, arg) => {
      if (arg === "Connected") setIsLoading(false);
    };

    if (ipcRenderer) {
      ipcRenderer.on("connect-reply", connectReplyHandler);
    }

    const timeout = setTimeout(() => {
      if (isLoading) {
        navigate("/headsets");
        toast.error(getTranslation("tryConnectingDirectly"));
        toast.error(getTranslation("connectionFailed"));
      }
    }, 20000); // 20 seconds

    return () => {
      clearTimeout(timeout);
    };
  }, [mac, isLoading]);

  useEffect(() => {
    if (!ipcRenderer) return;

    ipcRenderer.on("screenshot-reply", (event, arg) => {
      console.log(arg + " " + Date.now());
      setUploadPath(arg);
      dispatchIsImageUpload({ type: "end" });
    });
    ipcRenderer.on("stop-screenrecord-reply", (event, arg) => {
      console.log(arg);
      setUploadPath(arg);
      dispatchIsImageUpload({ type: "end" });
      onOpen();
    });
  }, []);

  const getHighestProgress = (data) => {
    const result = {};
    data.forEach((item) => {
      const { exprimentId, progress } = item;
      if (!(exprimentId in result) || progress > result[exprimentId].progress) {
        result[exprimentId] = { exprimentId, progress };
      }
    });
    return Object.values(result);
  };

  if (error) console.log(error.message);

  useEffect(() => {
    let chemistryTotalProgress = 0;
    let physicsTotalProgress = 0;
    if (device && device?.deviceByMac?.student[0]?.studnetExpriment) {
      const highestProgressForEachExperiment = getHighestProgress(
        device.deviceByMac.student[0].studnetExpriment,
      ) as any;
      console.log(device.deviceByMac.student[0].studnetExpriment);
      highestProgressForEachExperiment.forEach((expriment) => {
        if (expriment.exprimentId in physicsOptions) {
          physicsTotalProgress += expriment.progress;
        }
        chemistryTotalProgress += expriment.progress;
      });
      const chemistryTotal = chemistryTotalProgress / chemistryOptions.length;
      const physicsTotal = physicsTotalProgress / physicsOptions.length;
      setChemistryProgres(chemistryTotal);
      setPhysicsProgress(physicsTotal);
    }
  }, [device]);

  console.log(device);

  const isArabic = language === "ar";

  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard
        icon="Headset"
        title="sidebar-headset"
        neasted={true}
        info="HeadsetPageDescription"
      />

      {/* Content area */}
      <div
        className="flex-1 px-6 py-5"
        style={{ direction: isArabic ? "rtl" : "ltr" }}
      >
        {/* Top action bar */}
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
          {/* Header with device info */}
          {/* <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              {getTranslation("device_details")}
            </h2>
            {device?.deviceByMac?.student?.[0]?.name && (
              <span
                className="
                  text-xs font-semibold
                  text-primary
                  bg-primary/10
                  px-3 py-1 rounded-full
                "
              >
                {device.deviceByMac.student[0].name}
              </span>
            )}
          </div> */}
        </div>

        {/* Main content */}
        <div className="mt-6">
          {loading || isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loading />
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {/* Top row - Device info + Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {device && (
                  <FirstCard
                    device={device.deviceByMac}
                    deviceState={deviceState}
                  />
                )}
                <SecondCard
                  ipcRenderer={ipcRenderer}
                  device={device.deviceByMac}
                  dispatchIsImageUpload={dispatchIsImageUpload}
                  onOpen={onOpenImage}
                  isElectron={isElectron}
                />
              </div>

              {/* Bottom row - Courses + Progress */}
              {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ThridCard />
                <FourthCard
                  chemistryProgres={chemistryProgres}
                  physicsProgres={physicsProgres}
                />
              </div> */}
            </div>
          )}
        </div>
      </div>
      <UploadMoadl
        isOpen={isOpenImage}
        onOpenChange={onOpenChangeImage}
        isImageUploading={isImageUploading}
        uploadImagePath={uploadImagePath}
        facilityId={
          device?.deviceByMac?.student
            ? device?.deviceByMac.student[0]?.facilityId
            : undefined
        }
      />
      <UploadVideoModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        isImageUploading={isImageUploading}
        uploadImagePath={uploadImagePath}
        facilityId={
          device?.deviceByMac?.student
            ? device?.deviceByMac.student[0]?.facilityId
            : undefined
        }
      />
    </div>
  );
};

export default HeadsetPage;
