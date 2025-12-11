import { Home, BadgePlus } from "lucide-react";

const EmployeeLeavePage = () => {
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

      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="bg-muted/50 aspect-video rounded-xl" />
        <div className="bg-muted/50 aspect-video rounded-xl" />
        <div className="bg-muted/50 aspect-video rounded-xl" />
      </div>
      <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min" />
    </>
  );
};

export default EmployeeLeavePage;
