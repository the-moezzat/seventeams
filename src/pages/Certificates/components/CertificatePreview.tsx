import { forwardRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";
import certificateTemplate from "@/assets/new-certificate.svg";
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
    const { getTranslation } = useTranslationStore();
    const [scale, setScale] = useState(1);

    // Calculate scale based on container width
    useEffect(() => {
      const calculateScale = () => {
        const containerWidth = window.innerWidth;
        const certificateWidth = 960;
        const padding = 64; // Account for padding on both sides

        if (containerWidth < 768) {
          // Mobile: scale to fit with padding
          const availableWidth = containerWidth - padding;
          const newScale = Math.min(availableWidth / certificateWidth, 1);
          setScale(newScale);
        } else {
          setScale(1);
        }
      };

      calculateScale();
      window.addEventListener("resize", calculateScale);
      return () => window.removeEventListener("resize", calculateScale);
    }, []);

    const getTeam = (stageName: string) => {
      if (!stageName) return "";
      if (
        stageName.toLowerCase().includes("high") ||
        stageName.includes("ثانو")
      )
        return "الثانوي";
      if (
        stageName.toLowerCase().includes("middle") ||
        stageName.includes("متوسط")
      )
        return "المتوسط";
      if (
        stageName.toLowerCase().includes("primary") ||
        stageName.includes("ابتدائ")
      )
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
        أول: "الاول",
        ثاني: "الثاني",
        ثالث: "الثالث",
        رابع: "الرابع",
        خامس: "الخامس",
        سادس: "السادس",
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

    // Calculate the scaled height for the container (matches new-certificate.svg viewBox 960×540)
    const certificateHeight = 540;
    const scaledHeight = certificateHeight * scale;

    return (
      <div
        className={cn(
          "flex flex-col items-center gap-4 md:gap-6 w-full",
          className,
        )}
      >
        <h2 className="text-base md:text-xl font-bold text-gray-800 dark:text-white">
          {getTranslation("certificate_display")}
        </h2>

        {/* Certificate Container - Wrapper with scaled height */}
        <div
          className="relative w-full flex justify-center"
          style={{ height: scaledHeight }}
        >
          {/* Certificate - Actual size container with transform scale */}
          <div
            ref={ref}
            className="absolute origin-top  certificateDiv text-text-black text-xs"
            style={{ transform: `scale(${scale})` }}
          >
            <img
              src={certificateTemplate}
              alt="Certificate Template"
              className="block h-full w-full rounded-lg !object- object-center shadow-lg"
            />

            {/*
              Field positions (% of W×H = 960×540). Px ≈ (left%×960, top%×540):
              schoolName ~288×197 | studentName ~432×235 | facilityId ~269×235 |
              subject ~470×273 | grade ~298×273 | stage/team ~221×273 |
              date ~290×313 (@text-[10px]) | teacher ~163×392 | manager ~163×419
            */}
            {/* <div className="absolute top-[36.5%] left-[30%] font-semibold">
              {student?.schoolName || ""}
            </div> */}

            <div className="absolute top-[35%] left-[55%] font-bold">
              {student?.name ? student.name.substring(0, 15) : ""}
            </div>

            {/* Student ID */}
            <div className="absolute top-[43.5%] left-[28%]">
              {student?.facilityId || ""}
            </div>

            {/* Subject */}
            <div className="absolute top-[55%] left-[79%] font-semibold">
              {subject ? `${getTranslation(subject.label)}` : ""}
            </div>

            {/* Grade */}
            <div className="absolute top-[42%] left-[75%]">
              {student
                ? `${getGrade(student.gradeName)} ${getTeam(student.stageName)}`
                : ""}
            </div>

            {/* Date */}
            <div className="absolute top-[62.5%] left-[80%] text-[8px]">
              {currentDate}
            </div>

            {/* Teacher Name */}
            {/* <div className="absolute top-[72.5%] left-[17%] font-semibold">
              {teacherName ? teacherName.substring(0, 15) : ""}
            </div> */}

            {/* Manager Name */}
            {/* <div className="absolute top-[77.5%] left-[17%] font-semibold">
              {managerName ? managerName.substring(0, 15) : ""}
            </div> */}
          </div>
        </div>

        {/* Preview Info */}
        {!student && !subject && (
          <p className="text-xs md:text-sm text-gray-400 dark:text-gray-500 text-center max-w-md px-4">
            {getTranslation("fill_certificate_info") ||
              "Fill in the certificate information above to preview"}
          </p>
        )}
      </div>
    );
  },
);

CertificatePreview.displayName = "CertificatePreview";

export default CertificatePreview;
