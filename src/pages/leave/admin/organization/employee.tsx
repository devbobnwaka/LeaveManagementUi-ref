import { Building2, BadgePlus } from "lucide-react";

const EmployeePage = () => {
  const employees = [
    {
      id: 1,
      name: "Alice Johnson",
      role: "Designer",
      email: "alice@example.com",
      joinedDate: "2023-01-15",
    },
    {
      id: 2,
      name: "Bob Smith",
      role: "Developer",
      email: "bob@example.com",
      joinedDate: "2024-03-12",
    },
    // more employees
  ];
  return (
    <>
      <div className="flex items-center justify-between">
        {/* Left section: Heading + Breadcrumb */}
        <div className="flex flex-col flex-1">
          <h5 className="font-bold text-lg mb-1">Employees</h5>
          <nav aria-label="breadcrumb">
            <ol className="flex space-x-2 text-sm text-gray-500">
              <li className="flex items-center">
                <a
                  href="/organization/employees"
                  className="flex items-center hover:text-gray-700 transition-colors"
                >
                  <Building2 className="w-4 h-4 mr-1" />
                  Organization
                </a>
              </li>
              <li>
                <span className="text-gray-400">/</span>
              </li>
              <li className="text-gray-700" aria-current="page">
                Employees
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
            New Employee
          </button>
        </div>
      </div>

      <div className="flex items-center mb-3 space-x-2">
        <a
          href="leaves.html"
          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-white bg-primary rounded hover:bg-light-primary transition-colors"
        >
          All Employees
        </a>
        <a
          href="leave-types.html"
          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-primary bg-white border border-primary rounded hover:bg-gray-100 transition-colors"
        >
          Department
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                ID
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Name
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Role
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Email
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Joined Date
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, idx) => (
              <tr
                key={emp.id}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-2 text-sm text-gray-900">{emp.id}</td>
                <td className="px-4 py-2 text-sm text-gray-900">{emp.name}</td>
                <td className="px-4 py-2 text-sm text-gray-900">{emp.role}</td>
                <td className="px-4 py-2 text-sm text-gray-900">{emp.email}</td>
                <td className="px-4 py-2 text-sm text-gray-900">
                  {emp.joinedDate}
                </td>
                <td className="px-4 py-2 text-sm text-gray-900">
                  <button
                    className="text-blue-500 hover:underline mr-2"
                    onClick={() => console.log("Edit", emp.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-500 hover:underline"
                    onClick={() => console.log("Delete", emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default EmployeePage;
