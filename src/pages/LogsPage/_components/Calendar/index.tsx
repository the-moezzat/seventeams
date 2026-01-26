import Calendar from "react-calendar";
import "./index.css";
import React, { useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalContent,
  Button,
} from "@nextui-org/react";
import { useThemeStore } from "../../../../stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";

type CalendarComponentProps = {
  isOpen: boolean;
  onClose: () => void;
  dateRange: [Date, Date] | null;
  onDateSelect: (dateRange: [Date, Date] | null) => void;
  onClearFilter: () => void;
};

const CalendarComponent = ({
  isOpen,
  onClose,
  dateRange,
  onDateSelect,
  onClearFilter,
}: CalendarComponentProps) => {
  const { dark } = useThemeStore();
  const { getTranslation } = useTranslationStore();

  // Local state for the calendar selection before confirming
  const [tempDateRange, setTempDateRange] = useState<[Date, Date] | null>(
    dateRange
  );

  // Reset temp state when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setTempDateRange(dateRange);
    }
  }, [isOpen, dateRange]);

  const handleConfirm = () => {
    if (tempDateRange && tempDateRange.length === 2) {
      onDateSelect(tempDateRange);
    }
    onClose();
  };

  const handleClearAll = () => {
    setTempDateRange(null);
    onClearFilter();
    onClose();
  };

  const handleDateChange = (selectedDate: any) => {
    setTempDateRange(selectedDate);
  };

  const tileDisabled = ({ date }: { date: Date }) => {
    // Disable future dates
    return date > new Date();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      classNames={{
        base: "bg-white/95 dark:bg-[#1e2330]/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/30",
        header: "border-b border-gray-200/50 dark:border-gray-700/30",
        body: "py-6",
        footer: "border-t border-gray-200/50 dark:border-gray-700/30",
      }}
    >
      <ModalContent>
        <ModalHeader>
          <div className="w-full text-center text-lg font-bold text-gray-800 dark:text-white">
            {getTranslation("selectPeriod")}
          </div>
        </ModalHeader>

        <ModalBody>
          <Calendar
            selectRange
            onChange={handleDateChange}
            value={tempDateRange}
            tileDisabled={tileDisabled}
          />
        </ModalBody>

        <ModalFooter>
          <div className="flex flex-col gap-y-3 w-full">
            <div className="flex gap-x-4 w-full">
              <Button
                className="
                  w-1/2 h-12
                  bg-gray-100 dark:bg-white/10
                  hover:bg-gray-200 dark:hover:bg-white/20
                  text-gray-800 dark:text-white
                  font-semibold
                  rounded-xl
                  border border-gray-200/50 dark:border-gray-700/30
                  transition-all duration-300
                "
                onPress={onClose}
              >
                {getTranslation("cancel")}
              </Button>
              <Button
                className="
                  w-1/2 h-12
                  bg-gradient-to-r from-primary to-emerald-400
                  hover:from-primary hover:to-primary
                  text-white font-semibold
                  rounded-xl
                  shadow-lg shadow-primary/25
                  transition-all duration-300
                "
                onPress={handleConfirm}
                isDisabled={!tempDateRange || tempDateRange.length !== 2}
              >
                {getTranslation("confirm")}
              </Button>
            </div>
            <Button
              className="
                w-full h-12
                bg-gray-800 dark:bg-white/10
                hover:bg-gray-900 dark:hover:bg-white/20
                text-white
                font-semibold
                rounded-xl
                transition-all duration-300
              "
              onPress={handleClearAll}
            >
              {getTranslation("all")}
            </Button>
          </div>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CalendarComponent;