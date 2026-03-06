import { Building2, FileText, FolderOpen, Users, Search, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface StatCardProps {
  title: string;
  value: number;
  subtitle: string;
  icon: React.ReactNode;
}

function StatCard({ title, value, subtitle, icon }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-600 mb-1">{title}</p>
        <h3 className="text-3xl font-bold mb-1">{value}</h3>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
      <div className="text-gray-400">{icon}</div>
    </div>
  );
}

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Companies"
          value={0}
          subtitle="Partnerships remain steady."
          icon={<Building2 className="w-8 h-8" />}
        />
        <StatCard
          title="Total Cases"
          value={0}
          subtitle="Growing due to new clients."
          icon={<FileText className="w-8 h-8" />}
        />
        <StatCard
          title="Total Ongoing Cases"
          value={0}
          subtitle="Active cases progressing well."
          icon={<FolderOpen className="w-8 h-8" />}
        />
        <StatCard
          title="No. of Users"
          value={0}
          subtitle="User activity consistent."
          icon={<Users className="w-8 h-8" />}
        />
      </div>

      <div className="flex gap-6">
        <div className="flex-1 bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-4">Recently added Ongoing cases</h2>

            <div className="mb-4">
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

            <div className="flex justify-between items-center mb-4">
              <div></div>
              <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50">
                Columns
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="text-left text-sm text-gray-600">
                    <th className="pb-3 font-medium">
                      <input type="checkbox" className="rounded" />
                    </th>
                    <th className="pb-3 font-medium">Case Number</th>
                    <th className="pb-3 font-medium">Facility Number</th>
                    <th className="pb-3 font-medium">Company</th>
                    <th className="pb-3 font-medium">Nature</th>
                    <th className="pb-3 font-medium">Court</th>
                    <th className="pb-3 font-medium">Next Date</th>
                    <th className="pb-3 font-medium">Next Step</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-gray-500">
                      No results.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
              <div>0 of 0 row(s) selected.</div>
              <div className="flex items-center gap-4">
                <button className="px-3 py-1 hover:bg-gray-100 rounded">Previous</button>
                <button className="px-3 py-1 hover:bg-gray-100 rounded">Next</button>
              </div>
            </div>
          </div>
        </div>

        <div className="w-80 bg-white rounded-lg shadow p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Overview</h3>
            <p className="text-sm text-gray-500">Date: 04.05.2026</p>
          </div>

          <div className="border-t pt-6">
            <div className="flex items-start gap-2 mb-2">
              <span className="text-2xl">📊</span>
              <div>
                <p className="font-medium text-sm">
                  Only Settled, Ongoing, MC Matters, CHC & DNMA cases
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  This graph is generated based on the uploaded data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
