export default function PriceTicker() {
  const cryptoData = [
    { symbol: "BTC", price: "$43,250.00", change: "+2.34%", isPositive: true },
    { symbol: "ETH", price: "$2,650.00", change: "+1.87%", isPositive: true },
    { symbol: "BNB", price: "$315.40", change: "-0.92%", isPositive: false },
    { symbol: "ADA", price: "$0.48", change: "+3.21%", isPositive: true },
    { symbol: "SOL", price: "$95.30", change: "+5.67%", isPositive: true },
  ];

  return (
    <div className="bg-gray-800 border-y border-gray-700 py-4 overflow-hidden">
      <div className="flex animate-pulse space-x-8 text-sm">
        {cryptoData.map((crypto, index) => (
          <div key={index} className="flex items-center space-x-2 whitespace-nowrap">
            <span className="font-semibold">{crypto.symbol}</span>
            <span className={crypto.isPositive ? "text-accent" : "text-danger"}>
              {crypto.price}
            </span>
            <span className={`text-xs ${crypto.isPositive ? "text-accent" : "text-danger"}`}>
              {crypto.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
