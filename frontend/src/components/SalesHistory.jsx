import React, { useState } from "react";
import { api, endpoints } from "../services/api.js";
import { getTotalRevenue, calculateGrowth } from "../utils/dataHelpers.js";
import { History, DollarSign, TrendingUp, Home as HomeIcon, AlertCircle, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function SalesHistory() {
  const [productId, setProductId] = useState("P1");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(endpoints.history(productId.toUpperCase()));
      const formatted = res.data.map((item) => ({
        date: item.ds.split("T")[0],
        sales: item.y,
      }));
      setData(formatted);
    } catch (err) {
      console.error("Failed to fetch history", err);
      if (err.response && err.response.status === 404) {
        setError("Product not found. Please verify the Product ID and try again.");
      } else {
        setError("Failed to fetch history. Please check your connection and try again.");
      }
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setProductId(e.target.value.toUpperCase());
    setError(null);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      fetchData();
    }
  };

  const totalRevenue = data.length > 0 ? getTotalRevenue(data) : 0;
  const growthRate = data.length > 0 ? calculateGrowth(data) : 0;
  const isPositiveGrowth = growthRate >= 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002940] via-[#003f66] to-[#004d7a] relative overflow-hidden">
      
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4zIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0aDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNFYwSDR2NEgwdjJoNHY0aDJWNmg0VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')] animate-pulse"></div>
      </div>

      {/* Modern Navbar */}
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
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm mb-4 sm:mb-6" aria-label="Breadcrumb">
          <a href="/" className="text-gray-400 hover:text-[#9ccc65] transition-colors flex items-center gap-1">
            <HomeIcon className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Home</span>
          </a>
          <span className="text-gray-600">/</span>
          <span className="text-white font-medium">Sales History</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-br from-[#7cb342] to-[#558b2f] shadow-lg">
            <History className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Historical Performance</h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">Analyze past sales trends and patterns</p>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-4 sm:p-6 mb-6 shadow-xl">
          <div className="mb-6">
            <label htmlFor="productIdHistory" className="block text-white text-sm font-medium mb-2">
              Product ID
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="productIdHistory"
                type="text"
                value={productId}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                disabled={loading}
                placeholder="Enter product ID..."
                className="flex-1 bg-[#003f66] border border-[#7cb342]/30 rounded-xl px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-[#7cb342] focus:ring-2 focus:ring-[#7cb342]/20 disabled:opacity-50 uppercase transition-all"
                aria-label="Enter product ID for historical analysis"
              />
              <button
                onClick={fetchData}
                disabled={loading || !productId.trim()}
                className="px-6 py-2.5 bg-gradient-to-r from-[#7cb342] to-[#558b2f] text-white font-semibold rounded-xl hover:from-[#8bc34a] hover:to-[#689f38] hover:shadow-lg hover:shadow-[#7cb342]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                aria-label="Analyze product history"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true"></div>
                    <span>Loading...</span>
                  </>
                ) : (
                  <>
                    <span>Analyze Product</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="mb-4 bg-red-500/10 border border-red-400/30 rounded-xl p-4 flex items-start gap-3" role="alert">
              <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          {data.length > 0 && (
            <>
              {/* KPI Cards - responsive grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                
                {/* Total Sales Card */}
                <div className="bg-[#003f66]/70 border border-[#7cb342]/20 rounded-xl p-4 sm:p-5 hover:border-[#7cb342]/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-gradient-to-br from-[#7cb342] to-[#558b2f] rounded-lg">
                        <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-semibold text-white">Total Sales</h3>
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {Number(totalRevenue).toLocaleString()}
                  </p>
                  <p className="text-xs sm:text-sm text-[#9ccc65]">Units sold in the past year</p>
                </div>

                {/* Growth Card */}
                <div className="bg-[#003f66]/70 border border-[#7cb342]/20 rounded-xl p-4 sm:p-5 hover:border-[#7cb342]/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-lg ${isPositiveGrowth ? 'bg-gradient-to-br from-[#7cb342] to-[#558b2f]' : 'bg-gradient-to-br from-red-500 to-red-600'}`}>
                        {isPositiveGrowth ? (
                          <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 text-white" aria-hidden="true" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 sm:h-5 sm:w-5 text-white" aria-hidden="true" />
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-white">Growth Trend</h3>
                    </div>
                  </div>
                  <p className={`text-2xl sm:text-3xl font-bold mb-1 ${isPositiveGrowth ? 'text-[#9ccc65]' : 'text-red-400'}`}>
                    {isPositiveGrowth ? '+' : ''}{growthRate}%
                  </p>
                  <p className="text-xs sm:text-sm text-gray-400">Year-over-year growth rate</p>
                </div>
              </div>

              {/* Chart Section */}
              <div className="bg-[#003f66]/70 border border-[#7cb342]/20 rounded-xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base sm:text-lg font-bold text-white">Weekly Sales Volume</h3>
                  <div className="px-3 py-1 bg-[#7cb342]/20 border border-[#7cb342]/30 rounded-full">
                    <p className="text-xs text-[#9ccc65] font-medium">{data.length} data points</p>
                  </div>
                </div>
                
                <div className="bg-[#002640] rounded-lg p-3 sm:p-4" style={{ height: '300px', minHeight: '250px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7cb342" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#7cb342" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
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
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#003f66',
                          border: '1px solid #7cb342',
                          borderRadius: '8px',
                          color: '#ffffff',
                          fontSize: '12px'
                        }}
                        formatter={(value) => [`${value} units`, 'Sales']}
                        cursor={{ stroke: '#7cb342', strokeWidth: 1, strokeDasharray: '5 5' }}
                      />
                      <Area
                        type="monotone"
                        dataKey="sales"
                        stroke="#7cb342"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorSales)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-4 pt-4 border-t border-[#7cb342]/20">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <p className="text-xs sm:text-sm text-gray-400">
                      Viewing data for Product ID: <span className="text-[#9ccc65] font-semibold">{productId}</span>
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-3 h-3 bg-[#7cb342] rounded-full" aria-hidden="true"></div>
                      <span>Historical sales data</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Empty State - improved design */}
        {data.length === 0 && !loading && !error && (
          <div className="text-center py-16 sm:py-20 bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50">
            <div className="inline-flex p-5 sm:p-6 bg-[#003f66] rounded-2xl border border-[#7cb342]/20 mb-6 shadow-xl">
              <History className="h-12 w-12 sm:h-16 sm:w-16 text-[#7cb342]" aria-hidden="true" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">No Data Loaded</h3>
            <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto mb-6">
              Enter a Product ID above and click "Analyze Product" to view comprehensive historical sales data
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500">
              <span className="px-3 py-1 bg-[#003f66]/50 rounded-full border border-[#7cb342]/20">Weekly trends</span>
              <span className="px-3 py-1 bg-[#003f66]/50 rounded-full border border-[#7cb342]/20">Growth metrics</span>
              <span className="px-3 py-1 bg-[#003f66]/50 rounded-full border border-[#7cb342]/20">Revenue analytics</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}