import { useState } from "react";
import { Button } from "@nextui-org/react";
import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";
import html2canvas from "html2canvas";
import { toast } from "sonner";

// Icons
const PrintIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.25 7H16.75V5C16.75 3 16 2 13.75 2H10.25C8 2 7.25 3 7.25 5V7Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 15V19C16 21 15 22 13 22H11C9 22 8 21 8 19V15H16Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 10V15C21 17 20 18 18 18H16V15H8V18H6C4 18 3 17 3 15V10C3 8 4 7 6 7H18C20 7 21 8 21 10Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17 15H15.79H7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 11H10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DownloadIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 11V17L11 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 17L7 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 10H18C15 10 14 9 14 6V2L22 10Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type CertificateActionsProps = {
  certificateRef: React.RefObject<HTMLDivElement>;
  studentName?: string;
  disabled?: boolean;
  className?: string;
};

const CertificateActions = ({
  certificateRef,
  studentName,
  disabled = false,
  className,
}: CertificateActionsProps) => {
  const { getTranslation, language } = useTranslationStore();
  const isRTL = language === "ar";
  const [isPrinting, setIsPrinting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handlePrint = async () => {
    if (!certificateRef.current || disabled) return;

    setIsPrinting(true);
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      const imgData = canvas.toDataURL("image/png");

      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Certificate - ${studentName || "Student"}</title>
              <style>
                body { margin: 0; padding: 20px; display: flex; justify-content: center; }
                img { max-width: 100%; height: auto; }
                @media print {
                  body { padding: 0; }
                  img { width: 100%; }
                }
              </style>
            </head>
            <body>
              <img src="${imgData}" />
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.onload = () => {
          printWindow.print();
        };
        toast.success(getTranslation("print_started") || "Print started");
      }
    } catch (error) {
      console.error("Error printing certificate:", error);
      toast.error(getTranslation("print_error") || "Error printing certificate");
    } finally {
      setIsPrinting(false);
    }
  };

  const handleDownload = async () => {
    if (!certificateRef.current || disabled) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      const imgData = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.download = `certificate-${studentName || "student"}-${Date.now()}.png`;
      link.href = imgData;
      link.click();

      toast.success(
        getTranslation("download_success") || "Certificate downloaded successfully"
      );
    } catch (error) {
      console.error("Error downloading certificate:", error);
      toast.error(
        getTranslation("download_error") || "Error downloading certificate"
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row items-center gap-3 md:gap-4 w-full sm:w-auto",
        isRTL ? "sm:flex-row" : "sm:flex-row-reverse",
        className
      )}
    >
      {/* Download Button */}
      <Button
        onPress={handleDownload}
        disabled={disabled || isDownloading}
        className={cn(
          "h-11 md:h-12 px-4 md:px-6 gap-2 md:gap-3 rounded-xl font-semibold",
          "w-full sm:w-auto",
          "text-sm md:text-base",
          "bg-gray-800 dark:bg-gray-700",
          "text-white",
          "transition-all duration-300",
          "hover:bg-gray-900 dark:hover:bg-gray-600",
          "hover:shadow-lg hover:scale-[1.02]",
          "active:scale-[0.98]",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
          isRTL ? "flex-row" : "flex-row-reverse"
        )}
      >
        <span>{getTranslation("download_certificate") || "Download"}</span>
        {isDownloading ? (
          <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <DownloadIcon />
        )}
      </Button>

      {/* Print Button */}
      <Button
        onPress={handlePrint}
        disabled={disabled || isPrinting}
        className={cn(
          "h-11 md:h-12 px-4 md:px-6 gap-2 md:gap-3 rounded-xl font-semibold",
          "w-full sm:w-auto",
          "text-sm md:text-base",
          "bg-gradient-to-r from-primary to-emerald-400",
          "text-white",
          "shadow-lg shadow-primary/25",
          "transition-all duration-300",
          "hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02]",
          "active:scale-[0.98]",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
          isRTL ? "flex-row" : "flex-row-reverse"
        )}
      >
        <span>{getTranslation("print-certificate")}</span>
        {isPrinting ? (
          <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <PrintIcon />
        )}
      </Button>
    </div>
  );
};

export default CertificateActions;
