import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";
import Tempelete from "@/assets/certificates/tempelate.png";
import type { StudentOption } from "./InfiniteStudentSelect";
import type { SubjectOption } from "./SubjectSelect";

type CertificatePreviewProps = {
  student: StudentOption | null;
  subject: SubjectOption | null;
  managerName: string;
  teacherName: string;
  className?: string;
};

const CertificatePreview = forwardRef<HTMLDivElement, CertificatePreviewProps>(
  ({ student, subject, managerName, teacherName, className }, ref) => {
    const { getTranslation, language } = useTranslationStore();

    const getTeam = (stageName: string) => {
      if (!stageName) return "";
      if (stageName.toLowerCase().includes("high") || stageName.includes("ثانو"))
        return "الثانوي";
      if (stageName.toLowerCase().includes("middle") || stageName.includes("متوسط"))
        return "المتوسط";
      if (stageName.toLowerCase().includes("primary") || stageName.includes("ابتدائ"))
        return "الابتدائي";
      return stageName;
    };

    const getGrade = (gradeName: string) => {
      if (!gradeName) return "";
      const gradeMap: Record<string, string> = {
        first: "الاول",
        second: "الثاني",
        third: "الثالث",
        fourth: "الرابع",
        fifth: "الخامس",
        sixth: "السادس",
        "أول": "الاول",
        "ثاني": "الثاني",
        "ثالث": "الثالث",
        "رابع": "الرابع",
        "خامس": "الخامس",
        "سادس": "السادس",
      };
      const lowerGrade = gradeName.toLowerCase();
      for (const [key, value] of Object.entries(gradeMap)) {
        if (lowerGrade.includes(key)) return value;
      }
      return gradeName;
    };

    const currentDate = new Date().toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return (
      <div className={cn("flex flex-col items-center gap-6", className)}>
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          {getTranslation("certificate_display")}
        </h2>

        {/* Certificate Container */}
        <div
          ref={ref}
          className="relative w-[612px] h-[411px] certificateDiv text-text-black text-xs"
        >
          <img
            src={Tempelete}
            alt="Certificate Template"
            className="w-full h-full object-cover rounded-lg shadow-lg"
          />

          {/* School Name */}
          <div className="absolute top-[36.5%] left-[30%] font-semibold">
            {student?.schoolName || ""}
          </div>

          {/* Student Name */}
          <div className="absolute top-[43.5%] left-[50%] font-bold">
            {student?.name ? student.name.substring(0, 15) : ""}
          </div>

          {/* Student ID */}
          <div className="absolute top-[43.5%] left-[20%]">
            {student?.facilityId || ""}
          </div>

          {/* Subject */}
          <div className="absolute top-[50.5%] left-[49%] font-semibold">
            {subject ? getTranslation(subject.label) : ""}
          </div>

          {/* Grade */}
          <div className="absolute top-[50.5%] left-[31%]">
            {student ? getGrade(student.gradeName) : ""}
          </div>

          {/* Stage/Team */}
          <div className="absolute top-[50.5%] left-[23%]">
            {student ? getTeam(student.stageName) : ""}
          </div>

          {/* Date */}
          <div className="absolute top-[58%] left-[30.2%] text-[10px]">
            {currentDate}
          </div>

          {/* Teacher Name */}
          <div className="absolute top-[72.5%] left-[17%] font-semibold">
            {teacherName ? teacherName.substring(0, 15) : ""}
          </div>

          {/* Manager Name */}
          <div className="absolute top-[77.5%] left-[17%] font-semibold">
            {managerName ? managerName.substring(0, 15) : ""}
          </div>
        </div>

        {/* Preview Info */}
        {!student && !subject && (
          <p className="text-sm text-gray-400 dark:text-gray-500 text-center max-w-md">
            {getTranslation("fill_certificate_info") ||
              "Fill in the certificate information above to preview"}
          </p>
        )}
      </div>
    );
  }
);

CertificatePreview.displayName = "CertificatePreview";

export default CertificatePreview;
