import React from "react";
import LogsTableItem from "./inner";

type LogsTableProps = {
  loading: boolean;
  logs: any[];
};

const LogsTable = ({ loading, logs }: LogsTableProps) => {
  return (
    <div
      className="
        w-full
        p-6
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        rounded-2xl
        border border-gray-200/50 dark:border-gray-700/30
      "
    >
      <LogsTableItem loading={loading} logs={logs} />
    </div>
  );
};

export default LogsTable;
