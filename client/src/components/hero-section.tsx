import { Shield, Users, Clock } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-20"></div>
      <div className="absolute inset-0 bg-gray-900/50"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-accent/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-warning/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            The Future of
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent ml-4">
              Digital Assets
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Trade, invest, and manage your cryptocurrency portfolio with confidence. 
            Join millions of users who trust CryptoFlow for their digital asset journey.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105">
              Start Trading Now
            </button>
            <button className="w-full sm:w-auto border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-lg text-lg font-semibold hover:border-primary hover:text-primary transition-all">
              Learn More
            </button>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <Shield className="text-accent h-5 w-5" />
              <span>Bank-level Security</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="text-accent h-5 w-5" />
              <span>10M+ Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="text-accent h-5 w-5" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
