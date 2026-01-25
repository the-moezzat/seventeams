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
    <div
      className="
        w-full min-h-[375px]
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        rounded-2xl
        border border-gray-200/50 dark:border-gray-700/30
        flex flex-col items-center justify-center
        p-6 gap-6
      "
    >
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-800 dark:text-white">
          {getTranslation('deviceActions')}
        </h3>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Tooltip content={!isElectron ? (getTranslation('desktop_feature_only') || 'Desktop app only') : getTranslation('startStreaming')}>
          <Button
            onPress={handleStream}
            className={`
              w-28 h-28 flex flex-col items-center justify-center gap-3
              rounded-2xl
              bg-gradient-to-br from-gray-100 to-gray-50
              dark:from-gray-700/50 dark:to-gray-800/50
              border border-gray-200/50 dark:border-gray-700/50
              hover:border-primary/30
              hover:shadow-lg hover:shadow-primary/10
              hover:scale-105 active:scale-95
              transition-all duration-300
              ${!isElectron ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-400/10 flex items-center justify-center">
              <img src={dark ? StreamIcon : StreamIconLight} alt="stream" className="w-6 h-6" />
            </div>
            <span className="text-gray-700 dark:text-gray-300 text-xs font-semibold text-center">
              {getTranslation('startStreaming')}
            </span>
          </Button>
        </Tooltip>

        <Tooltip content={!isElectron ? (getTranslation('desktop_feature_only') || 'Desktop app only') : getTranslation('screenshot')}>
          <Button
            onPress={handleScreenShot}
            className={`
              w-28 h-28 flex flex-col items-center justify-center gap-3
              rounded-2xl
              bg-gradient-to-br from-gray-100 to-gray-50
              dark:from-gray-700/50 dark:to-gray-800/50
              border border-gray-200/50 dark:border-gray-700/50
              hover:border-primary/30
              hover:shadow-lg hover:shadow-primary/10
              hover:scale-105 active:scale-95
              transition-all duration-300
              ${!isElectron ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-400/10 flex items-center justify-center">
              <img src={dark ? ScreenshotIcon : ScreenshotIconLight} alt="screenshot" className="w-6 h-6" />
            </div>
            <span className="text-gray-700 dark:text-gray-300 text-xs font-semibold text-center">
              {getTranslation('screenshot')}
            </span>
          </Button>
        </Tooltip>

        <Tooltip content={!isElectron ? (getTranslation('desktop_feature_only') || 'Desktop app only') : (isRecording ? getTranslation('recording') : getTranslation('startRecording'))}>
          <Button
            onPress={handleRecord}
            className={`
              w-28 h-28 flex flex-col items-center justify-center gap-3
              rounded-2xl relative
              bg-gradient-to-br from-gray-100 to-gray-50
              dark:from-gray-700/50 dark:to-gray-800/50
              border border-gray-200/50 dark:border-gray-700/50
              hover:border-red-500/30
              hover:shadow-lg hover:shadow-red-500/10
              hover:scale-105 active:scale-95
              transition-all duration-300
              ${!isElectron ? 'opacity-50 cursor-not-allowed' : ''}
              ${isRecording ? 'ring-2 ring-red-500' : ''}
            `}
          >
            {showRecordingDiv && (
              <div className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50" />
            )}
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isRecording ? 'bg-red-500/20' : 'bg-gradient-to-br from-red-500/20 to-red-400/10'}`}>
              <img src={dark ? RecoardIcon : RecoardIconLight} alt="record" className="w-6 h-6" />
            </div>
            <span className="text-gray-700 dark:text-gray-300 text-xs font-semibold text-center">
              {isRecording ? getTranslation('recording') : getTranslation('startRecording')}
            </span>
          </Button>
        </Tooltip>
      </div>

      {/* Desktop App Note */}
      {!isElectron && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-medium">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{getTranslation('desktop_feature_only') || 'These features require the desktop app'}</span>
        </div>
      )}
    </div>
  );
};

export default SecondCard;
