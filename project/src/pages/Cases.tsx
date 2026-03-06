import { Search, Upload, Download, Eye, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useState } from 'react';

interface CasesProps {
  onOpenImport: () => void;
}

export default function Cases({ onOpenImport }: CasesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);

  return (
    <div className="p-8">
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by case number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenImport}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
              >
                <Upload className="w-4 h-4" />
                Import File
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50">
                <Download className="w-4 h-4" />
                Export File
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50">
                <Eye className="w-4 h-4" />
                View
              </button>
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                  <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="10" cy="7" r="1.5" fill="currentColor" />
                  <circle cx="10" cy="13" r="1.5" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-gray-50">
              <tr className="text-left text-sm text-gray-600">
                <th className="px-4 py-3 font-medium">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="px-4 py-3 font-medium">Case ID</th>
                <th className="px-4 py-3 font-medium">Nature</th>
                <th className="px-4 py-3 font-medium">
                  <div className="flex items-center gap-1">
                    Company
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-4 py-3 font-medium">
                  <div className="flex items-center gap-1">
                    Year
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-4 py-3 font-medium">
                  <div className="flex items-center gap-1">
                    Case No.
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-4 py-3 font-medium">Court</th>
                <th className="px-4 py-3 font-medium">Facility No.</th>
                <th className="px-4 py-3 font-medium">Value (Rs.)</th>
                <th className="px-4 py-3 font-medium">First Defendant Name</th>
                <th className="px-4 py-3 font-medium">
                  <div className="flex items-center gap-1">
                    Filed On
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-4 py-3 font-medium">
                  <div className="flex items-center gap-1">
                    Support Date
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-4 py-3 font-medium">
                  <div className="flex items-center gap-1">
                    Previous Date
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </th>
                <th className="px-4 py-3 font-medium">Previous Step</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={14} className="text-center py-12 text-gray-500">
                  No results.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t flex items-center justify-between text-sm">
          <div className="text-gray-600">0 of 0 row(s) selected.</div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Rows per page</span>
              <select
                value={rowsPerPage}
                onChange={(e) => setRowsPerPage(Number(e.target.value))}
                className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>

            <div className="text-gray-600">Page 1 of 0</div>

            <div className="flex items-center gap-1">
              <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                <ChevronsLeft className="w-4 h-4" />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
