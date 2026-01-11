import { useMemo } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from "@nextui-org/react";
import useTranslationStore from "@/stores/LanguageStore";
import Loading from "@/Components/Loading";

export type Column<T> = {
  key: string;
  label: string;
  render?: (item: T, index: number) => React.ReactNode;
  className?: string;
  sortable?: boolean;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
  getRowKey: (item: T) => string;
  onRowClick?: (item: T) => void;
  className?: string;
};

const DefaultEmptyIcon = () => (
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
      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
    />
  </svg>
);

export function DataTable<T>({
  columns,
  data,
  loading = false,
  emptyMessage = "No data found",
  emptyIcon,
  getRowKey,
  onRowClick,
  className = "",
}: DataTableProps<T>) {
  const { language, getTranslation } = useTranslationStore();

  const tableColumns = useMemo(
    () =>
      columns.map((col, index) => ({
        ...col,
        label: getTranslation(col.label) || col.label,
        isFirst: index === 0,
        isLast: index === columns.length - 1,
      })),
    [columns, getTranslation]
  );

  if (loading) {
    return (
      <div className="py-12">
        <Loading />
      </div>
    );
  }

  return (
    <div
      className={`
        w-full
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        rounded-2xl
        border border-gray-200/50 dark:border-gray-700/30
        overflow-hidden
        shadow-sm
        ${className}
      `}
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
            ${onRowClick ? "cursor-pointer" : ""}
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
        style={{ direction: language === "ar" ? "rtl" : "ltr" }}
      >
        <TableHeader>
          {tableColumns.map((column) => (
            <TableColumn
              key={column.key}
              className={`
                ${column.isFirst ? "rounded-tl-2xl" : ""}
                ${column.isLast ? "rounded-tr-2xl" : ""}
                ${column.className || ""}
              `}
            >
              {column.label}
            </TableColumn>
          ))}
        </TableHeader>

        <TableBody
          emptyContent={
            <div className="py-16 text-gray-400 text-center">
              {emptyIcon || <DefaultEmptyIcon />}
              <p className="text-sm font-medium">
                {getTranslation(emptyMessage) || emptyMessage}
              </p>
            </div>
          }
        >
          {data.map((item, index) => (
            <TableRow
              key={getRowKey(item)}
              onClick={() => onRowClick?.(item)}
            >
              {columns.map((column) => (
                <TableCell key={column.key}>
                  {column.render
                    ? column.render(item, index)
                    : (item as any)[column.key]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default DataTable;

