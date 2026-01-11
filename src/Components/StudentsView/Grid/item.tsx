import { Avatar } from "@nextui-org/react";
import noPic from "@/assets/students/noPic.svg";
import useTranslationStore from "@/stores/LanguageStore";

type studentCardProps = {
  student: {
    studentId?: string;
    imageUrl: string;
    name: string;
    facilityId: string;
    device: {
      name: string;
    };
  };
  onEdit?: (studentId: string) => void;
};

const StudentCard = ({ student, onEdit }: studentCardProps) => {
  const { getTranslation } = useTranslationStore();
  const isConnected = !!student.device?.name;

  const handleClick = () => {
    if (onEdit && student.studentId) {
      onEdit(student.studentId);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`
        group relative w-full h-full min-h-[160px]
        bg-white dark:bg-[#1e2330]
        rounded-2xl
        border border-gray-100 dark:border-gray-800
        hover:border-primary/30 dark:hover:border-primary/30
        shadow-sm hover:shadow-lg hover:shadow-primary/5
        transition-all duration-300 ease-out
        hover:-translate-y-1
        overflow-hidden
        cursor-pointer
      `}
    >
      {/* Status indicator - top ribbon */}
      <div
        className={`
          absolute top-0 left-1/2 -translate-x-1/2
          px-3 py-1.5 rounded-b-lg
          flex items-center gap-2
          transition-all duration-300
          ${
            isConnected
              ? "bg-gradient-to-r from-primary to-emerald-400"
              : "bg-gray-400 dark:bg-gray-600"
          }
        `}
      >
        <div
          className={`
            w-2 h-2 rounded-full
            ${isConnected ? "bg-white animate-pulse" : "bg-gray-300"}
          `}
        />
        <span className="text-white text-[10px] font-semibold whitespace-nowrap">
          {isConnected
            ? getTranslation("connected-now")
            : getTranslation("disconnected")}
        </span>
      </div>

      {/* Card content */}
      <div className="flex flex-col items-center justify-center pt-10 pb-5 px-4">
        {/* Avatar with ring */}
        <div
          className={`
            relative
            w-16 h-16 rounded-full
            bg-gradient-to-br from-gray-100 to-gray-50
            dark:from-gray-700 dark:to-gray-800
            flex items-center justify-center
            ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#1e2330]
            transition-all duration-300
            ${
              isConnected
                ? "ring-primary/50 group-hover:ring-primary"
                : "ring-gray-200 dark:ring-gray-600 group-hover:ring-gray-300"
            }
          `}
        >
          {student.imageUrl ? (
            <Avatar
              className="w-full h-full"
              src={`${import.meta.env.VITE_API_URL}${student.imageUrl}`}
              fallback={<img src={noPic} alt="" className="w-8 h-8" />}
            />
          ) : (
            <img src={noPic} alt="" className="w-8 h-8 opacity-50" />
          )}

          {/* Online indicator dot */}
          {isConnected && (
            <div
              className="
                absolute -bottom-0.5 -right-0.5
                w-4 h-4 rounded-full
                bg-primary
                border-2 border-white dark:border-[#1e2330]
                shadow-lg shadow-primary/50
              "
            />
          )}
        </div>

        {/* Student info */}
        <div className="mt-4 flex flex-col items-center gap-1 w-full">
          <h3
            className="
              text-sm font-bold
              text-gray-800 dark:text-white
              line-clamp-1 text-center
              group-hover:text-primary
              transition-colors duration-300
            "
          >
            {student.name}
          </h3>
          <span
            className="
              text-xs font-semibold
              text-primary
              bg-primary/10
              px-2 py-0.5 rounded-full
            "
          >
            #{student.facilityId}
          </span>
        </div>
      </div>

      {/* Hover gradient overlay */}
      <div
        className="
          absolute inset-0 opacity-0 group-hover:opacity-100
          bg-gradient-to-t from-primary/5 to-transparent
          pointer-events-none
          transition-opacity duration-300
        "
      />
    </div>
  );
};

export default StudentCard;
