import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addAsset } from '../features/portfolioSlice';
import toast from 'react-hot-toast';
import { FaArrowLeft, FaPlus } from 'react-icons/fa';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const CoinDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [chartData, setChartData] = useState([]);
  const [coinData, setCoinData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // For Portfolio Modal/Form
  const [showAddForm, setShowAddForm] = useState(false);
  const [quantity, setQuantity] = useState('');
  const [buyPrice, setBuyPrice] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [chartRes, coinRes] = await Promise.all([
          fetch(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7`),
          fetch(`https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`)
        ]);

        if (!chartRes.ok || !coinRes.ok) throw new Error('Failed to fetch coin details. API rate limit exceeded.');

        const chartJson = await chartRes.json();
        const coinJson = await coinRes.json();

        const formattedData = chartJson.prices.map((item) => {
          const date = new Date(item[0]);
          return {
            time: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' + date.getHours() + ':00',
            price: item[1],
          };
        });

        setChartData(formattedData);
        setCoinData(coinJson);
        setBuyPrice(coinJson.market_data.current_price.usd.toString());
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleAddToPortfolio = (e) => {
    e.preventDefault();
    if (!quantity || isNaN(quantity) || quantity <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }
    if (!buyPrice || isNaN(buyPrice) || buyPrice <= 0) {
      toast.error('Please enter a valid buy price');
      return;
    }

    dispatch(addAsset({
      id: coinData.id,
      name: coinData.name,
      symbol: coinData.symbol,
      image: coinData.image.small,
      quantity: parseFloat(quantity),
      buyPrice: parseFloat(buyPrice),
    }));

    toast.success(`${coinData.name} added to portfolio!`);
    setShowAddForm(false);
    setQuantity('');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!coinData) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
      >
        <FaArrowLeft className="mr-2" /> Back
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
        <div className="flex items-center gap-4">
          <img src={coinData.image.large} alt={coinData.name} className="w-16 h-16 rounded-full shadow-md" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              {coinData.name} 
              <span className="text-sm font-normal text-gray-500 dark:text-gray-400 uppercase bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded">
                {coinData.symbol}
              </span>
            </h1>
            <div className="text-2xl font-semibold mt-1 text-gray-900 dark:text-white">
              ${coinData.market_data.current_price.usd.toLocaleString()}
              <span className={`text-sm ml-3 ${coinData.market_data.price_change_percentage_24h > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {coinData.market_data.price_change_percentage_24h > 0 ? '+' : ''}
                {coinData.market_data.price_change_percentage_24h?.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition-all transform hover:scale-105 active:scale-95"
        >
          <FaPlus /> Add to Portfolio
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-blue-100 dark:border-slate-700 animate-slide-down">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add {coinData.name} Transaction</h3>
          <form onSubmit={handleAddToPortfolio} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Quantity</label>
              <input 
                type="number" 
                step="any"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 0.5"
                className="w-full rounded-md border-gray-300 dark:border-slate-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:text-white px-4 py-2 border"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Buy Price (USD)</label>
              <input 
                type="number" 
                step="any"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                className="w-full rounded-md border-gray-300 dark:border-slate-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:text-white px-4 py-2 border"
                required
              />
            </div>
            <div className="flex items-end">
              <button 
                type="submit"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
        <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Price Trend (Past 7 Days)</h2>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
              <XAxis 
                dataKey="time" 
                tick={{fill: '#6B7280', fontSize: 12}}
                tickMargin={10}
                minTickGap={30}
              />
              <YAxis 
                domain={['auto', 'auto']}
                tick={{fill: '#6B7280', fontSize: 12}}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
                width={80}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#60A5FA' }}
                formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Price']}
                labelStyle={{ color: '#94A3B8', marginBottom: '4px' }}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: '#3B82F6', stroke: '#fff', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CoinDetail;
