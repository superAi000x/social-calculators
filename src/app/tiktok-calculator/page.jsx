'use client';
import { useState, useEffect } from 'react';
import { Music, Calculator, TrendingUp, Users, Eye, Video, ArrowLeft, Download, Copy, Gift, DollarSign } from 'lucide-react';

export default function TikTokCalculator() {
  const [inputs, setInputs] = useState({
    followers: '',
    monthlyViews: '',
    avgLikes: '',
    avgComments: '',
    avgShares: '',
    videosPerWeek: '7',
    liveStreamsPerWeek: '2',
    category: 'entertainment',
    country: 'US',
    currency: 'USD',
    creatorFundEligible: true
  });

  const [results, setResults] = useState({
    creatorFundEarnings: 0,
    brandDealRate: 0,
    liveGiftEarnings: 0,
    monthlyEarnings: 0,
    yearlyEarnings: 0,
    engagementRate: 0,
    viewsWorth: 0
  });

  const categories = {
    'entertainment': { multiplier: 1.0, name: 'Entertainment' },
    'dance': { multiplier: 1.2, name: 'Dance & Music' },
    'comedy': { multiplier: 1.1, name: 'Comedy & Skits' },
    'education': { multiplier: 1.4, name: 'Educational' },
    'lifestyle': { multiplier: 1.3, name: 'Lifestyle & Fashion' },
    'food': { multiplier: 1.2, name: 'Food & Cooking' },
    'sports': { multiplier: 1.1, name: 'Sports & Fitness' },
    'tech': { multiplier: 1.5, name: 'Technology' },
    'beauty': { multiplier: 1.4, name: 'Beauty & Skincare' },
    'pets': { multiplier: 0.9, name: 'Pets & Animals' }
  };

  const countries = {
    'US': { multiplier: 1.0, name: 'United States', flag: '🇺🇸', fundRate: 0.02 },
    'GB': { multiplier: 0.8, name: 'United Kingdom', flag: '🇬🇧', fundRate: 0.015 },
    'CA': { multiplier: 0.75, name: 'Canada', flag: '🇨🇦', fundRate: 0.015 },
    'AU': { multiplier: 0.7, name: 'Australia', flag: '🇦🇺', fundRate: 0.014 },
    'DE': { multiplier: 0.65, name: 'Germany', flag: '🇩🇪', fundRate: 0.012 },
    'FR': { multiplier: 0.6, name: 'France', flag: '🇫🇷', fundRate: 0.012 },
    'IN': { multiplier: 0.2, name: 'India', flag: '🇮🇳', fundRate: 0.008 },
    'BR': { multiplier: 0.25, name: 'Brazil', flag: '🇧🇷', fundRate: 0.008 },
    'MX': { multiplier: 0.3, name: 'Mexico', flag: '🇲🇽', fundRate: 0.01 }
  };

  const currencies = {
    'USD': { rate: 1, symbol: '$', name: 'US Dollar' },
    'INR': { rate: 83.12, symbol: '₹', name: 'Indian Rupee' },
    'EUR': { rate: 0.92, symbol: '€', name: 'Euro' },
    'GBP': { rate: 0.79, symbol: '£', name: 'British Pound' }
  };

  const calculateEarnings = () => {
    const followers = parseFloat(inputs.followers) || 0;
    const monthlyViews = parseFloat(inputs.monthlyViews) || 0;
    const likes = parseFloat(inputs.avgLikes) || 0;
    const comments = parseFloat(inputs.avgComments) || 0;
    const shares = parseFloat(inputs.avgShares) || 0;
    const videosPerWeek = parseFloat(inputs.videosPerWeek) || 0;
    const liveStreamsPerWeek = parseFloat(inputs.liveStreamsPerWeek) || 0;

    // Calculate engagement rate
    const engagementRate = followers > 0 ? ((likes + comments + (shares * 3)) / followers) * 100 : 0;
    
    // Creator Fund Earnings (very low rates, realistic to TikTok's actual payouts)
    const countryFundRate = countries[inputs.country]?.fundRate || 0.02;
    const creatorFundEarnings = inputs.creatorFundEligible && followers >= 10000 ? 
      (monthlyViews / 1000) * countryFundRate : 0;

    // Brand Deal Rates (based on follower count and engagement)
    const baseBrandRate = followers * 0.005; // Much lower than Instagram
    const categoryMultiplier = categories[inputs.category]?.multiplier || 1;
    const countryMultiplier = countries[inputs.country]?.multiplier || 1;
    const engagementMultiplier = Math.min(3.0, Math.max(0.3, engagementRate / 5)); // 5% engagement is baseline

    const brandDealRate = baseBrandRate * categoryMultiplier * countryMultiplier * engagementMultiplier;

    // Live Gift Earnings (varies greatly, this is a conservative estimate)
    const avgViewersPerLive = Math.min(followers * 0.05, 1000); // 5% of followers, max 1000
    const giftsPerViewer = 0.1; // 10% of viewers send gifts
    const avgGiftValue = 0.5; // Average gift value $0.50
    const liveGiftEarnings = liveStreamsPerWeek * 4 * avgViewersPerLive * giftsPerViewer * avgGiftValue;

    // Monthly brand deal estimation (assuming 20% of videos are sponsored)
    const monthlyBrandDeals = (videosPerWeek * 4 * 0.2) * brandDealRate;
    
    const totalMonthlyEarnings = creatorFundEarnings + monthlyBrandDeals + liveGiftEarnings;
    const currencyRate = currencies[inputs.currency]?.rate || 1;

    // Value per 1000 views
    const viewsWorth = monthlyViews > 0 ? (totalMonthlyEarnings / monthlyViews * 1000) : 0;

    setResults({
      creatorFundEarnings: (creatorFundEarnings * currencyRate).toFixed(2),
      brandDealRate: (brandDealRate * currencyRate).toFixed(0),
      liveGiftEarnings: (liveGiftEarnings * currencyRate).toFixed(0),
      monthlyEarnings: (totalMonthlyEarnings * currencyRate).toFixed(2),
      yearlyEarnings: (totalMonthlyEarnings * 12 * currencyRate).toFixed(0),
      engagementRate: engagementRate.toFixed(2),
      viewsWorth: (viewsWorth * currencyRate).toFixed(4)
    });
  };

  useEffect(() => {
    calculateEarnings();
  }, [inputs]);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const exportResults = () => {
    const data = `
TikTok Earnings Calculator Results
==================================
Followers: ${inputs.followers}
Monthly Views: ${inputs.monthlyViews}
Average Likes: ${inputs.avgLikes}
Average Comments: ${inputs.avgComments}
Average Shares: ${inputs.avgShares}
Videos per Week: ${inputs.videosPerWeek}
Live Streams per Week: ${inputs.liveStreamsPerWeek}
Category: ${categories[inputs.category]?.name}
Country: ${countries[inputs.country]?.name}
Creator Fund Eligible: ${inputs.creatorFundEligible ? 'Yes' : 'No'}

Results:
--------
Engagement Rate: ${results.engagementRate}%
Creator Fund Earnings: ${currencies[inputs.currency]?.symbol}${results.creatorFundEarnings}/month
Brand Deal Rate: ${currencies[inputs.currency]?.symbol}${results.brandDealRate} per video
Live Gift Earnings: ${currencies[inputs.currency]?.symbol}${results.liveGiftEarnings}/month
Monthly Earnings: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}
Yearly Earnings: ${currencies[inputs.currency]?.symbol}${results.yearlyEarnings}
Value per 1K Views: ${currencies[inputs.currency]?.symbol}${results.viewsWorth}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tiktok-earnings-calculation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    const text = `Brand Deal: ${currencies[inputs.currency]?.symbol}${results.brandDealRate} | Monthly: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-900">
      {/* Header */}
      <header className="bg-black shadow-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center text-gray-300 hover:text-blue-400 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </a>
              <div className="flex items-center space-x-2">
                <Music className="h-8 w-8 text-blue-400" />
                <span className="text-2xl font-bold text-white">TikTok Calculator</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Calculator className="h-6 w-6 text-blue-400 mr-2" />
                Account Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Users className="h-4 w-4 inline mr-1" />
                    Followers
                  </label>
                  <input
                    type="number"
                    value={inputs.followers}
                    onChange={(e) => handleInputChange('followers', e.target.value)}
                    placeholder="e.g. 100000"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Eye className="h-4 w-4 inline mr-1" />
                    Monthly Views
                  </label>
                  <input
                    type="number"
                    value={inputs.monthlyViews}
                    onChange={(e) => handleInputChange('monthlyViews', e.target.value)}
                    placeholder="e.g. 1000000"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Average Likes per Video
                  </label>
                  <input
                    type="number"
                    value={inputs.avgLikes}
                    onChange={(e) => handleInputChange('avgLikes', e.target.value)}
                    placeholder="e.g. 5000"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Average Comments per Video
                  </label>
                  <input
                    type="number"
                    value={inputs.avgComments}
                    onChange={(e) => handleInputChange('avgComments', e.target.value)}
                    placeholder="e.g. 200"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Average Shares per Video
                  </label>
                  <input
                    type="number"
                    value={inputs.avgShares}
                    onChange={(e) => handleInputChange('avgShares', e.target.value)}
                    placeholder="e.g. 100"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Video className="h-4 w-4 inline mr-1" />
                    Videos per Week
                  </label>
                  <input
                    type="number"
                    value={inputs.videosPerWeek}
                    onChange={(e) => handleInputChange('videosPerWeek', e.target.value)}
                    placeholder="e.g. 7"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Live Streams per Week
                  </label>
                  <input
                    type="number"
                    value={inputs.liveStreamsPerWeek}
                    onChange={(e) => handleInputChange('liveStreamsPerWeek', e.target.value)}
                    placeholder="e.g. 2"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Content Category
                  </label>
                  <select
                    value={inputs.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    {Object.entries(categories).map(([key, category]) => (
                      <option key={key} value={key} className="bg-gray-700">{category.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-400 mt-1">Different categories have different earning potentials</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Primary Country
                  </label>
                  <select
                    value={inputs.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    {Object.entries(countries).map(([key, country]) => (
                      <option key={key} value={key} className="bg-gray-700">{country.flag} {country.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Currency
                  </label>
                  <select
                    value={inputs.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    {Object.entries(currencies).map(([key, currency]) => (
                      <option key={key} value={key} className="bg-gray-700">{currency.symbol} {currency.name}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="creatorFund"
                      checked={inputs.creatorFundEligible}
                      onChange={(e) => handleInputChange('creatorFundEligible', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="creatorFund" className="text-sm text-gray-300">
                      Eligible for TikTok Creator Fund (10K+ followers, 18+ years)
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-600 via-blue-800 to-black rounded-2xl shadow-lg p-8 text-white border border-blue-500/20">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Earning Breakdown
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Engagement Rate</div>
                  <div className="text-2xl font-bold">{results.engagementRate}%</div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80 flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      Creator Fund/Month
                    </div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.creatorFundEarnings}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Brand Deal Rate</div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.brandDealRate}
                    </div>
                    <div className="text-xs opacity-60">per sponsored video</div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80 flex items-center">
                      <Gift className="h-4 w-4 mr-1" />
                      Live Gifts/Month
                    </div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.liveGiftEarnings}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs opacity-70">Per 1K Views</div>
                    <div className="text-sm font-semibold">
                      {currencies[inputs.currency]?.symbol}{results.viewsWorth}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-sm opacity-80">Monthly Total</div>
                    <div className="text-2xl font-bold">
                      {currencies[inputs.currency]?.symbol}{results.monthlyEarnings}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-3 mt-3">
                    <div className="text-xs opacity-70">Yearly Potential</div>
                    <div className="text-lg font-semibold">
                      {currencies[inputs.currency]?.symbol}{results.yearlyEarnings}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 bg-white/20 hover:bg-white/30 rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center justify-center"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </button>
                  <button
                    onClick={exportResults}
                    className="flex-1 bg-white/20 hover:bg-white/30 rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center justify-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </button>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-white mb-4">💡 Tips to Increase Earnings</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Create viral content to maximize views</li>
                <li>• Go live regularly to earn from gifts</li>
                <li>• Join the Creator Fund if you're eligible</li>
                <li>• Partner with brands for sponsored content</li>
                <li>• Post consistently to grow your following</li>
                <li>• Use trending sounds and hashtags</li>
                <li>• Engage with your audience in comments</li>
                <li>• Cross-promote on other platforms</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}