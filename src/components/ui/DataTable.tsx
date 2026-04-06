import React from "react";
import { cn } from "../../lib/utils";

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyState?: React.ReactNode;
  rowActions?: (item: T) => React.ReactNode;
}

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  loading,
  emptyState,
  rowActions
}: DataTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border-soft bg-bg-card">
      <table className="w-full border-collapse text-left text-sm text-text-primary">
        <thead className="bg-bg-card-hover border-b border-border-soft">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className={cn(
                  "px-6 py-4 font-semibold text-text-muted uppercase tracking-wider text-xs",
                  column.className
                )}
              >
                {column.header}
              </th>
            ))}
            {rowActions && <th className="px-6 py-4 text-right">Ações</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-soft">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="animate-pulse">
                {columns.map((_, j) => (
                  <td key={j} className="px-6 py-4">
                    <div className="h-4 bg-bg-card-hover rounded-md w-3/4"></div>
                  </td>
                ))}
                {rowActions && <td className="px-6 py-4"></td>}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (rowActions ? 1 : 0)}
                className="px-6 py-12 text-center text-text-muted"
              >
                {emptyState || "Nenhum dado encontrado."}
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-bg-card-hover transition-colors group"
              >
                {columns.map((column, index) => (
                  <td
                    key={index}
                    className={cn("px-6 py-4 whitespace-nowrap", column.className)}
                  >
                    {typeof column.accessor === "function"
                      ? column.accessor(item)
                      : (item[column.accessor] as React.ReactNode)}
                  </td>
                ))}
                {rowActions && (
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      {rowActions(item)}
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
