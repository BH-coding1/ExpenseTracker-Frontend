import SideBar from "./SideBar"


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="drawer lg:drawer-open min-h-screen bg-gray-200">
      {/* drawer toggle (for mobile) */}
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      {/* Main content */}
      <div className="drawer-content flex flex-col w-full">
        <div className="lg:hidden p-4">
          <label
            htmlFor="my-drawer-2"
            className="btn bg-gray-400 text-white border-none"
          >
            Open Menu
          </label>
        </div>
        {children}
      </div>

      {/* Sidebar */}
      <SideBar />
    </div>)}