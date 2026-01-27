import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from "@nextui-org/react";
import useTranslationStore from "@/stores/LanguageStore";

type Column = {
  key: string;
  label: string;
  align?: "start" | "center" | "end";
};

type ModernTableProps = {
  columns: Column[];
  children: React.ReactNode;
  emptyContent?: React.ReactNode;
};

/**
 * ModernTable - A styled table wrapper with cool headers
 */
const ModernTable = ({ columns, children, emptyContent }: ModernTableProps) => {
  const { language } = useTranslationStore();

  const defaultEmptyContent = (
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
          strokeWidth={1}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      <p className="text-sm font-medium">No data available</p>
    </div>
  );

  return (
    <div
      className="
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
            bg-gradient-to-r from-gray-50 to-gray-100/50 
            dark:from-gray-900/80 dark:to-gray-800/50
            font-bold text-xs uppercase tracking-wider
            text-gray-600 dark:text-gray-300
            border-b-2 border-primary/20 dark:border-primary/30
            py-5 text-center
            first:rounded-tl-2xl last:rounded-tr-2xl
          `,
          sortIcon: "rounded-none",
        }}
        style={{
          direction: language === "ar" ? "rtl" : "ltr",
        }}
      >
        <TableHeader>
          {columns.map((column) => (
            <TableColumn
              key={column.key}
              align={column.align || "center"}
              className="first:rounded-none last:rounded-none"
            >
              <span className="relative inline-flex items-center gap-2">
                {column.label}
                <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
              </span>
            </TableColumn>
          ))}
        </TableHeader>
        <TableBody emptyContent={emptyContent || defaultEmptyContent}>
          {children as React.ReactElement[]}
        </TableBody>
      </Table>
    </div>
  );
};

export { ModernTable, TableRow, TableCell };
export default ModernTable;

