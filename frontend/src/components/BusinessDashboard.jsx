import React, { useState } from "react";
import { api, endpoints } from "../services/api.js";
import { BarChart3, Trophy, Home as HomeIcon, AlertCircle, TrendingUp, DollarSign, Loader } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

export default function BusinessDashboard() {
  const [inputIds, setInputIds] = useState("P1, P12, P15");
  const [comparisonData, setComparisonData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Generates forecast for multiple products and aggregates total sales
  const generateComparison = async () => {
    if (!inputIds.trim()) {
      setError("Please enter at least one Product ID");
      return;
    }

    setLoading(true);
    setError(null);
    setComparisonData([]);

    const ids = inputIds.split(",").map((s) => s.trim()).filter(Boolean);
    const results = [];

    for (const id of ids) {
      try {
        const res = await api.get(endpoints.forecast(id));
        const totalSales = res.data.reduce((sum, item) => sum + item.predicted_sales, 0);
        results.push({
          product: id,
          totalPotential: totalSales.toFixed(0),
        });
      // eslint-disable-next-line no-unused-vars
      } catch (e) {
        console.warn(`Could not fetch ${id}`);
      }
    }

    if (results.length === 0) {
      setError("No valid products found. Please check your Product IDs.");
    } else {
      setComparisonData(results);
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      generateComparison();
    }
  };

  // Color scheme for bars
  const COLORS = ['#7cb342', '#9ccc65', '#aed581', '#558b2f', '#689f38'];

  const topProduct = comparisonData.length > 0 
    ? comparisonData.reduce((max, item) => 
        Number(item.totalPotential) > Number(max.totalPotential) ? item : max
      )
    : null;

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
                  <span className="text-[#9ccc65]">Business</span>
                  <span className="text-white"> Intelligence</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#7cb342]">Multi-Product Analytics</p>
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
          <span className="text-white font-medium">Business Intelligence</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-br from-[#7cb342] to-[#558b2f] shadow-lg">
            <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Business Intelligence Dashboard</h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">Compare revenue potential across products</p>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-4 sm:p-6 mb-6 shadow-xl">
          <div className="mb-2">
            <label htmlFor="productIds" className="block text-white text-sm font-medium mb-2 flex items-center gap-2">
              <span>Product IDs</span>
              <span className="text-xs text-gray-400">(comma separated)</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="productIds"
                type="text"
                value={inputIds}
                onChange={(e) => setInputIds(e.target.value.toUpperCase())}
                onKeyPress={handleKeyPress}
                disabled={loading}
                placeholder="e.g. P12, P55, P102"
                className="flex-1 bg-[#003f66] border border-[#7cb342]/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#7cb342] focus:ring-2 focus:ring-[#7cb342]/20 disabled:opacity-50 uppercase transition-all"
                aria-label="Enter product IDs separated by commas"
              />
              <button
                onClick={generateComparison}
                disabled={loading || !inputIds.trim()}
                className="px-6 py-3 bg-gradient-to-r from-[#7cb342] to-[#558b2f] text-white font-semibold rounded-xl hover:from-[#8bc34a] hover:to-[#689f38] hover:shadow-lg hover:shadow-[#7cb342]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                aria-label="Compare products"
              >
                {loading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" aria-hidden="true" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <TrendingUp className="h-5 w-5" aria-hidden="true" />
                    <span>Compare</span>
                  </>
                )}
              </button>
            </div>
          </div>
          
          <p className="text-xs text-gray-400 mt-2">
            Enter multiple product IDs to compare their revenue potential
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-400/30 rounded-xl p-4 flex items-start gap-3" role="alert">
            <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Results Section */}
        {comparisonData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            
            {/* Chart Section */}
            <div className="lg:col-span-2 bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-4 sm:p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl font-bold text-white">Revenue Potential Comparison</h2>
                <div className="px-3 py-1 bg-[#7cb342]/20 border border-[#7cb342]/30 rounded-full">
                  <p className="text-xs text-[#9ccc65] font-medium">{comparisonData.length} products</p>
                </div>
              </div>
              
              <div className="bg-[#002640] rounded-xl p-3 sm:p-4" style={{ height: '350px', minHeight: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={comparisonData} 
                    layout="vertical"
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                  >
                    <XAxis 
                      type="number" 
                      stroke="#ffffff80"
                      style={{ fontSize: '11px' }}
                    />
                    <YAxis 
                      dataKey="product" 
                      type="category" 
                      stroke="#ffffff80"
                      style={{ fontSize: '11px' }}
                      width={60}
                    />
                    <Tooltip 
                      cursor={{ fill: 'rgba(124, 179, 66, 0.1)' }}
                      contentStyle={{ 
                        backgroundColor: '#003f66',
                        border: '1px solid #7cb342',
                        borderRadius: '10px',
                        color: '#ffffff',
                        fontSize: '12px'
                      }}
                      formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue Potential']}
                    />
                    <Bar 
                      dataKey="totalPotential" 
                      radius={[0, 8, 8, 0]}
                    >
                      {comparisonData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Leaderboard Section */}
            <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-4 sm:p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <div className="p-2 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg shadow-lg">
                  <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-white" aria-hidden="true" />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white">Leaderboard</h2>
              </div>
              
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {comparisonData
                  .sort((a, b) => Number(b.totalPotential) - Number(a.totalPotential))
                  .map((item, index) => (
                    <div 
                      key={item.product} 
                      className={`relative overflow-hidden rounded-xl p-4 transition-all hover:scale-[1.02] ${
                        index === 0 
                          ? 'bg-gradient-to-r from-yellow-500/20 to-[#7cb342]/20 border-2 border-yellow-500/40' 
                          : 'bg-[#003f66]/70 border border-[#7cb342]/20'
                      }`}
                    >
                      {/* Rank Badge */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                            index === 0 
                              ? 'bg-gradient-to-br from-yellow-500 to-yellow-600 text-white shadow-lg' 
                              : index === 1
                              ? 'bg-gradient-to-br from-gray-400 to-gray-500 text-white'
                              : index === 2
                              ? 'bg-gradient-to-br from-orange-600 to-orange-700 text-white'
                              : 'bg-[#003f66] text-gray-400 border border-[#7cb342]/30'
                          }`}>
                            #{index + 1}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-white text-sm sm:text-base truncate">
                              {item.product}
                            </p>
                            <div className="flex items-center gap-1.5 mt-1">
                              <DollarSign className="w-3 h-3 text-[#9ccc65]" aria-hidden="true" />
                              <p className={`text-xs sm:text-sm font-semibold ${
                                index === 0 ? 'text-yellow-300' : 'text-[#9ccc65]'
                              }`}>
                                {Number(item.totalPotential).toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Winner Crown */}
                        {index === 0 && (
                          <Trophy className="w-5 h-5 text-yellow-500 flex-shrink-0 animate-bounce" style={{animationDuration: '2s'}} aria-hidden="true" />
                        )}
                      </div>
                    </div>
                ))}
              </div>

              {/* Summary Stats */}
              {topProduct && (
                <div className="mt-6 pt-4 border-t border-[#7cb342]/20">
                  <div className="bg-[#003f66]/50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Top Performer</p>
                    <p className="text-lg font-bold text-[#9ccc65]">{topProduct.product}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      ${Number(topProduct.totalPotential).toLocaleString()} potential
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty State */}
        {comparisonData.length === 0 && !loading && !error && (
          <div className="text-center py-16 sm:py-20 bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50">
            <div className="inline-flex p-5 sm:p-6 bg-[#003f66] rounded-2xl border border-[#7cb342]/20 mb-6 shadow-xl">
              <BarChart3 className="h-12 w-12 sm:h-16 sm:w-16 text-[#7cb342]" aria-hidden="true" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Ready to Compare</h3>
            <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto">
              Enter product IDs above to generate a comprehensive revenue comparison analysis
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 63, 102, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(124, 179, 66, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(124, 179, 66, 0.8);
        }
      `}</style>
    </div>
  );
}