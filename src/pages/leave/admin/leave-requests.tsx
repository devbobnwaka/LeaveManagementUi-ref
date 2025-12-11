import { Home, BadgePlus } from "lucide-react";

const LeaveRequestPage = () => {
  return (
    <>
      <div className="flex items-center justify-between">
        {/* Left section: Heading + Breadcrumb */}
        <div className="flex flex-col flex-1">
          <h5 className="font-bold text-lg mb-1">Leaves</h5>
          <nav aria-label="breadcrumb">
            <ol className="flex space-x-2 text-sm text-gray-500">
              <li className="flex items-center">
                <a
                  href="/"
                  className="flex items-center hover:text-gray-700 transition-colors"
                >
                  <Home className="w-4 h-4 mr-1" />
                  Home
                </a>
              </li>
              <li>
                <span className="text-gray-400">/</span>
              </li>
              <li className="text-gray-700" aria-current="page">
                Leaves
              </li>
            </ol>
          </nav>
        </div>

        {/* Right section: Button */}
        <div>
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 bg-primary text-white text-sm font-medium rounded-md hover:bg-light-primary transition-colors"
            data-bs-toggle="modal"
            data-bs-target="#add_modal"
          >
            <BadgePlus className="w-4 h-4 mr-1" />
            New Leave
          </button>
        </div>
      </div>

      <div className="flex items-center mb-3 space-x-2">
        <a
          href="leaves.html"
          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-white bg-primary rounded hover:bg-light-primary transition-colors"
        >
          All Leaves
        </a>
        <a
          href="leave-types.html"
          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-primary bg-white border border-primary rounded hover:bg-gray-100 transition-colors"
        >
          Leave Types
        </a>
      </div>

      <div className="flex flex-col gap-3 mb-3 flex-wrap md:flex-nowrap md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
              />
            </svg>
          </button>
          <input
            type="search"
            placeholder="Search"
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* Filters and Sort */}
        <div className="flex items-center gap-2">
          {/* Filter Dropdown */}
          <div className="relative">
            <button className="flex items-center gap-1 px-3 py-1 text-sm font-medium border border-gray-300 rounded-md bg-white hover:bg-gray-50 transition-colors">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 14.414V21a1 1 0 01-1.447.894l-4-2A1 1 0 018 18V14.414L3.293 6.707A1 1 0 013 6V4z"
                />
              </svg>
              Filter
            </button>
            {/* Dropdown Panel */}
            {/* <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-md shadow-lg z-10">
              <div className="p-4 space-y-4">
                {/* Leave Type *
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">Leave Type</span>
                    <button className="text-blue-600 text-sm">Reset</button>
                  </div>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Annual Leave
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Casual Leave
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Sick Leave
                    </label>
                  </div>
                </div>

                {/* Status *
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">Status</span>
                    <button className="text-blue-600 text-sm">Reset</button>
                  </div>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Approved
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Rejected
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-2 mt-2">
                  <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                    Close
                  </button>
                  <button className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700">
                    Filter
                  </button>
                </div>
              </div>
            </div> */}
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button className="flex items-center gap-1 px-3 py-1 text-sm font-medium border border-gray-300 rounded-md bg-white hover:bg-gray-50 transition-colors">
              <svg
                className="w-4 h-4 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 6h18M3 12h12M3 18h6"
                />
              </svg>
              Sort By: Newest
            </button>
            {/* <ul className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
              <li>
                <button className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">
                  Newest
                </button>
              </li>
              <li>
                <button className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">
                  Oldest
                </button>
              </li>
              <li>
                <button className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">
                  Descending
                </button>
              </li>
              <li>
                <button className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">
                  Last Month
                </button>
              </li>
              <li>
                <button className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100">
                  Last 7 Days
                </button>
              </li>
            </ul> */}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Name
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Leave Type
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                From
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                To
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Days
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Remaining Days
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Status
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {/* Example Row */}
            <tr>
              <td className="px-4 py-2">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/img/employees/employee-10.jpg"
                    alt="img"
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm font-medium">Amelia Curr</span>
                </div>
              </td>
              <td className="px-4 py-2 text-sm">Sick Leave</td>
              <td className="px-4 py-2 text-sm">10 Jan 2025</td>
              <td className="px-4 py-2 text-sm">11 Jan 2025</td>
              <td className="px-4 py-2 text-sm">02</td>
              <td className="px-4 py-2 text-sm">10</td>
              <td className="px-4 py-2">
                <span className="inline-block px-2 py-0.5 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                  Approved
                </span>
              </td>
              <td className="px-4 py-2 flex gap-1">
                <button className="p-1 text-gray-600 hover:text-green-600 rounded transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5h2m-1 1v12"
                    />
                  </svg>
                </button>
                <button className="p-1 text-gray-600 hover:text-red-600 rounded transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/img/employees/employee-10.jpg"
                    alt="img"
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm font-medium">Amelia Curr</span>
                </div>
              </td>
              <td className="px-4 py-2 text-sm">Sick Leave</td>
              <td className="px-4 py-2 text-sm">10 Jan 2025</td>
              <td className="px-4 py-2 text-sm">11 Jan 2025</td>
              <td className="px-4 py-2 text-sm">02</td>
              <td className="px-4 py-2 text-sm">10</td>
              <td className="px-4 py-2">
                <span className="inline-block px-2 py-0.5 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                  Approved
                </span>
              </td>
              <td className="px-4 py-2 flex gap-1">
                <button className="p-1 text-gray-600 hover:text-green-600 rounded transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5h2m-1 1v12"
                    />
                  </svg>
                </button>
                <button className="p-1 text-gray-600 hover:text-red-600 rounded transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/img/employees/employee-10.jpg"
                    alt="img"
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm font-medium">Amelia Curr</span>
                </div>
              </td>
              <td className="px-4 py-2 text-sm">Sick Leave</td>
              <td className="px-4 py-2 text-sm">10 Jan 2025</td>
              <td className="px-4 py-2 text-sm">11 Jan 2025</td>
              <td className="px-4 py-2 text-sm">02</td>
              <td className="px-4 py-2 text-sm">10</td>
              <td className="px-4 py-2">
                <span className="inline-block px-2 py-0.5 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                  Approved
                </span>
              </td>
              <td className="px-4 py-2 flex gap-1">
                <button className="p-1 text-gray-600 hover:text-green-600 rounded transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5h2m-1 1v12"
                    />
                  </svg>
                </button>
                <button className="p-1 text-gray-600 hover:text-red-600 rounded transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </td>
            </tr>
            {/* Repeat rows as needed */}
          </tbody>
        </table>
      </div>

      {/* <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="bg-muted/50 aspect-video rounded-xl" />
        <div className="bg-muted/50 aspect-video rounded-xl" />
        <div className="bg-muted/50 aspect-video rounded-xl" />
      </div>
      <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min" /> */}
    </>
  );
};

export default LeaveRequestPage;
