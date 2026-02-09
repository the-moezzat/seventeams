import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Avatar,
} from "@nextui-org/react";
import { useNavigate } from "react-router-dom";
import noPic from "@/assets/students/noPic.svg";
import EditIcon from "@/assets/settings/vuesax/linear/vuesax/linear/user-edit.svg";
import DarkEditIcon from "@/assets/settings/dark/vuesax/linear/user-edit.svg";
import { useThemeStore } from "@/stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";

// View Icon
const ViewIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

type Student = {
  studentId: string;
  imageUrl: string;
  name: string;
  facilityId: string;
  stage: {
    name: string;
  };
  grade: {
    name: string;
  };
  section: {
    name: string;
  };
  school: {
    name: string;
  };
  device: {
    name: string;
  };
};

// Delete Icon
const DeleteIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
    />
  </svg>
);

type StudentStackProps = {
  students: Student[];
  onEditStudent?: (studentId: string) => void;
  onDeleteStudent?: (studentId: string, studentName: string) => void;
};

const StudentsStackViews = ({
  students,
  onEditStudent,
  onDeleteStudent,
}: StudentStackProps) => {
  const { dark } = useThemeStore();
  const { getTranslation, language } = useTranslationStore();
  const navigate = useNavigate();

  const columns = [
    // { key: "image", label: getTranslation("image") },
    { key: "username", label: getTranslation("username") },
    { key: "access_code", label: getTranslation("access_code") },
    { key: "school", label: getTranslation("school") },
    { key: "stage", label: getTranslation("stage") },
    { key: "grade", label: getTranslation("grade") },
    { key: "section", label: getTranslation("section") },
    { key: "status", label: getTranslation("status") },
    { key: "actions", label: getTranslation("actions") },
  ];

  const handleEdit = (studentId: string) => {
    if (onEditStudent) {
      onEditStudent(studentId);
    }
  };

  const handleDelete = (studentId: string, studentName: string) => {
    if (onDeleteStudent) {
      onDeleteStudent(studentId, studentName);
    }
  };

  // Render mobile card for a student
  const renderMobileCard = (student: Student, index: number) => (
    <div
      key={student.studentId || index}
      className="
        bg-white/50 dark:bg-[#1e2330]/50
        rounded-xl
        border border-gray-200/50 dark:border-gray-700/30
        p-4
        space-y-3
      "
    >
      {/* Header: Name and Access Code */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-gray-800 dark:text-white text-sm font-semibold flex-1">
          {student.name}
        </span>
        <span
          className="
            text-[10px] font-bold
            text-primary
            bg-gradient-to-r from-primary/10 to-emerald-500/10
            px-2 py-1 rounded
            border border-primary/20
            whitespace-nowrap
          "
        >
          #{student.facilityId}
        </span>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-gray-400">{getTranslation("school")}:</span>
          <p className="font-medium text-gray-700 dark:text-gray-200 truncate">
            {student?.school?.name || getTranslation("n_a")}
          </p>
        </div>
        <div>
          <span className="text-gray-400">{getTranslation("stage")}:</span>
          <p className="font-medium text-gray-700 dark:text-gray-200">
            {getTranslation(student?.stage?.name || "n_a")}
          </p>
        </div>
        <div>
          <span className="text-gray-400">{getTranslation("grade")}:</span>
          <p className="font-medium text-gray-700 dark:text-gray-200">
            {getTranslation(student?.grade?.name || "n_a")}
          </p>
        </div>
        <div>
          <span className="text-gray-400">{getTranslation("section")}:</span>
          <p className="font-medium text-gray-700 dark:text-gray-200">
            {student?.section?.name || getTranslation("n_a")}
          </p>
        </div>
      </div>

      {/* Status */}
      <div
        className={`
          inline-flex items-center gap-1.5
          px-2.5 py-1.5 rounded-lg
          text-[10px] font-bold
          ${
            student.device?.name
              ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-sm shadow-primary/25"
              : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
          }
        `}
      >
        <div
          className={`
            w-1.5 h-1.5 rounded-full
            ${student.device?.name ? "bg-white animate-pulse" : "bg-gray-400"}
          `}
        />
        <span>
          {student.device?.name
            ? getTranslation("connected-now")
            : getTranslation("disconnected")}
        </span>
      </div>

      {/* Actions Row */}
      <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-gray-700/50">
        {/* View Button */}
        <button
          onClick={() => navigate(`/students/${student.studentId}`)}
          className="
            h-8 px-3 rounded-lg
            flex items-center justify-center gap-1.5
            bg-gradient-to-br from-primary/10 to-emerald-400/10
            dark:from-primary/20 dark:to-emerald-400/20
            border border-primary/20 dark:border-primary/30
            text-primary text-xs font-medium
            transition-all duration-300
            active:scale-95
          "
        >
          <ViewIcon />
          <span>{getTranslation("view")}</span>
        </button>

        {/* Edit Button */}
        <button
          onClick={() => handleEdit(student.studentId)}
          className="
            h-8 px-3 rounded-lg
            flex items-center justify-center gap-1.5
            bg-gradient-to-br from-primary/10 to-emerald-400/10
            dark:from-primary/20 dark:to-emerald-400/20
            border border-primary/20 dark:border-primary/30
            text-primary text-xs font-medium
            transition-all duration-300
            active:scale-95
          "
        >
          <CiEdit className="text-base" />
          <span>{getTranslation("edit")}</span>
        </button>

        {/* Delete Button */}
        <button
          onClick={() => handleDelete(student.studentId, student.name)}
          className="
            h-8 w-8 rounded-lg
            flex items-center justify-center
            bg-red-500/10
            text-red-500
            transition-all duration-300
            active:scale-95
            ml-auto
          "
        >
          <MdDeleteOutline className="text-base" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Card View */}
      <div
        className="
          md:hidden
          w-full
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-xl
          border border-gray-200/50 dark:border-gray-700/30
          overflow-hidden
          shadow-sm
        "
        style={{ direction: language === "ar" ? "rtl" : "ltr" }}
      >
        {students.length === 0 ? (
          <div className="py-12 text-gray-400 text-center">
            <svg
              className="w-12 h-12 mx-auto mb-3 opacity-40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <p className="text-sm font-medium">
              {getTranslation("no_students") || "No students found"}
            </p>
          </div>
        ) : (
          <div className="p-3 space-y-3">
            {students.map((student, index) => renderMobileCard(student, index))}
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div
        className="
          hidden md:block
          w-full
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-2xl
          border border-gray-200/50 dark:border-gray-700/30
          overflow-hidden
          shadow-sm
        "
      >
        <Table
          isHeaderSticky
          classNames={{
            base: "rounded-none",
            wrapper: "rounded-none bg-transparent shadow-none p-0",
            table: "rounded-none",
            tr: `
              bg-white/50 dark:bg-[#1e2330]/50 
              hover:bg-primary/5 dark:hover:bg-primary/10 
              transition-colors duration-200 
              border-b border-gray-100 dark:border-gray-800
            `,
            thead: "rounded-none",
            th: `
              bg-gradient-to-b from-primary/10 via-primary/5 to-transparent
              dark:from-primary/20 dark:via-primary/10 dark:to-transparent
              font-bold text-xs uppercase tracking-wider
              text-gray-700 dark:text-gray-200
              border-b-2 border-primary/30 dark:border-primary/40
              py-5 text-start
            `,
            sortIcon: "rounded-none",
          }}
          style={{
            direction: language === "ar" ? "rtl" : "ltr",
          }}
        >
          <TableHeader>
            {columns.map((column, index) => (
              <TableColumn
                key={column.key}
                className={`
                  relative
                  ${index === 0 ? "rounded-tl-2xl" : ""}
                  ${index === columns.length - 1 ? "rounded-tr-2xl" : ""}
                `}
              >
                <span className="relative inline-flex items-center justify-center">
                  <span className="relative z-10">{column.label}</span>
                </span>
              </TableColumn>
            ))}
          </TableHeader>

          <TableBody
            emptyContent={
              <div className="py-16 text-gray-400 text-center">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <p className="text-sm font-medium">
                  {getTranslation("no_students") || "No students found"}
                </p>
              </div>
            }
          >
            {students.map((student, index) => (
              <TableRow key={student.studentId || index}>
                {/* Name */}
                <TableCell>
                  <span className="text-gray-800 dark:text-white text-sm font-semibold">
                    {student.name}
                  </span>
                </TableCell>

                {/* Access Code */}
                <TableCell>
                  <div className="flex items-center justify-start">
                    <span
                      className="
                        text-xs font-bold
                        text-primary
                        bg-gradient-to-r from-primary/10 to-emerald-500/10
                        px-3 py-1.5 rounded-lg
                        border border-primary/20
                      "
                    >
                      #{student.facilityId}
                    </span>
                  </div>
                </TableCell>
                {/* School */}
                <TableCell>
                  <div className="flex items-center justify-start">
                    <span>
                      {student?.school?.name || getTranslation("n_a")}
                    </span>
                  </div>
                </TableCell>

                {/* Stage */}
                <TableCell>
                  <div className="flex items-center justify-start">
                    <span>{getTranslation(student?.stage?.name || "n_a")}</span>
                  </div>
                </TableCell>

                {/* Grade */}
                <TableCell>
                  <div className="flex items-center justify-start">
                    <span>{getTranslation(student?.grade?.name || "n_a")}</span>
                  </div>
                </TableCell>

                {/* Section */}
                <TableCell>
                  <div className="flex items-center justify-start">
                    <span>
                      {student?.section?.name || getTranslation("n_a")}
                    </span>
                  </div>
                </TableCell>
                {/* Status */}
                <TableCell>
                  <div className="flex items-center justify-start">
                    <div
                      className={`
                        inline-flex items-center gap-2
                        px-4 py-2 rounded-xl
                        text-xs font-bold
                        transition-all duration-300
                        ${
                          student.device?.name
                            ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-lg shadow-primary/25"
                            : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                        }
                      `}
                    >
                      <div
                        className={`
                          w-2 h-2 rounded-full
                          ${
                            student.device?.name
                              ? "bg-white animate-pulse"
                              : "bg-gray-400"
                          }
                        `}
                      />
                      <span>
                        {student.device?.name
                          ? getTranslation("connected-now")
                          : getTranslation("disconnected")}
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* Actions */}
                <TableCell>
                  <div className="flex items-center justify-start gap-2">
                    {/* View Button */}
                    <button
                      onClick={() => navigate(`/students/${student.studentId}`)}
                      className="
                        w-10 h-10 rounded-xl
                        flex items-center justify-center
                        bg-gradient-to-br from-primary/10 to-emerald-400/10
                        dark:from-primary/20 dark:to-emerald-400/10
                        hover:from-primary/20 hover:to-emerald-400/20
                        dark:hover:from-primary/30 dark:hover:to-emerald-400/20
                        border border-primary/20 dark:border-primary/30
                        hover:border-primary/40
                        transition-all duration-300
                        hover:scale-110 hover:shadow-lg hover:shadow-primary/10
                        group
                        text-primary
                      "
                      title={getTranslation("view")}
                    >
                      <ViewIcon />
                    </button>

                    {/* Edit Button */}
                    <button
                      onClick={() => handleEdit(student.studentId)}
                      className="
                        w-10 h-10 rounded-xl
                        flex items-center justify-center
                        bg-gradient-to-br from-primary/10 to-emerald-400/10
                        dark:from-primary/20 dark:to-emerald-400/10
                        hover:from-primary/20 hover:to-emerald-400/20
                        dark:hover:from-primary/30 dark:hover:to-emerald-400/20
                        border border-primary/20 dark:border-primary/30
                        hover:border-primary/40
                        transition-all duration-300
                        hover:scale-110 hover:shadow-lg hover:shadow-primary/10
                        group
                        text-primary
                      "
                      title={getTranslation("edit")}
                    >
                      <CiEdit className="text-xl" />
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() =>
                        handleDelete(student.studentId, student.name)
                      }
                      className="
                        w-10 h-10 rounded-xl
                        flex items-center justify-center
                        bg-gradient-to-br from-red-500/10 to-red-400/10
                        dark:from-red-500/20 dark:to-red-400/10
                        hover:from-red-500/20 hover:to-red-400/20
                        dark:hover:from-red-500/30 dark:hover:to-red-400/20
                        border border-red-500/20 dark:border-red-500/30
                        hover:border-red-500/40
                        transition-all duration-300
                        hover:scale-110 hover:shadow-lg hover:shadow-red-500/10
                        group
                        text-red-500
                      "
                      title={getTranslation("delete")}
                    >
                      <MdDeleteOutline className="text-lg" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default StudentsStackViews;
