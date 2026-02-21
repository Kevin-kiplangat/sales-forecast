import React, { useState } from "react";
import { api, endpoints } from "../services/api.js";
import { Zap, Home as HomeIcon, AlertCircle, CheckCircle, Info } from "lucide-react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, YAxis, CartesianGrid } from "recharts";

export default function LiveForecast() {
  const [productId, setProductId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleLiveUpdate = async () => {
    if (!productId.trim()) {
      setError("Please enter a Product ID");
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);
    
    try {
      const res = await api.post(endpoints.live(productId.toUpperCase()));
      setResult(res.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("Product not found. Please check the Product ID.");
      } else {
        setError("Error triggering live forecast. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleLiveUpdate();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002940] via-[#003f66] to-[#004d7a] relative overflow-hidden">
      
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4zIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0aDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNFYwSDR2NEgwdjJoNHY0aDJWNmg0VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')] animate-pulse"></div>
      </div>

      {/* Pulsing gradient orbs for "live" feel */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#7cb342]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-32 right-10 w-96 h-96 bg-[#9ccc65]/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>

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
                  <span className="text-white"> Forecast</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#7cb342]">Analytics Platform</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-4xl mx-auto">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm mb-4 sm:mb-6" aria-label="Breadcrumb">
          <a href="/" className="text-gray-400 hover:text-[#9ccc65] transition-colors flex items-center gap-1">
            <HomeIcon className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Home</span>
          </a>
          <span className="text-gray-600">/</span>
          <span className="text-white font-medium">Live Forecast</span>
        </nav>

        {/* Header with "Live" indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-3">
            <div className="relative p-2 sm:p-2.5 rounded-xl bg-gradient-to-br from-[#7cb342] to-[#558b2f] shadow-lg">
              <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              {/* Live pulse indicator */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Live Model Retraining</h1>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 mt-1">Real-time forecast generation</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mb-6 bg-gradient-to-r from-[#7cb342]/10 to-[#9ccc65]/10 border border-[#7cb342]/30 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#9ccc65] flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-[#9ccc65] text-sm leading-relaxed">
              <strong className="font-semibold">Note:</strong> This feature triggers real-time model retraining on existing database history. Future updates will support CSV uploads for new products.
            </p>
          </div>
        </div>

        {/* Input Card */}
        <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-4 sm:p-6 shadow-xl">
          
          {/* Input Section */}
          <div className="mb-6">
            <label htmlFor="productIdLive" className="block text-white text-sm font-medium mb-2 flex items-center gap-2">
              <span>Product ID</span>
              {loading && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#7cb342]/20 border border-[#7cb342]/30 rounded-full text-xs text-[#9ccc65]">
                  <div className="w-1.5 h-1.5 bg-[#9ccc65] rounded-full animate-pulse"></div>
                  Processing
                </span>
              )}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="productIdLive"
                type="text"
                value={productId}
                onChange={(e) => setProductId(e.target.value.toUpperCase())}
                onKeyPress={handleKeyPress}
                disabled={loading}
                placeholder="Enter product ID..."
                className="flex-1 bg-[#003f66] border border-[#7cb342]/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#7cb342] focus:ring-2 focus:ring-[#7cb342]/20 disabled:opacity-50 uppercase transition-all"
                aria-label="Enter product ID for live forecast"
              />
              <button
                onClick={handleLiveUpdate}
                disabled={loading || !productId.trim()}
                className="px-6 py-3 bg-gradient-to-r from-[#7cb342] to-[#558b2f] text-white font-semibold rounded-xl hover:from-[#8bc34a] hover:to-[#689f38] hover:shadow-lg hover:shadow-[#7cb342]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                aria-label="Generate live forecast"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true"></div>
                    <span>Retraining...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5" aria-hidden="true" />
                    <span>Generate Forecast</span>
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

          {/* Success State */}
          {result && (
            <div className="space-y-4 animate-fadeIn">
              {/* Success Message */}
              <div className="bg-[#7cb342]/10 border border-[#7cb342]/30 rounded-xl p-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#9ccc65] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[#9ccc65] text-sm">{result.message}</p>
              </div>

              {/* Chart Section */}
              <div className="bg-[#003f66]/70 border border-[#7cb342]/20 rounded-xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base sm:text-lg font-bold text-white">Forecast Preview</h3>
                  <div className="px-3 py-1 bg-[#7cb342]/20 border border-[#7cb342]/30 rounded-full">
                    <p className="text-xs text-[#9ccc65] font-medium">Next 4 Years</p>
                  </div>
                </div>
                
                <div className="bg-[#002640] rounded-lg p-3 sm:p-4" style={{ height: '250px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={result.forecast}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
                      <XAxis 
                        dataKey="date" 
                        stroke="#ffffff60"
                        style={{ fontSize: '10px' }}
                        angle={-45}
                        textAnchor="end"
                        height={60}
                      />
                      <YAxis 
                        stroke="#ffffff60"
                        style={{ fontSize: '10px' }}
                        width={50}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#003f66',
                          border: '1px solid #7cb342',
                          borderRadius: '8px',
                          color: '#ffffff',
                          fontSize: '12px'
                        }}
                        formatter={(value) => [`${Math.round(value)} units`, 'Forecast']}
                        cursor={{ stroke: '#7cb342', strokeWidth: 1 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="sales" 
                        stroke="#9ccc65" 
                        strokeWidth={2.5} 
                        dot={{ fill: '#7cb342', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, fill: '#9ccc65' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Summary Stats */}
                <div className="mt-4 pt-4 border-t border-[#7cb342]/20 grid grid-cols-2 gap-3">
                  <div className="bg-[#003f66]/50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Total Forecast</p>
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {result.forecast.reduce((acc, item) => acc + item.sales, 0).toFixed(0)}
                    </p>
                    <p className="text-xs text-[#9ccc65]">units</p>
                  </div>
                  <div className="bg-[#003f66]/50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Data Points</p>
                    <p className="text-lg sm:text-xl font-bold text-white">
                      {result.forecast.length}
                    </p>
                    <p className="text-xs text-[#9ccc65]">predictions</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}