import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeAsset, updateAssetQuantity } from '../features/portfolioSlice';
import { Link } from 'react-router-dom';
import { FaTrash, FaEdit, FaChartLine } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Portfolio = () => {
  const portfolio = useSelector((state) => state.portfolio.items);
  const dispatch = useDispatch();
  const [currentPrices, setCurrentPrices] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPrices = async () => {
      if (portfolio.length === 0) return;
      setLoading(true);
      try {
        const ids = portfolio.map(item => item.id).join(',');
        const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);
        if (!response.ok) throw new Error('Failed to fetch live prices.');
        const data = await response.json();
        setCurrentPrices(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, [portfolio]);

  const handleRemove = (id) => {
    dispatch(removeAsset(id));
    toast.success('Asset removed from portfolio');
  };

  const calculateTotalValue = () => {
    return portfolio.reduce((acc, item) => {
      const currentPrice = currentPrices[item.id]?.usd || 0;
      return acc + (item.quantity * currentPrice);
    }, 0);
  };

  const calculateTotalCost = () => {
    return portfolio.reduce((acc, item) => {
      return acc + (item.quantity * item.buyPrice);
    }, 0);
  };

  const totalValue = calculateTotalValue();
  const totalCost = calculateTotalCost();
  const totalProfit = totalValue - totalCost;
  const profitPercentage = totalCost > 0 ? (totalProfit / totalCost) * 100 : 0;

  if (portfolio.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center animate-fade-in">
        <div className="bg-gray-100 dark:bg-slate-800 p-8 rounded-full mb-6">
          <FaChartLine className="text-6xl text-gray-400 dark:text-gray-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your Portfolio is Empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Start tracking your crypto investments by adding coins from the market.</p>
        <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition-all font-medium">
          Explore Market
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Portfolio Summary Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl flex-1 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10">
            <FaChartLine className="text-9xl transform translate-x-4 -translate-y-4" />
          </div>
          <div className="relative z-10">
            <h2 className="text-blue-100 font-medium mb-1">Total Balance</h2>
            <div className="text-4xl font-bold mb-4">
              ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            
            <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-blue-500/30">
              <div>
                <div className="text-blue-200 text-sm mb-1">Total Cost</div>
                <div className="font-semibold text-lg">
                  ${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              <div>
                <div className="text-blue-200 text-sm mb-1">Total Profit/Loss</div>
                <div className={`font-semibold text-lg flex items-center ${totalProfit >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                  {totalProfit >= 0 ? '+' : ''}${totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  <span className="text-sm ml-2 bg-white/20 px-2 py-0.5 rounded-full">
                    {profitPercentage >= 0 ? '+' : ''}{profitPercentage.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assets List */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-100 dark:border-slate-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-700/50 flex justify-between items-center">
          <h3 className="font-bold text-gray-900 dark:text-white">Your Assets</h3>
          {loading && <span className="text-xs text-blue-500 animate-pulse">Updating live prices...</span>}
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
            <thead className="bg-gray-50 dark:bg-slate-700/30">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price/Holdings</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Profit/Loss</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
              {portfolio.map((item) => {
                const currentPrice = currentPrices[item.id]?.usd || 0;
                const currentValue = item.quantity * currentPrice;
                const totalCost = item.quantity * item.buyPrice;
                const profit = currentValue - totalCost;
                const profitPercent = totalCost > 0 ? (profit / totalCost) * 100 : 0;
                
                return (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link to={`/coin/${item.id}`} className="flex items-center group">
                        <img className="h-10 w-10 rounded-full" src={item.image} alt={item.name} />
                        <div className="ml-4">
                          <div className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors">
                            {item.name}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 uppercase">
                            {item.quantity} {item.symbol}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        ${currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Current: ${currentPrice.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Avg Buy: ${item.buyPrice.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`text-sm font-bold ${profit >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {profit >= 0 ? '+' : ''}${profit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <div className={`text-xs mt-1 ${profit >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {profitPercent >= 0 ? '+' : ''}{profitPercent.toFixed(2)}%
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                      <button 
                        onClick={() => handleRemove(item.id)}
                        className="text-red-500 hover:text-red-700 dark:hover:text-red-400 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        title="Remove from portfolio"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
