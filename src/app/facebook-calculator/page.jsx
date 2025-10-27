'use client';
import { useState, useEffect } from 'react';
import { Facebook, Calculator, TrendingUp, Users, Eye, Video, ArrowLeft, Download, Copy, DollarSign, Star, Tv } from 'lucide-react';

export default function FacebookCalculator() {
  const [inputs, setInputs] = useState({
    followers: '',
    monthlyViews: '',
    avgLikes: '',
    avgComments: '',
    avgShares: '',
    postsPerWeek: '5',
    videosPerWeek: '3',
    liveStreamsPerMonth: '4',
    pageCategory: 'lifestyle',
    country: 'US',
    currency: 'USD',
    monetizationEnabled: true,
    fanSubscriptionsEnabled: false
  });

  const [results, setResults] = useState({
    adBreaksEarnings: 0,
    brandContentEarnings: 0,
    fanSubscriptionEarnings: 0,
    monthlyEarnings: 0,
    yearlyEarnings: 0,
    engagementRate: 0,
    cpm: 0
  });

  const pageCategories = {
    'lifestyle': { multiplier: 1.0, name: 'Lifestyle', cpm: 2.0 },
    'entertainment': { multiplier: 0.9, name: 'Entertainment', cpm: 1.8 },
    'news': { multiplier: 1.1, name: 'News & Media', cpm: 2.2 },
    'sports': { multiplier: 1.0, name: 'Sports', cpm: 2.0 },
    'gaming': { multiplier: 0.8, name: 'Gaming', cpm: 1.6 },
    'tech': { multiplier: 1.3, name: 'Technology', cpm: 2.6 },
    'business': { multiplier: 1.4, name: 'Business & Finance', cpm: 2.8 },
    'health': { multiplier: 1.2, name: 'Health & Wellness', cpm: 2.4 },
    'education': { multiplier: 1.1, name: 'Education', cpm: 2.2 },
    'food': { multiplier: 1.1, name: 'Food & Cooking', cpm: 2.2 }
  };

  const countries = {
    'US': { multiplier: 1.0, name: 'United States', flag: '🇺🇸' },
    'GB': { multiplier: 0.85, name: 'United Kingdom', flag: '🇬🇧' },
    'CA': { multiplier: 0.8, name: 'Canada', flag: '🇨🇦' },
    'AU': { multiplier: 0.75, name: 'Australia', flag: '🇦🇺' },
    'DE': { multiplier: 0.7, name: 'Germany', flag: '🇩🇪' },
    'FR': { multiplier: 0.65, name: 'France', flag: '🇫🇷' },
    'IN': { multiplier: 0.15, name: 'India', flag: '🇮🇳' },
    'BR': { multiplier: 0.25, name: 'Brazil', flag: '🇧🇷' },
    'MX': { multiplier: 0.3, name: 'Mexico', flag: '🇲🇽' },
    'PH': { multiplier: 0.2, name: 'Philippines', flag: '🇵🇭' }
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
    const postsPerWeek = parseFloat(inputs.postsPerWeek) || 0;
    const videosPerWeek = parseFloat(inputs.videosPerWeek) || 0;
    const liveStreamsPerMonth = parseFloat(inputs.liveStreamsPerMonth) || 0;

    // Calculate engagement rate
    const totalEngagement = likes + comments + (shares * 2); // Shares count double
    const engagementRate = followers > 0 ? (totalEngagement / followers) * 100 : 0;
    
    // Base CPM calculation
    const baseCPM = pageCategories[inputs.pageCategory]?.cpm || 2.0;
    const countryMultiplier = countries[inputs.country]?.multiplier || 1;
    const categoryMultiplier = pageCategories[inputs.pageCategory]?.multiplier || 1;
    const finalCPM = baseCPM * countryMultiplier * categoryMultiplier;

    // Ad Breaks Earnings (Facebook's in-stream ads)
    const adBreaksEarnings = inputs.monetizationEnabled && followers >= 1000 ? 
      (monthlyViews / 1000) * finalCPM * 0.55 : 0; // Facebook takes 45%

    // Brand Content Earnings
    const baseBrandRate = followers * 0.003; // Lower than Instagram
    const engagementMultiplier = Math.min(2.5, Math.max(0.4, engagementRate / 4)); // 4% engagement baseline
    const brandContentRate = baseBrandRate * categoryMultiplier * countryMultiplier * engagementMultiplier;
    
    // Monthly brand content estimation (20% of posts are sponsored)
    const monthlyBrandContent = (postsPerWeek * 4 * 0.2) * brandContentRate;

    // Fan Subscription Earnings
    const avgSubscriptionPrice = 5; // Average $5/month
    const subscriptionConversionRate = 0.02; // 2% of followers subscribe
    const fanSubscriptionEarnings = inputs.fanSubscriptionsEnabled && followers >= 10000 ? 
      followers * subscriptionConversionRate * avgSubscriptionPrice * 0.7 : 0; // Facebook takes 30%

    const totalMonthlyEarnings = adBreaksEarnings + monthlyBrandContent + fanSubscriptionEarnings;
    const currencyRate = currencies[inputs.currency]?.rate || 1;

    setResults({
      adBreaksEarnings: (adBreaksEarnings * currencyRate).toFixed(2),
      brandContentEarnings: (monthlyBrandContent * currencyRate).toFixed(0),
      fanSubscriptionEarnings: (fanSubscriptionEarnings * currencyRate).toFixed(0),
      monthlyEarnings: (totalMonthlyEarnings * currencyRate).toFixed(2),
      yearlyEarnings: (totalMonthlyEarnings * 12 * currencyRate).toFixed(0),
      engagementRate: engagementRate.toFixed(2),
      cpm: (finalCPM * currencyRate).toFixed(2)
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
Facebook Earnings Calculator Results
====================================
Followers: ${inputs.followers}
Monthly Views: ${inputs.monthlyViews}
Average Likes: ${inputs.avgLikes}
Average Comments: ${inputs.avgComments}
Average Shares: ${inputs.avgShares}
Posts per Week: ${inputs.postsPerWeek}
Videos per Week: ${inputs.videosPerWeek}
Live Streams per Month: ${inputs.liveStreamsPerMonth}
Page Category: ${pageCategories[inputs.pageCategory]?.name}
Country: ${countries[inputs.country]?.name}
Monetization Enabled: ${inputs.monetizationEnabled ? 'Yes' : 'No'}
Fan Subscriptions: ${inputs.fanSubscriptionsEnabled ? 'Yes' : 'No'}

Results:
--------
Engagement Rate: ${results.engagementRate}%
CPM: ${currencies[inputs.currency]?.symbol}${results.cpm}
Ad Breaks Earnings: ${currencies[inputs.currency]?.symbol}${results.adBreaksEarnings}/month
Brand Content Earnings: ${currencies[inputs.currency]?.symbol}${results.brandContentEarnings}/month
Fan Subscription Earnings: ${currencies[inputs.currency]?.symbol}${results.fanSubscriptionEarnings}/month
Monthly Earnings: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}
Yearly Earnings: ${currencies[inputs.currency]?.symbol}${results.yearlyEarnings}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'facebook-earnings-calculation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    const text = `Ad Breaks: ${currencies[inputs.currency]?.symbol}${results.adBreaksEarnings} | Monthly: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </a>
              <div className="flex items-center space-x-2">
                <Facebook className="h-8 w-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">Facebook Calculator</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calculator className="h-6 w-6 text-blue-600 mr-2" />
                Page Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="h-4 w-4 inline mr-1" />
                    Page Followers
                  </label>
                  <input
                    type="number"
                    value={inputs.followers}
                    onChange={(e) => handleInputChange('followers', e.target.value)}
                    placeholder="e.g. 25000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Eye className="h-4 w-4 inline mr-1" />
                    Monthly Video Views
                  </label>
                  <input
                    type="number"
                    value={inputs.monthlyViews}
                    onChange={(e) => handleInputChange('monthlyViews', e.target.value)}
                    placeholder="e.g. 500000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average Likes per Post
                  </label>
                  <input
                    type="number"
                    value={inputs.avgLikes}
                    onChange={(e) => handleInputChange('avgLikes', e.target.value)}
                    placeholder="e.g. 1000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average Comments per Post
                  </label>
                  <input
                    type="number"
                    value={inputs.avgComments}
                    onChange={(e) => handleInputChange('avgComments', e.target.value)}
                    placeholder="e.g. 50"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average Shares per Post
                  </label>
                  <input
                    type="number"
                    value={inputs.avgShares}
                    onChange={(e) => handleInputChange('avgShares', e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Posts per Week
                  </label>
                  <input
                    type="number"
                    value={inputs.postsPerWeek}
                    onChange={(e) => handleInputChange('postsPerWeek', e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Video className="h-4 w-4 inline mr-1" />
                    Videos per Week
                  </label>
                  <input
                    type="number"
                    value={inputs.videosPerWeek}
                    onChange={(e) => handleInputChange('videosPerWeek', e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Tv className="h-4 w-4 inline mr-1" />
                    Live Streams per Month
                  </label>
                  <input
                    type="number"
                    value={inputs.liveStreamsPerMonth}
                    onChange={(e) => handleInputChange('liveStreamsPerMonth', e.target.value)}
                    placeholder="e.g. 4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Page Category
                  </label>
                  <select
                    value={inputs.pageCategory}
                    onChange={(e) => handleInputChange('pageCategory', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {Object.entries(pageCategories).map(([key, category]) => (
                      <option key={key} value={key}>{category.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Different categories have different CPM rates</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Country
                  </label>
                  <select
                    value={inputs.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {Object.entries(countries).map(([key, country]) => (
                      <option key={key} value={key}>{country.flag} {country.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Currency
                  </label>
                  <select
                    value={inputs.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {Object.entries(currencies).map(([key, currency]) => (
                      <option key={key} value={key}>{currency.symbol} {currency.name}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="monetization"
                      checked={inputs.monetizationEnabled}
                      onChange={(e) => handleInputChange('monetizationEnabled', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="monetization" className="text-sm text-gray-700">
                      Facebook Monetization Enabled (1K+ followers, eligible regions)
                    </label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="fanSubscriptions"
                      checked={inputs.fanSubscriptionsEnabled}
                      onChange={(e) => handleInputChange('fanSubscriptionsEnabled', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="fanSubscriptions" className="text-sm text-gray-700">
                      Fan Subscriptions Enabled (10K+ followers)
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Revenue Breakdown
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Engagement Rate</div>
                  <div className="text-2xl font-bold">{results.engagementRate}%</div>
                </div>

                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Effective CPM</div>
                  <div className="text-xl font-bold">
                    {currencies[inputs.currency]?.symbol}{results.cpm}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80 flex items-center">
                      <Tv className="h-4 w-4 mr-1" />
                      Ad Breaks/Month
                    </div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.adBreaksEarnings}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Brand Content/Month</div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.brandContentEarnings}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80 flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Fan Subscriptions/Month
                    </div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.fanSubscriptionEarnings}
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
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">💡 Tips to Increase Earnings</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Create engaging video content for Ad Breaks</li>
                <li>• Enable all monetization features available</li>
                <li>• Post consistently to grow your audience</li>
                <li>• Use Facebook Live to connect with fans</li>
                <li>• Partner with brands for sponsored content</li>
                <li>• Enable fan subscriptions for recurring revenue</li>
                <li>• Focus on high-engagement content formats</li>
                <li>• Cross-promote your Facebook page on other platforms</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}