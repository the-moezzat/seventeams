import { Avatar } from "@nextui-org/react";
import noPic from "@/assets/students/noPic.svg";
import useTranslationStore from "@/stores/LanguageStore";

// Delete Icon
const DeleteIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
  </svg>
);

// Edit Icon
const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
  </svg>
);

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
  onDelete?: (studentId: string, studentName: string) => void;
};

const StudentCard = ({ student, onEdit, onDelete }: studentCardProps) => {
  const { getTranslation } = useTranslationStore();
  const isConnected = !!student.device?.name;

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit && student.studentId) {
      onEdit(student.studentId);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete && student.studentId) {
      onDelete(student.studentId, student.name);
    }
  };

  return (
    <div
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

      {/* Action buttons - appear on hover */}
      <div
        className="
          absolute bottom-0 left-0 right-0
          flex items-center justify-center gap-2
          p-3
          bg-gradient-to-t from-white via-white/95 to-transparent
          dark:from-[#1e2330] dark:via-[#1e2330]/95
          opacity-0 group-hover:opacity-100
          translate-y-2 group-hover:translate-y-0
          transition-all duration-300
        "
      >
        {/* Edit Button */}
        <button
          onClick={handleEdit}
          className="
            px-4 py-2 rounded-lg
            flex items-center justify-center gap-1.5
            bg-gradient-to-r from-primary/10 to-emerald-400/10
            hover:from-primary/20 hover:to-emerald-400/20
            border border-primary/20
            hover:border-primary/40
            text-primary text-xs font-semibold
            transition-all duration-200
            hover:scale-105
          "
          title={getTranslation("edit")}
        >
          <EditIcon />
          <span>{getTranslation("edit")}</span>
        </button>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          className="
            px-4 py-2 rounded-lg
            flex items-center justify-center gap-1.5
            bg-gradient-to-r from-red-500/10 to-red-400/10
            hover:from-red-500/20 hover:to-red-400/20
            border border-red-500/20
            hover:border-red-500/40
            text-red-500 text-xs font-semibold
            transition-all duration-200
            hover:scale-105
          "
          title={getTranslation("delete")}
        >
          <DeleteIcon />
          <span>{getTranslation("delete")}</span>
        </button>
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
