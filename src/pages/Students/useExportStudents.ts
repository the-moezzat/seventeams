import { useState, useCallback } from "react";
import { useApolloClient } from "@apollo/client";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { GET_STUDENTS_PAGINATED } from "@/graphql/students";
import useTranslationStore from "@/stores/LanguageStore";

const EXPORT_PAGE_SIZE = 500;

type Student = {
  studentId: string;
  name: string;
  facilityId: string;
  password?: string;
  classalpha?: string;
  school?: { name: string };
  stage?: { name: string };
  grade?: { name: string };
  section?: { name: string };
};

type ExportFilters = {
  schoolId?: string;
  stageId?: string;
  gradeId?: string;
  search?: string;
};

export const useExportStudents = () => {
  const [loading, setLoading] = useState(false);
  const client = useApolloClient();
  const { getTranslation, language } = useTranslationStore();

  const exportStudents = useCallback(
    async (filters: ExportFilters = {}) => {
      setLoading(true);

      try {
        // Fetch students with pagination (500 at a time)
        let allStudents: Student[] = [];
        let hasMore = true;
        let skip = 0;

        while (hasMore) {
          const { data } = await client.query({
            query: GET_STUDENTS_PAGINATED,
            variables: {
              skip,
              take: EXPORT_PAGE_SIZE,
              search: filters.search || undefined,
              schoolId: filters.schoolId || undefined,
              stageId: filters.stageId || undefined,
              gradeId: filters.gradeId || undefined,
              includeDeleted: false,
            },
            fetchPolicy: "network-only",
          });

          const students = data?.students?.items || [];
          allStudents = [...allStudents, ...students];
          hasMore = data?.students?.hasMore || false;
          skip += EXPORT_PAGE_SIZE;

          // Safety limit to prevent infinite loops
          if (skip > 10000) {
            hasMore = false;
          }
        }

        if (allStudents.length === 0) {
          toast.warning(
            getTranslation("no_students_to_export") || "No students found to export"
          );
          setLoading(false);
          return;
        }

        // Prepare data for Excel
        const isArabic = language === "ar";
        const headers = isArabic
          ? [
              "رقم الطالب",
              "اسم الطالب",
              "رقم المنشأة",
              "المدرسة",
              "المرحلة",
              "الصف",
              "الفصل",
            ]
          : [
              "Student ID",
              "Student Name",
              "Facility ID",
              "School",
              "Stage",
              "Grade",
              "Section",
            ];

        const rows = allStudents.map((student) => [
          student.studentId,
          student.name,
          student.facilityId || "",
          student.school?.name || "",
          student.stage?.name || "",
          student.grade?.name || "",
          student.section?.name || "",
        ]);

        // Create workbook and worksheet
        const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);

        // Set column widths
        worksheet["!cols"] = [
          { wch: 15 }, // Student ID
          { wch: 25 }, // Student Name
          { wch: 15 }, // Facility ID
          { wch: 20 }, // School
          { wch: 15 }, // Stage
          { wch: 15 }, // Grade
          { wch: 15 }, // Section
        ];

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(
          workbook,
          worksheet,
          isArabic ? "الطلاب" : "Students"
        );

        // Generate filename with timestamp
        const timestamp = new Date().toISOString().split("T")[0];
        const filename = `students_export_${timestamp}.xlsx`;

        // Download file
        XLSX.writeFile(workbook, filename);

        toast.success(
          getTranslation("export_success")
            ?.replace("{count}", allStudents.length.toString()) ||
            `Successfully exported ${allStudents.length} students`
        );
      } catch (error) {
        console.error("Export error:", error);
        toast.error(
          getTranslation("export_error") || "Failed to export students"
        );
      } finally {
        setLoading(false);
      }
    },
    [client, getTranslation, language]
  );

  return { exportStudents, loading };
};

export default useExportStudents;
