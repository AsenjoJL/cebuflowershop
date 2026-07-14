import { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { 
  Package, 
  Menu, 
  X,
  Store,
  LayoutDashboard,
  ShoppingCart,
  Users,
  Settings
} from "lucide-react";
import { AdminProvider } from "../../context/AdminContext";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  
  const getPageTitle = () => {
    if (location.pathname === "/admin") return "Overview";
    if (location.pathname.includes("/admin/products")) return "Products";
    if (location.pathname.includes("/admin/orders")) return "Orders";
    if (location.pathname.includes("/admin/customers")) return "Customers";
    if (location.pathname.includes("/admin/settings")) return "Settings";
    return "Dashboard";
  };

  return (
    <AdminProvider>
      <div className="min-h-screen bg-gray-50 flex font-ui text-gray-800">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed md:sticky top-0 h-screen w-[85vw] max-w-64 bg-white border-r border-gray-200 z-30 transform transition-transform duration-300 ease-in-out flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Store className="w-6 h-6 mr-2 text-gray-700" />
          <span className="text-lg font-semibold tracking-wide text-gray-900">Admin</span>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
          <NavLink
            to="/admin"
            end
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Overview
          </NavLink>
          
          <NavLink
            to="/admin/orders"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <ShoppingCart className="w-5 h-5 mr-3" />
            Orders
          </NavLink>

          <NavLink
            to="/admin/products"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <Package className="w-5 h-5 mr-3" />
            Products
          </NavLink>

          <NavLink
            to="/admin/customers"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <Users className="w-5 h-5 mr-3" />
            Customers
          </NavLink>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <NavLink
            to="/admin/settings"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <Settings className="w-5 h-5 mr-3" />
            Settings
          </NavLink>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-4 sm:px-6 z-10 shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 -ml-2 mr-2 text-gray-600 hover:bg-gray-100 rounded-md"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex-1 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800 font-heading tracking-wide">
              {getPageTitle()}
            </h1>
            <div className="flex items-center space-x-4">
              <NavLink to="/" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                Back to Store
              </NavLink>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 bg-gray-50">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
    </AdminProvider>
  );
}
