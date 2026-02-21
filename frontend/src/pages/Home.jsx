import { Link } from "react-router";
import { TrendingUp, History, Zap, BarChart3, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002940] via-[#003f66] to-[#004d7a] relative overflow-hidden">
      
      {/* Enhanced animated background with subtle movement */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4zIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0aDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNFYwSDR2NEgwdjJoNHY0aDJWNmg0VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')] animate-pulse"></div>
      </div>
      
      {/* Premium gradient orbs with animation */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#7cb342]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-32 right-10 w-96 h-96 bg-[#9ccc65]/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      
      {/* Modern Navbar with glass morphism effect */}
      <nav className="relative z-20 backdrop-blur-md bg-[#003f66]/80 border-b border-[#7cb342]/30 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section with enhanced styling */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative group">
                {/* Glow effect on hover */}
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
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                  <span className="text-[#9ccc65]">Sales</span>
                  <span className="text-white">Forecast</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#7cb342] font-medium">ML-powered Analytics Platform</p>
              </div>
              {/* Mobile title */}
              <div className="sm:hidden">
                <h2 className="text-lg font-bold tracking-tight">
                  <span className="text-[#9ccc65]">Sales</span>
                  <span className="text-white">Forecast</span>
                </h2>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content with improved spacing */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        
        {/* Dashboard Header with better typography */}
        <div className="text-center mb-8 sm:mb-12 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7cb342]/10 border border-[#7cb342]/30 rounded-full mb-4 sm:mb-6">
            <Activity className="w-4 h-4 text-[#9ccc65] animate-pulse" />
            <span className="text-xs sm:text-sm text-[#9ccc65] font-medium">AI-Powered Intelligence</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
            <span className="text-white">Welcome to </span>
            <span className="text-[#9ccc65] block sm:inline">Sales Prediction Dashboard</span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Harness machine learning to forecast sales, analyze trends, and make data-driven business decisions
          </p>
        </div>

        {/* Cards Grid with improved responsive layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full max-w-6xl">
          <Card 
            title="Sales Forecast" 
            path="/forecast" 
            icon={<TrendingUp className="w-6 h-6 sm:w-7 sm:h-7" />} 
            description="AI-powered predictions for future demand and revenue trends"
            color="from-[#7cb342] to-[#558b2f]"
          />
          <Card 
            title="Sales History" 
            path="/history" 
            icon={<History className="w-6 h-6 sm:w-7 sm:h-7" />} 
            description="Deep-dive analysis of historical performance and patterns"
            color="from-[#9ccc65] to-[#7cb342]"
          />
          
          <Card 
            title="Live Forecast" 
            path="/live" 
            icon={<Zap className="w-6 h-6 sm:w-7 sm:h-7" />} 
            description="Real-time model retraining with latest market data"
            color="from-[#aed581] to-[#9ccc65]"
          />
          <Card 
            title="Model Metrics" 
            path="/metrics" 
            icon={<BarChart3 className="w-6 h-6 sm:w-7 sm:h-7" />} 
            description="Performance analytics, accuracy scores, and KPIs"
            color="from-[#8bc34a] to-[#689f38]"
          />
          <Card 
            title="Business Intelligence" 
            path="/dashboard" 
            icon={<Activity className="w-6 h-6 sm:w-7 sm:h-7" />} 
            description="Multi-product revenue comparison and strategic insights"
            color="from-[#7cb342] to-[#558b2f]"
            featured
          />
        </div>

        {/* Footer info */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-xs sm:text-sm text-gray-400">
            Powered by advanced machine learning algorithms
          </p>
        </div>
      </div>
    </div>
  );
}

function Card({ title, path, icon, description, color, featured = false }) {
  return (
    <Link to={path} className={featured ? "sm:col-span-2 lg:col-span-1" : ""}>
      <div 
        className="group relative bg-gradient-to-br from-[#004d7a]/60 to-[#003f66]/60 backdrop-blur-sm p-5 sm:p-6 rounded-2xl border-2 border-[#005a8c]/50 hover:border-[#7cb342] shadow-xl hover:shadow-2xl hover:shadow-[#7cb342]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer overflow-hidden min-h-[180px] sm:min-h-[200px] flex flex-col"
        role="button"
        tabIndex={0}
        aria-label={`Navigate to ${title}`}
      >
        
        {/* Gradient overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
        
        {/* Animated border shimmer */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-[-1px] bg-gradient-to-r from-transparent via-[#7cb342]/50 to-transparent blur-sm animate-pulse"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex-grow flex flex-col">
          {/* Icon badge with gradient */}
          <div className={`inline-flex self-start p-2.5 sm:p-3 rounded-xl bg-gradient-to-br ${color} mb-3 sm:mb-4 shadow-lg group-hover:shadow-2xl group-hover:shadow-[#7cb342]/30 group-hover:scale-110 transition-all duration-300`}>
            <div className="text-white">
              {icon}
            </div>
          </div>
          
          {/* Title with improved typography */}
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#9ccc65] transition-colors leading-tight">
            {title}
          </h2>
          
          {/* Description with better readability */}
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4 flex-grow">
            {description}
          </p>
          
          {/* Call to action */}
          <div className="flex items-center font-semibold text-[#9ccc65] group-hover:gap-3 gap-2 transition-all duration-300 text-sm">
            <span>Explore</span>
            <svg 
              className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}