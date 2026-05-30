"use client";

interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
}

interface Props<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyText?: string;
}

export default function AdminTable<T extends Record<string, any>>({
  columns, data, loading, emptyText = "No data found",
}: Props<T>) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-[#e8eaed] overflow-hidden">
        <div className="p-8 text-center text-sm text-[#9aa0a6]">Loading...</div>
      </div>
    );
  }
  return (
    <div className="bg-white rounded-xl border border-[#e8eaed] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#e8eaed] bg-[#f8f9fa]">
              {columns.map((col) => (
                <th key={String(col.key)} className="px-4 py-2.5 text-left font-semibold text-[#5f6368] whitespace-nowrap">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-[#9aa0a6]">{emptyText}</td></tr>
            ) : (
              data.map((row, i) => (
                <tr key={i} className="border-b border-[#f1f3f4] hover:bg-[#f8f9fa] transition-colors">
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-4 py-2.5 text-[#202124] max-w-xs truncate">
                      {col.render ? col.render(row) : String(row[col.key as string] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
