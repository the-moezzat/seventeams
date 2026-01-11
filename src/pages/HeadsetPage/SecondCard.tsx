import React, { useState } from 'react';
import { useThemeStore } from '@/stores/ThemeStore';
import useTranslationStore from '@/stores/LanguageStore';
import StreamIcon from '@/assets/HeadsetProfile/cast.png';
import StreamIconLight from '@/assets/HeadsetProfile/cast-light.png';
import ScreenshotIcon from '@/assets/HeadsetProfile/screenshot.png';
import ScreenshotIconLight from '@/assets/HeadsetProfile/screenshot-light.png';
import RecoardIcon from '@/assets/HeadsetProfile/recoard.png';
import RecoardIconLight from '@/assets/HeadsetProfile/recoard-light.png';
import { Button, Tooltip } from '@nextui-org/react';
import { toast } from 'sonner';

type isImageUploadingAction = {
  type: 'start' | 'end' | 'none'
}

type Props = {
  ipcRenderer: any
  device: any
  dispatchIsImageUpload: React.Dispatch<isImageUploadingAction>
  onOpen: () => void
  isElectron?: boolean
}

const SecondCard = ({ ipcRenderer, device, dispatchIsImageUpload, onOpen, isElectron = false }: Props) => {
  const { getTranslation } = useTranslationStore();
  const { dark } = useThemeStore();
  const [isRecording, setIsRecording] = useState(false);
  const [showRecordingDiv, setShowRecordingDiv] = useState(false);

  const showWebModeWarning = () => {
    toast.warning(getTranslation('desktop_feature_only') || 'This feature is only available in the desktop app');
  };

  const handleStream = () => {
    if (!isElectron || !ipcRenderer) {
      showWebModeWarning();
      return;
    }
    ipcRenderer.send('start-stream');
    console.log('start-streaming');
  };

  const handleScreenShot = () => {
    if (!isElectron || !ipcRenderer) {
      showWebModeWarning();
      return;
    }
    if (device?.student.length !== 0) {
      ipcRenderer.send('screenshot', device.student[0].name, device.student[0].facilityId);
    } else {
      ipcRenderer.send('screenshot', 'none', 'none');
    }
    dispatchIsImageUpload({ type: 'start' });
    onOpen();
  };

  const handleRecord = () => {
    if (!isElectron || !ipcRenderer) {
      showWebModeWarning();
      return;
    }
    setIsRecording(!isRecording);
    if (isRecording) {
      ipcRenderer.send('stop-screenrecord', device.student[0].facilityId);
      console.log('stop-screenrecord');
      setTimeout(() => setShowRecordingDiv(false), 500);
      return;
    }
    ipcRenderer.send('screenrecord', device.student[0].facilityId);
    setTimeout(() => setShowRecordingDiv(true), 10);
  };

  return (
    <div className="h-[182px] flex-1 bg-[#F7F9FC] dark:bg-[#252A33] rounded-lg flex flex-col items-center justify-center px-4 py-4 gap-y-4">
      <div className="text-text-black dark:text-white text-sm font-bold">
        {getTranslation('deviceActions')}
      </div>
      <div className="flex items-center gap-x-4">
        <Tooltip content={!isElectron ? (getTranslation('desktop_feature_only') || 'Desktop app only') : getTranslation('startStreaming')}>
          <Button
            onPress={handleStream}
            className={`w-[100px] h-[100px] flex flex-col items-center justify-center gap-y-2 rounded-lg ${!isElectron ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{
              background: dark ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.02) 100%)' : 'linear-gradient(180deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.20) 100%)',
            }}
          >
            <img src={dark ? StreamIcon : StreamIconLight} alt="stream" className="w-8 h-8" />
            <span className="text-text-black dark:text-white text-xs font-medium">
              {getTranslation('startStreaming')}
            </span>
          </Button>
        </Tooltip>

        <Tooltip content={!isElectron ? (getTranslation('desktop_feature_only') || 'Desktop app only') : getTranslation('screenshot')}>
          <Button
            onPress={handleScreenShot}
            className={`w-[100px] h-[100px] flex flex-col items-center justify-center gap-y-2 rounded-lg ${!isElectron ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{
              background: dark ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.02) 100%)' : 'linear-gradient(180deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.20) 100%)',
            }}
          >
            <img src={dark ? ScreenshotIcon : ScreenshotIconLight} alt="screenshot" className="w-8 h-8" />
            <span className="text-text-black dark:text-white text-xs font-medium">
              {getTranslation('screenshot')}
            </span>
          </Button>
        </Tooltip>

        <Tooltip content={!isElectron ? (getTranslation('desktop_feature_only') || 'Desktop app only') : (isRecording ? getTranslation('recording') : getTranslation('startRecording'))}>
          <Button
            onPress={handleRecord}
            className={`w-[100px] h-[100px] flex flex-col items-center justify-center gap-y-2 rounded-lg relative ${!isElectron ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{
              background: dark ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.02) 100%)' : 'linear-gradient(180deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.20) 100%)',
            }}
          >
            {showRecordingDiv && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            )}
            <img src={dark ? RecoardIcon : RecoardIconLight} alt="record" className="w-8 h-8" />
            <span className="text-text-black dark:text-white text-xs font-medium">
              {isRecording ? getTranslation('recording') : getTranslation('startRecording')}
            </span>
          </Button>
        </Tooltip>
      </div>
    </div>
  );
};

export default SecondCard;
