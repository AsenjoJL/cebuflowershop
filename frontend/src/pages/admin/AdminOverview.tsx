import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import { useAdmin } from "../../context/AdminContext";

export default function AdminOverview() {
  const { products, orders, customers } = useAdmin();

  const totalRevenue = orders
    .filter((o) => o.status === "Delivered")
    .reduce((sum, order) => sum + order.total, 0);
  
  const totalOrders = orders.length;
  const totalCustomers = customers.length;
  const activeProducts = products.length;

  const metrics = [
    { label: "Total Revenue", value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, trend: "+12.5%" },
    { label: "Total Orders", value: totalOrders.toString(), icon: ShoppingCart, trend: "+5.2%" },
    { label: "Active Customers", value: totalCustomers.toString(), icon: Users, trend: "+18.1%" },
    { label: "Active Products", value: activeProducts.toString(), icon: Package, trend: "0%" },
  ];

  return (
    <div className="space-y-8">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-500">{metric.label}</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-2">{metric.value}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={metric.trend.startsWith("+") && metric.trend !== "0%" ? "text-emerald-600" : "text-gray-500"}>
                  {metric.trend}
                </span>
                <span className="text-gray-400 ml-2">vs last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders Summary */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900 font-heading tracking-wide">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="text-gray-500 border-b border-gray-100">
              <tr>
                <th className="pb-3 font-medium">Order ID</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id}>
                  <td className="py-4 font-medium text-gray-900">{order.id}</td>
                  <td className="py-4 text-gray-600">{order.customerName}</td>
                  <td className="py-4 text-gray-500">{order.date}</td>
                  <td className="py-4 text-gray-900 font-medium">${order.total.toFixed(2)}</td>
                  <td className="py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      order.status === "Delivered" ? "bg-emerald-100 text-emerald-800" :
                      order.status === "Processing" ? "bg-blue-100 text-blue-800" :
                      order.status === "Pending" ? "bg-amber-100 text-amber-800" :
                      "bg-gray-100 text-gray-800"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
