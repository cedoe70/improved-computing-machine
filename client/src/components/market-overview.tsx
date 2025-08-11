import { Coins, ArrowUpDown, PieChart, Layers } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

type CryptoPriceData = {
  symbol: string
  name: string
  price: string
  change: string
  isPositive: boolean
  marketCap: string
  volume: string
  rank: number
}

type MarketStats = {
  totalMarketCap: string
  volume24h: string
  btcDominance: string
  activeCryptocurrencies: number
}

export default function MarketOverview() {
  const { data: marketData = [], isLoading: pricesLoading } = useQuery<CryptoPriceData[]>({
    queryKey: ['/api/crypto/prices'],
    queryFn: async () => {
      const response = await fetch('/api/crypto/prices')
      if (!response.ok) {
        throw new Error('Failed to fetch crypto prices')
      }
      return response.json()
    }
  })

  const { data: marketStats, isLoading: statsLoading } = useQuery<MarketStats>({
    queryKey: ['/api/market/stats'],
    queryFn: async () => {
      const response = await fetch('/api/market/stats')
      if (!response.ok) {
        throw new Error('Failed to fetch market stats')
      }
      return response.json()
    }
  })

  const getColorForCrypto = (symbol: string) => {
    const colors: Record<string, string> = {
      BTC: "bg-orange-500",
      ETH: "bg-blue-500",
      BNB: "bg-yellow-500",
      ADA: "bg-blue-400",
      SOL: "bg-purple-500"
    }
    return colors[symbol] || "bg-gray-500"
  }

  return (
    <section id="markets" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Market Overview</h2>
          <p className="text-gray-400 text-lg">Real-time cryptocurrency market data and analytics</p>
        </div>
        
        {/* Market Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass-morphism rounded-xl p-6 text-center">
            <Coins className="text-primary text-3xl mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2">
              {statsLoading ? "Loading..." : marketStats?.totalMarketCap || "$1.7T"}
            </h3>
            <p className="text-gray-400">Total Market Cap</p>
          </div>
          <div className="glass-morphism rounded-xl p-6 text-center">
            <ArrowUpDown className="text-accent text-3xl mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2">
              {statsLoading ? "Loading..." : marketStats?.volume24h || "$89.2B"}
            </h3>
            <p className="text-gray-400">24h Volume</p>
          </div>
          <div className="glass-morphism rounded-xl p-6 text-center">
            <PieChart className="text-warning text-3xl mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2">
              {statsLoading ? "Loading..." : marketStats?.btcDominance || "51.2%"}
            </h3>
            <p className="text-gray-400">BTC Dominance</p>
          </div>
          <div className="glass-morphism rounded-xl p-6 text-center">
            <Layers className="text-purple-400 text-3xl mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2">
              {statsLoading ? "Loading..." : marketStats?.activeCryptocurrencies || 2384}
            </h3>
            <p className="text-gray-400">Active Cryptocurrencies</p>
          </div>
        </div>
        
        {/* Market Table */}
        <div className="bg-gray-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-700">
            <h3 className="text-xl font-semibold">Top Cryptocurrencies</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-750">
                <tr className="text-left text-gray-400">
                  <th className="px-6 py-4 font-medium">#</th>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Price</th>
                  <th className="px-6 py-4 font-medium">24h %</th>
                  <th className="px-6 py-4 font-medium">Market Cap</th>
                  <th className="px-6 py-4 font-medium">Volume (24h)</th>
                </tr>
              </thead>
              <tbody>
                {pricesLoading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                      Loading market data...
                    </td>
                  </tr>
                ) : (
                  marketData.map((coin) => (
                    <tr key={coin.rank} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                      <td className="px-6 py-4 text-gray-400">{coin.rank}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 ${getColorForCrypto(coin.symbol)} rounded-full flex items-center justify-center`}>
                            <span className="text-white font-bold text-xs">
                              {coin.symbol.slice(0, 3)}
                            </span>
                          </div>
                          <div>
                            <div className="font-semibold">{coin.name}</div>
                            <div className="text-gray-400 text-sm">{coin.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold">{coin.price}</td>
                      <td className="px-6 py-4">
                        <span className={`font-medium ${coin.isPositive ? 'text-accent' : 'text-danger'}`}>
                          {coin.change}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-300">{coin.marketCap}</td>
                      <td className="px-6 py-4 text-gray-300">{coin.volume}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
