import { useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { BULK_CREATE_STUDENTS, GET_STUDENTS_PAGINATED } from "@/graphql/students";
import useTranslationStore from "@/stores/LanguageStore";

type ImportStudentsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

// Icons
const UploadIcon = () => (
  <svg
    className="w-12 h-12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
    />
  </svg>
);

const FileIcon = () => (
  <svg
    className="w-8 h-8"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
    />
  </svg>
);

const DownloadIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ImportStudentsModal = ({
  isOpen,
  onClose,
  onSuccess,
}: ImportStudentsModalProps) => {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const [bulkCreateStudents, { loading }] = useMutation(BULK_CREATE_STUDENTS, {
    onCompleted: (data) => {
      const result = data.bulkCreateStudents;
      if (result.successCount > 0) {
        toast.success(
          getTranslation("import_success_message")
            ?.replace("{success}", result.successCount.toString())
            ?.replace("{failed}", result.failedCount.toString()) ||
            `Successfully imported ${result.successCount} students. ${result.failedCount} failed.`
        );
      }
      if (result.failedCount > 0 && result.errors?.length > 0) {
        result.errors.slice(0, 3).forEach((error: string) => {
          toast.error(error);
        });
      }
      handleClose();
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(error.message || getTranslation("import_error") || "Import failed");
    },
  });

  const handleClose = () => {
    setSelectedFile(null);
    setIsDragOver(false);
    onClose();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      validateAndSetFile(file);
    }
  };

  const validateAndSetFile = (file: File) => {
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
    ];
    const validExtensions = [".xlsx", ".xls"];
    const hasValidExtension = validExtensions.some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );

    if (!validTypes.includes(file.type) && !hasValidExtension) {
      toast.error(
        getTranslation("invalid_file_type") ||
          "Please select a valid Excel file (.xlsx or .xls)"
      );
      return;
    }

    setSelectedFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndSetFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDownloadTemplate = useCallback(() => {
    const isArabic = language === "ar";

    // Template headers
    const headers = isArabic
      ? [
          "اسم الطالب",
          "رقم المنشأة",
          "كلمة المرور",
          "معرف المدرسة",
          "معرف المرحلة",
          "معرف الصف",
          "معرف الفصل",
        ]
      : [
          "Student Name",
          "Facility ID",
          "Password",
          "School ID",
          "Stage ID",
          "Grade ID",
          "Section ID",
        ];

    // Example data row
    const exampleRow = isArabic
      ? ["أحمد محمد", "STU001", "password123", "school-id", "stage-id", "grade-id", "section-id"]
      : ["John Doe", "STU001", "password123", "school-id", "stage-id", "grade-id", "section-id"];

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet([headers, exampleRow]);

    // Set column widths
    worksheet["!cols"] = [
      { wch: 25 }, // Student Name
      { wch: 15 }, // Facility ID
      { wch: 15 }, // Password
      { wch: 20 }, // School ID
      { wch: 15 }, // Stage ID
      { wch: 15 }, // Grade ID
      { wch: 15 }, // Section ID
    ];

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      isArabic ? "قالب الطلاب" : "Students Template"
    );

    // Download file
    XLSX.writeFile(workbook, "import_students_template.xlsx");
  }, [language]);

  const handleImport = async () => {
    if (!selectedFile) {
      toast.error(
        getTranslation("please_select_file") || "Please select a file to import"
      );
      return;
    }

    await bulkCreateStudents({
      variables: {
        file: selectedFile,
      },
    });
  };

  if (!isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className={`
          relative w-full max-w-xl
          bg-white dark:bg-[#1a1f2e]
          rounded-3xl shadow-2xl
          overflow-hidden
          animate-in zoom-in-95 fade-in duration-300
        `}
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {/* Header Gradient */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-br from-primary/10 via-emerald-400/5 to-transparent pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className={`
            absolute top-4 z-10 w-10 h-10
            flex items-center justify-center
            rounded-xl bg-gray-100/80 dark:bg-gray-800/80
            text-gray-500 hover:text-gray-700 dark:hover:text-white
            hover:bg-gray-200 dark:hover:bg-gray-700
            transition-all duration-200
            ${isRTL ? "left-4" : "right-4"}
          `}
        >
          <CloseIcon />
        </button>

        {/* Header */}
        <div className="relative px-8 pt-8 pb-4">
          <div className="flex items-center gap-4">
            <div
              className="
                w-14 h-14 rounded-2xl
                bg-gradient-to-br from-blue-500 to-blue-600
                flex items-center justify-center
                shadow-lg shadow-blue-500/30
              "
            >
              <svg
                className="w-7 h-7 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {getTranslation("import_students") || "Import Students"}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {getTranslation("import_students_description") ||
                  "Upload an Excel file to import multiple students"}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 pb-6">
          {/* Download Template Button */}
          <button
            onClick={handleDownloadTemplate}
            className="
              w-full mb-4 py-3 px-4
              flex items-center justify-center gap-2
              bg-gray-50 dark:bg-gray-800/50
              hover:bg-gray-100 dark:hover:bg-gray-800
              border-2 border-dashed border-gray-200 dark:border-gray-700
              rounded-xl
              text-gray-600 dark:text-gray-300
              font-medium text-sm
              transition-all duration-200
            "
          >
            <DownloadIcon />
            {getTranslation("download_template") || "Download Template File"}
          </button>

          {/* Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative p-8 rounded-2xl
              border-2 border-dashed
              transition-all duration-300 cursor-pointer
              ${
                isDragOver
                  ? "border-primary bg-primary/5 dark:bg-primary/10"
                  : selectedFile
                  ? "border-green-400 bg-green-50 dark:bg-green-900/20"
                  : "border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-gray-50 dark:hover:bg-gray-800/50"
              }
            `}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />

            {selectedFile ? (
              <div className="flex flex-col items-center gap-3">
                <div className="text-green-500">
                  <FileIcon />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {selectedFile.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {(selectedFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile();
                  }}
                  className="
                    mt-2 px-4 py-2 rounded-lg
                    bg-red-50 dark:bg-red-900/30
                    text-red-600 dark:text-red-400
                    text-sm font-medium
                    hover:bg-red-100 dark:hover:bg-red-900/50
                    transition-colors duration-200
                  "
                >
                  {getTranslation("remove_file") || "Remove File"}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 text-gray-400">
                <UploadIcon />
                <div className="text-center">
                  <p className="font-semibold text-gray-600 dark:text-gray-300">
                    {getTranslation("drag_drop_file") ||
                      "Drag and drop your Excel file here"}
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                    {getTranslation("or_click_to_browse") || "or click to browse"}
                  </p>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                  {getTranslation("supported_formats") || "Supported formats: .xlsx, .xls"}
                </p>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="mt-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <span className="font-semibold">
                {getTranslation("tip") || "Tip"}:
              </span>{" "}
              {getTranslation("import_tip") ||
                "Download the template file first and fill in the student information, then upload it here."}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`
            relative px-8 py-5
            bg-gray-50/80 dark:bg-[#151923]
            border-t border-gray-100 dark:border-gray-800
            flex gap-3
            ${isRTL ? "flex-row-reverse" : ""}
          `}
        >
          <button
            onClick={handleClose}
            className="
              flex-1 h-12 rounded-xl
              bg-gray-100 dark:bg-gray-800
              text-gray-600 dark:text-gray-300
              font-semibold text-sm
              hover:bg-gray-200 dark:hover:bg-gray-700
              transition-all duration-200
            "
          >
            {getTranslation("cancel") || "Cancel"}
          </button>

          <button
            onClick={handleImport}
            disabled={loading || !selectedFile}
            className="
              flex-1 h-12 rounded-xl
              bg-gradient-to-r from-blue-500 to-blue-600
              text-white font-semibold text-sm
              shadow-lg shadow-blue-500/30
              hover:shadow-xl hover:shadow-blue-500/40
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-200
              disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100
              flex items-center justify-center gap-2
            "
          >
            {loading ? (
              <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
                {getTranslation("import") || "Import"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ImportStudentsModal;
