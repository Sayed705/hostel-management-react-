import React from "react";
import { useTranslation } from "react-i18next";
import { FaSort, FaSortUp, FaSortDown } from "react-icons/fa";

const Table = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage,
  onRowClick,
  sortable = false,
  onSort,
  sortField,
  sortDirection,
  className = "",
  ...props
}) => {
  const { t } = useTranslation();

  const handleSort = (field) => {
    if (sortable && onSort) {
      onSort(field);
    }
  };

  const renderSortIcon = (field) => {
    if (!sortable) return null;

    if (sortField === field) {
      return sortDirection === "asc" ? (
        <FaSortUp className="ml-1 w-3 h-3" />
      ) : (
        <FaSortDown className="ml-1 w-3 h-3" />
      );
    }

    return <FaSort className="ml-1 w-3 h-3 text-gray-300" />;
  };

  if (loading) {
    return (
      <div
        className={`overflow-x-auto bg-white rounded-lg shadow ${className}`}
      >
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-gray-600">{t("common.loading")}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div
        className={`overflow-x-auto bg-white rounded-lg shadow ${className}`}
      >
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">{emptyMessage || t("common.noData")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto bg-white rounded-lg shadow ${className}`}>
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                  column.sortable ? "cursor-pointer hover:bg-gray-100" : ""
                }`}
                onClick={
                  column.sortable ? () => handleSort(column.field) : undefined
                }
              >
                <div className="flex items-center">
                  {column.header}
                  {column.sortable && renderSortIcon(column.field)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={onRowClick ? "cursor-pointer hover:bg-gray-50" : ""}
            >
              {columns.map((column, colIndex) => (
                <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                  {column.render
                    ? column.render(row[column.field], row)
                    : row[column.field]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
