import React, { useState } from "react";
import { api, endpoints } from "../services/api.js";
import { aggregateData } from "../utils/dataHelpers.js";
import { TrendingUp, Calendar, BarChart3, Home as HomeIcon, AlertCircle } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

export default function SalesForecast() {
  const [productId, setProductId] = useState("");
  const [rawData, setRawData] = useState([]);
  const [view, setView] = useState("weekly");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!productId.trim()) {
      setError("Please enter a Product ID");
      return;
    }
    
    setLoading(true);
    setError(null);
    setRawData([]);
    
    try {
      const res = await api.get(endpoints.forecast(productId.toUpperCase()));
      const formatted = res.data.map((item) => ({
        date: item.forecast_date.split("T")[0],
        sales: item.predicted_sales,
      }));
      setRawData(formatted);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("Product not found. Please check the Product ID.");
      } else {
        setError("Error loading forecast. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      fetchData();
    }
  };

  const chartData = aggregateData(rawData, view);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002940] via-[#003f66] to-[#004d7a] relative overflow-hidden">
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4zIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0aDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNFYwSDR2NEgwdjJoNHY0aDJWNmg0VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')] animate-pulse"></div>
      </div>

      {/* Modern Navbar with glass morphism */}
      <nav className="relative z-20 backdrop-blur-md bg-[#003f66]/80 border-b border-[#7cb342]/30 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-[#9ccc65]/30 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-white p-2 sm:p-3 rounded-xl shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                  <img 
                    src="/Aspyr-logo.svg" 
                    alt="Sales Forecast Logo" 
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  />
                </div>
              </div>
              <div className="hidden sm:block">
                <h2 className="text-xl sm:text-2xl font-bold">
                  <span className="text-[#9ccc65]">Sales</span>
                  <span className="text-white">Forecast</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#7cb342]">Analytics Platform</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl mx-auto">
        
        {/* Breadcrumbs - improved mobile visibility */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm mb-4 sm:mb-6" aria-label="Breadcrumb">
          <a href="/" className="text-gray-400 hover:text-[#9ccc65] transition-colors flex items-center gap-1">
            <HomeIcon className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Home</span>
          </a>
          <span className="text-gray-600">/</span>
          <span className="text-white font-medium">Sales Forecast</span>
        </nav>

        {/* Header with better mobile layout */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-br from-[#7cb342] to-[#558b2f] shadow-lg">
              <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Future Demand Forecast</h1>
              <p className="text-xs sm:text-sm text-gray-300 mt-1">AI-powered sales predictions</p>
            </div>
          </div>
        </div>

        {/* Control Panel with improved mobile layout */}
        <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-4 sm:p-6 mb-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            
            {/* Input Section - stacked on mobile */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-grow">
              <div className="flex-grow sm:flex-grow-0">
                <label htmlFor="productId" className="block text-white text-sm font-medium mb-2">
                  Product ID
                </label>
                <input
                  id="productId"
                  type="text"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value.toUpperCase())}
                  onKeyPress={handleKeyPress}
                  className="w-full sm:w-40 bg-[#003f66] border border-[#7cb342]/30 rounded-xl px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-[#7cb342] focus:ring-2 focus:ring-[#7cb342]/20 uppercase transition-all"
                  placeholder="e.g. P12"
                  aria-label="Enter product ID"
                />
              </div>
              <button
                onClick={fetchData}
                disabled={loading || !productId.trim()}
                className="sm:mt-6 px-6 py-2.5 bg-gradient-to-r from-[#7cb342] to-[#558b2f] text-white font-semibold rounded-xl hover:from-[#8bc34a] hover:to-[#689f38] hover:shadow-lg hover:shadow-[#7cb342]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                aria-label="Generate forecast"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true"></div>
                    <span>Loading...</span>
                  </>
                ) : (
                  <>
                    <BarChart3 className="h-5 w-5" aria-hidden="true" />
                    <span>Generate Forecast</span>
                  </>
                )}
              </button>
            </div>

            {/* View Toggle - horizontal scroll on mobile if needed */}
            {rawData.length > 0 && (
              <div className="flex items-center gap-1.5 sm:gap-2 bg-[#003f66] p-1 rounded-xl overflow-x-auto" role="tablist">
                <button
                  onClick={() => setView("weekly")}
                  role="tab"
                  aria-selected={view === "weekly"}
                  className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap text-sm ${
                    view === "weekly"
                      ? "bg-gradient-to-r from-[#7cb342] to-[#558b2f] text-white shadow-lg"
                      : "text-gray-300 hover:text-white hover:bg-[#004d7a]/50"
                  }`}
                >
                  Weekly
                </button>
                <button
                  onClick={() => setView("monthly")}
                  role="tab"
                  aria-selected={view === "monthly"}
                  className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap text-sm ${
                    view === "monthly"
                      ? "bg-gradient-to-r from-[#7cb342] to-[#558b2f] text-white shadow-lg"
                      : "text-gray-300 hover:text-white hover:bg-[#004d7a]/50"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setView("yearly")}
                  role="tab"
                  aria-selected={view === "yearly"}
                  className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap text-sm ${
                    view === "yearly"
                      ? "bg-gradient-to-r from-[#7cb342] to-[#558b2f] text-white shadow-lg"
                      : "text-gray-300 hover:text-white hover:bg-[#004d7a]/50"
                  }`}
                >
                  Yearly
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Error Message with better styling */}
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-400/30 rounded-xl p-4 flex items-start gap-3" role="alert">
            <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Chart Section with responsive sizing */}
        {rawData.length > 0 && (
          <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-4 sm:p-6 shadow-xl">
            
            {/* Chart Header */}
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#7cb342] to-[#558b2f] shadow-lg">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                  Projected Sales
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 capitalize">{view} view</p>
              </div>
            </div>

            {/* Chart Area - responsive height */}
            <div className="bg-[#002640] rounded-xl p-3 sm:p-4" style={{ height: '350px', minHeight: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={chartData} 
                  margin={{ 
                    top: 20, 
                    right: 10, 
                    left: 0, 
                    bottom: 5 
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#ffffff80"
                    style={{ fontSize: '10px' }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    stroke="#ffffff80"
                    style={{ fontSize: '10px' }}
                    width={50}
                  />
                  <Tooltip 
                    formatter={(value) => [`${value.toFixed(0)} units`, "Predicted Sales"]}
                    contentStyle={{ 
                      backgroundColor: '#003f66',
                      border: '1px solid #7cb342',
                      borderRadius: '10px',
                      color: '#ffffff',
                      fontSize: '12px'
                    }}
                    cursor={{ fill: 'rgba(124, 179, 66, 0.1)' }}
                  />
                  <Legend 
                    wrapperStyle={{ color: '#ffffff', fontSize: '12px' }}
                  />
                  <Bar 
                    dataKey="sales" 
                    fill="#9ccc65" 
                    name="Predicted Sales" 
                    radius={[4, 4, 0, 0]} 
                  />
                  <ReferenceLine 
                    y={chartData.reduce((a, b) => a + b.sales, 0) / chartData.length} 
                    label={{ 
                      value: "Average", 
                      fill: '#7cb342', 
                      fontSize: 11,
                      position: 'insideTopRight'
                    }} 
                    stroke="#7cb342" 
                    strokeDasharray="3 3" 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Summary Stats */}
            <div className="mt-4 pt-4 border-t border-[#7cb342]/20 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-[#003f66]/50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Total Forecast</p>
                <p className="text-lg sm:text-xl font-bold text-white">
                  {chartData.reduce((a, b) => a + b.sales, 0).toFixed(0)}
                </p>
                <p className="text-xs text-[#9ccc65]">units</p>
              </div>
              <div className="bg-[#003f66]/50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Average</p>
                <p className="text-lg sm:text-xl font-bold text-white">
                  {(chartData.reduce((a, b) => a + b.sales, 0) / chartData.length).toFixed(0)}
                </p>
                <p className="text-xs text-[#9ccc65]">per period</p>
              </div>
              <div className="bg-[#003f66]/50 rounded-lg p-3 col-span-2 sm:col-span-1">
                <p className="text-xs text-gray-400 mb-1">Product ID</p>
                <p className="text-lg sm:text-xl font-bold text-[#9ccc65]">{productId}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}