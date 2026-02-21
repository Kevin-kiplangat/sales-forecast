import React, { useEffect, useState } from "react";
import { api, endpoints } from "../services/api.js";
import { Activity, AlertCircle, Target, Cpu, Home as HomeIcon, TrendingUp, Calendar } from "lucide-react";

const MetricCard = ({ title, value, subtext, icon: Icon, gradient, trend }) => (
  <div className="group relative bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-5 sm:p-6 overflow-hidden hover:border-[#7cb342] hover:shadow-2xl hover:shadow-[#7cb342]/20 transition-all">
    
    {/* Hover gradient overlay */}
    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
    
    <div className="relative z-10">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs sm:text-sm text-gray-300 font-medium">{title}</p>
        <div className={`p-2.5 sm:p-3 bg-gradient-to-br ${gradient} rounded-xl shadow-lg group-hover:scale-110 transition-transform`}>
          <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" aria-hidden="true" />
        </div>
      </div>
      
      <div className="flex items-baseline gap-2 mb-2">
        <p className="text-3xl sm:text-4xl font-bold text-white">{value}</p>
        {trend && (
          <span className={`text-sm font-semibold ${trend > 0 ? 'text-[#9ccc65]' : 'text-red-400'}`}>
            {trend > 0 ? '↑' : '↓'}
          </span>
        )}
      </div>
      
      <p className="text-xs sm:text-sm text-gray-400">{subtext}</p>
    </div>
  </div>
);

const StatusBadge = ({ status, label }) => {
  const colors = {
    excellent: 'bg-[#7cb342]/20 border-[#7cb342]/40 text-[#9ccc65]',
    good: 'bg-[#9ccc65]/20 border-[#9ccc65]/40 text-[#aed581]',
    fair: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300',
    low: 'bg-[#7cb342]/20 border-[#7cb342]/40 text-[#9ccc65]',
    moderate: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300',
    high: 'bg-red-500/20 border-red-500/40 text-red-300'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-semibold border ${colors[status] || colors.fair}`}>
      {label}
    </span>
  );
};

export default function ModelMetrics() {
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(endpoints.metrics)
      .then((res) => {
        setMetrics(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response && err.response.status === 404) {
          setError("Metrics not found. Please ensure the model has been trained.");
        } else {
          setError("Error loading metrics. Please try again later.");
        }
        setLoading(false);
      });
  }, []);

  const getAccuracyLevel = (accuracy) => {
    const percent = accuracy * 100;
    if (percent >= 85) return { status: 'excellent', label: 'Excellent' };
    if (percent >= 70) return { status: 'good', label: 'Good' };
    return { status: 'fair', label: 'Fair' };
  };

  const getErrorLevel = (wmape) => {
    const percent = wmape * 100;
    if (percent < 10) return { status: 'low', label: 'Low' };
    if (percent < 20) return { status: 'moderate', label: 'Moderate' };
    return { status: 'high', label: 'High' };
  };

  const modelAge = metrics ? Math.floor((new Date() - new Date(metrics.last_trained)) / (1000 * 60 * 60 * 24)) : 0;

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
                    alt="Aspyr Labs Logo" 
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  />
                </div>
              </div>
              <div className="hidden sm:block">
                <h2 className="text-xl sm:text-2xl font-bold">
                  <span className="text-[#9ccc65]">Aspyr</span>
                  <span className="text-white">Labs</span>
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
          <span className="text-white font-medium">Model Metrics</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-br from-[#7cb342] to-[#558b2f] shadow-lg">
            <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Model Health & Performance</h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">Real-time metrics and system status</p>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-500/10 border border-red-400/30 rounded-xl p-4 mb-6 flex items-start gap-3" role="alert">
            <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-[#7cb342]/30 border-t-[#7cb342] rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400 text-sm">Loading metrics...</p>
            </div>
          </div>
        ) : metrics && (
          <>
            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              
              <MetricCard
                title="Forecast Accuracy"
                value={`${(metrics.accuracy * 100).toFixed(2)}%`}
                subtext="Model precision score"
                icon={Target}
                gradient="from-[#7cb342] to-[#9ccc65]"
              />

              <MetricCard
                title="Error Rate (WMAPE)"
                value={`${(metrics.wmape * 100).toFixed(2)}%`}
                subtext="Weighted mean absolute error"
                icon={AlertCircle}
                gradient="from-[#558b2f] to-[#7cb342]"
              />

              <MetricCard
                title="Model Version"
                value={metrics.model_version}
                subtext={`Trained: ${new Date(metrics.last_trained).toLocaleDateString()}`}
                icon={Cpu}
                gradient="from-[#9ccc65] to-[#aed581]"
              />
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              
              {/* Model Status Card */}
              <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-5 sm:p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-[#7cb342] to-[#558b2f] rounded-xl shadow-lg">
                    <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-white" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">System Status</h2>
                </div>
                
                <div className="bg-[#003f66]/70 rounded-xl p-4 sm:p-5 border border-[#7cb342]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="relative flex items-center gap-2">
                      <div className="h-3 w-3 bg-[#7cb342] rounded-full animate-pulse"></div>
                      <div className="absolute h-3 w-3 bg-[#7cb342] rounded-full animate-ping"></div>
                    </div>
                    <p className="text-white font-semibold text-sm sm:text-base">Model Status: Active</p>
                  </div>
                  
                  <p className="text-gray-400 text-xs sm:text-sm mb-4 leading-relaxed">
                    The model is currently operational and generating high-quality predictions with optimal performance metrics.
                  </p>
                  
                  <div className="flex items-center gap-2 text-[#9ccc65] text-xs sm:text-sm">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>All systems operational</span>
                  </div>
                </div>
              </div>

              {/* Performance Summary Card */}
              <div className="bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm rounded-2xl border-2 border-[#005a8c]/50 p-5 sm:p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-[#7cb342] to-[#558b2f] rounded-xl shadow-lg">
                    <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-white" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">Performance Summary</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-[#003f66]/70 rounded-xl p-4 border border-[#7cb342]/20">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-xs sm:text-sm">Accuracy Level</span>
                      <StatusBadge {...getAccuracyLevel(metrics.accuracy)} />
                    </div>
                  </div>
                  
                  <div className="bg-[#003f66]/70 rounded-xl p-4 border border-[#7cb342]/20">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-xs sm:text-sm">Error Rate</span>
                      <StatusBadge {...getErrorLevel(metrics.wmape)} />
                    </div>
                  </div>
                  
                  <div className="bg-[#003f66]/70 rounded-xl p-4 border border-[#7cb342]/20">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-xs sm:text-sm">Model Age</span>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#9ccc65]" aria-hidden="true" />
                        <span className="text-[#9ccc65] font-semibold text-xs sm:text-sm">
                          {modelAge} {modelAge === 1 ? 'day' : 'days'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 sm:mt-8 bg-[#7cb342]/10 border border-[#7cb342]/30 rounded-xl p-4">
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                <strong className="text-[#9ccc65]">Performance Insights:</strong> The model maintains high accuracy through continuous monitoring and periodic retraining. Regular updates ensure predictions remain aligned with current market trends.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}