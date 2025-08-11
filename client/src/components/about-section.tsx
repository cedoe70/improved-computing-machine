export default function AboutSection() {
  const stats = [
    { value: "10M+", label: "Trusted Users", color: "text-primary" },
    { value: "150+", label: "Countries Served", color: "text-accent" },
    { value: "$2.5B", label: "Daily Volume", color: "text-warning" },
    { value: "99.9%", label: "Uptime", color: "text-purple-400" }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Building the Future of 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent ml-2">
                Finance
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-6">
              Since 2018, CryptoFlow has been at the forefront of the cryptocurrency revolution, 
              providing secure, reliable, and innovative solutions for digital asset trading and management.
            </p>
            <p className="text-gray-400 text-lg mb-8">
              Our mission is to democratize access to cryptocurrency markets and empower individuals 
              worldwide to participate in the decentralized economy with confidence and ease.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index}>
                  <h3 className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {stat.value}
                  </h3>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern cryptocurrency trading office with multiple monitors displaying charts" 
              className="rounded-xl shadow-2xl w-full h-auto" 
            />
            
            {/* Floating elements */}
            <div className="absolute -top-8 -left-8 w-16 h-16 bg-primary/20 rounded-full animate-pulse-slow"></div>
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-accent/20 rounded-full animate-pulse-slow" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
