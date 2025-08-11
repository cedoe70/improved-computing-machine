import { Shield, Zap, TrendingUp, Smartphone, DollarSign, Headphones } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Military-Grade Security",
      description: "Your assets are protected with advanced encryption, multi-signature wallets, and cold storage solutions trusted by institutions worldwide.",
      color: "text-primary",
      bgColor: "bg-primary/20 group-hover:bg-primary/30"
    },
    {
      icon: Zap,
      title: "Lightning-Fast Trading",
      description: "Execute trades in milliseconds with our high-performance matching engine and low-latency infrastructure for optimal trading outcomes.",
      color: "text-accent",
      bgColor: "bg-accent/20 group-hover:bg-accent/30"
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      description: "Make informed decisions with professional charting tools, technical indicators, and real-time market analysis powered by AI.",
      color: "text-warning",
      bgColor: "bg-warning/20 group-hover:bg-warning/30"
    },
    {
      icon: Smartphone,
      title: "Mobile Trading",
      description: "Trade on-the-go with our award-winning mobile apps for iOS and Android, featuring full functionality and seamless synchronization.",
      color: "text-purple-400",
      bgColor: "bg-purple-500/20 group-hover:bg-purple-500/30"
    },
    {
      icon: DollarSign,
      title: "Low Fees",
      description: "Maximize your profits with industry-leading low trading fees starting at 0.1% and volume-based discounts for active traders.",
      color: "text-green-400",
      bgColor: "bg-green-500/20 group-hover:bg-green-500/30"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Get help whenever you need it with our round-the-clock customer support via chat, email, and phone from cryptocurrency experts.",
      color: "text-blue-400",
      bgColor: "bg-blue-500/20 group-hover:bg-blue-500/30"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose CryptoFlow?</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Experience the most advanced and secure cryptocurrency trading platform 
            with cutting-edge features designed for both beginners and professionals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group bg-gray-900 rounded-xl p-8 hover:bg-gray-750 transition-all duration-300 hover:transform hover:scale-105 border border-gray-700 hover:border-primary/50"
              >
                <div className={`w-16 h-16 ${feature.bgColor} rounded-lg flex items-center justify-center mb-6 transition-colors`}>
                  <IconComponent className={`${feature.color} text-2xl h-8 w-8`} />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
