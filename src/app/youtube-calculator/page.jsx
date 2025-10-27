'use client';
import { useState, useEffect } from 'react';
import { Play, Calculator, TrendingUp, Eye, Users, DollarSign, ArrowLeft, Download, Copy } from 'lucide-react';

export default function YouTubeCalculator() {
  const [inputs, setInputs] = useState({
    subscribers: '',
    monthlyViews: '',
    rpm: '2.5',
    engagementRate: '5',
    videosPerMonth: '10',
    category: 'entertainment',
    country: 'US',
    currency: 'USD'
  });

  const [results, setResults] = useState({
    monthlyEarnings: 0,
    yearlyEarnings: 0,
    perVideoEarnings: 0,
    perViewEarnings: 0
  });

  const categories = {
    'entertainment': { multiplier: 1.0, name: 'Entertainment' },
    'education': { multiplier: 1.3, name: 'Education' },
    'technology': { multiplier: 1.5, name: 'Technology' },
    'finance': { multiplier: 1.8, name: 'Finance' },
    'gaming': { multiplier: 0.9, name: 'Gaming' },
    'lifestyle': { multiplier: 1.1, name: 'Lifestyle' },
    'business': { multiplier: 1.4, name: 'Business' },
    'health': { multiplier: 1.2, name: 'Health & Fitness' }
  };

  const countries = {
    'US': { multiplier: 1.0, name: 'United States', flag: '🇺🇸' },
    'IN': { multiplier: 0.3, name: 'India', flag: '🇮🇳' },
    'GB': { multiplier: 1.2, name: 'United Kingdom', flag: '🇬🇧' },
    'CA': { multiplier: 1.1, name: 'Canada', flag: '🇨🇦' },
    'AU': { multiplier: 1.15, name: 'Australia', flag: '🇦🇺' },
    'DE': { multiplier: 0.9, name: 'Germany', flag: '🇩🇪' },
    'FR': { multiplier: 0.85, name: 'France', flag: '🇫🇷' },
    'BR': { multiplier: 0.4, name: 'Brazil', flag: '🇧🇷' }
  };

  const currencies = {
    'USD': { rate: 1, symbol: '$', name: 'US Dollar' },
    'INR': { rate: 83.12, symbol: '₹', name: 'Indian Rupee' },
    'EUR': { rate: 0.92, symbol: '€', name: 'Euro' },
    'GBP': { rate: 0.79, symbol: '£', name: 'British Pound' }
  };

  const calculateEarnings = () => {
    const views = parseFloat(inputs.monthlyViews) || 0;
    const rpm = parseFloat(inputs.rpm) || 0;
    const engagement = parseFloat(inputs.engagementRate) / 100 || 0;
    const videosPerMonth = parseFloat(inputs.videosPerMonth) || 1;
    
    const categoryMultiplier = categories[inputs.category]?.multiplier || 1;
    const countryMultiplier = countries[inputs.country]?.multiplier || 1;
    const engagementMultiplier = 1 + (engagement - 0.05);
    
    const baseMonthlyEarnings = (views * rpm / 1000) * categoryMultiplier * countryMultiplier * engagementMultiplier;
    const currencyRate = currencies[inputs.currency]?.rate || 1;
    
    const monthlyEarnings = baseMonthlyEarnings * currencyRate;
    const yearlyEarnings = monthlyEarnings * 12;
    const perVideoEarnings = monthlyEarnings / videosPerMonth;
    const perViewEarnings = monthlyEarnings / views;

    setResults({
      monthlyEarnings: monthlyEarnings.toFixed(2),
      yearlyEarnings: yearlyEarnings.toFixed(2),
      perVideoEarnings: perVideoEarnings.toFixed(2),
      perViewEarnings: perViewEarnings.toFixed(4)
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
YouTube Earnings Calculator Results
===================================
Subscribers: ${inputs.subscribers}
Monthly Views: ${inputs.monthlyViews}
RPM: $${inputs.rpm}
Engagement Rate: ${inputs.engagementRate}%
Videos per Month: ${inputs.videosPerMonth}
Category: ${categories[inputs.category]?.name}
Country: ${countries[inputs.country]?.name}

Results:
--------
Monthly Earnings: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}
Yearly Earnings: ${currencies[inputs.currency]?.symbol}${results.yearlyEarnings}
Per Video Earnings: ${currencies[inputs.currency]?.symbol}${results.perVideoEarnings}
Per View Earnings: ${currencies[inputs.currency]?.symbol}${results.perViewEarnings}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'youtube-earnings-calculation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    const text = `Monthly: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings} | Yearly: ${currencies[inputs.currency]?.symbol}${results.yearlyEarnings}`;
    try {
      await navigator.clipboard.writeText(text);
      // Could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center text-gray-600 hover:text-red-600 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </a>
              <div className="flex items-center space-x-2">
                <Play className="h-8 w-8 text-red-600" />
                <span className="text-2xl font-bold text-gray-900">YouTube Calculator</span>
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
                <Calculator className="h-6 w-6 text-red-600 mr-2" />
                Channel Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="h-4 w-4 inline mr-1" />
                    Subscribers
                  </label>
                  <input
                    type="number"
                    value={inputs.subscribers}
                    onChange={(e) => handleInputChange('subscribers', e.target.value)}
                    placeholder="e.g. 10000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Eye className="h-4 w-4 inline mr-1" />
                    Monthly Views
                  </label>
                  <input
                    type="number"
                    value={inputs.monthlyViews}
                    onChange={(e) => handleInputChange('monthlyViews', e.target.value)}
                    placeholder="e.g. 100000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <DollarSign className="h-4 w-4 inline mr-1" />
                    RPM (Revenue per Mille)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={inputs.rpm}
                    onChange={(e) => handleInputChange('rpm', e.target.value)}
                    placeholder="e.g. 2.5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Average RPM ranges from $0.5 to $5</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TrendingUp className="h-4 w-4 inline mr-1" />
                    Engagement Rate (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={inputs.engagementRate}
                    onChange={(e) => handleInputChange('engagementRate', e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Higher engagement can increase earnings</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Videos per Month
                  </label>
                  <input
                    type="number"
                    value={inputs.videosPerMonth}
                    onChange={(e) => handleInputChange('videosPerMonth', e.target.value)}
                    placeholder="e.g. 10"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content Category
                  </label>
                  <select
                    value={inputs.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    {Object.entries(categories).map(([key, category]) => (
                      <option key={key} value={key}>{category.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Different categories have different RPM rates</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Country
                  </label>
                  <select
                    value={inputs.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    {Object.entries(currencies).map(([key, currency]) => (
                      <option key={key} value={key}>{currency.symbol} {currency.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Earnings Estimate
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Monthly Earnings</div>
                  <div className="text-3xl font-bold">
                    {currencies[inputs.currency]?.symbol}{results.monthlyEarnings}
                  </div>
                </div>

                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Yearly Earnings</div>
                  <div className="text-2xl font-bold">
                    {currencies[inputs.currency]?.symbol}{results.yearlyEarnings}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs opacity-70">Per Video</div>
                    <div className="text-lg font-semibold">
                      {currencies[inputs.currency]?.symbol}{results.perVideoEarnings}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs opacity-70">Per View</div>
                    <div className="text-lg font-semibold">
                      {currencies[inputs.currency]?.symbol}{results.perViewEarnings}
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
                <li>• Create content in high-RPM categories like Finance or Tech</li>
                <li>• Target audiences from high-value countries (US, UK, Canada)</li>
                <li>• Improve engagement with better thumbnails and titles</li>
                <li>• Upload consistently to grow your subscriber base</li>
                <li>• Use YouTube Shorts to increase overall views</li>
                <li>• Enable all monetization features (memberships, Super Chat)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}