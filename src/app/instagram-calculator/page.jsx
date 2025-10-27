'use client';
import { useState, useEffect } from 'react';
import { Instagram, Calculator, TrendingUp, Users, Heart, Camera, ArrowLeft, Download, Copy, Image } from 'lucide-react';

export default function InstagramCalculator() {
  const [inputs, setInputs] = useState({
    followers: '',
    avgLikes: '',
    avgComments: '',
    postsPerWeek: '5',
    storiesPerDay: '3',
    reelsPerWeek: '3',
    niche: 'lifestyle',
    accountType: 'personal',
    geography: 'US',
    currency: 'USD'
  });

  const [results, setResults] = useState({
    sponsoredPostRate: 0,
    storyRate: 0,
    reelRate: 0,
    monthlyEarnings: 0,
    yearlyEarnings: 0,
    engagementRate: 0
  });

  const niches = {
    'lifestyle': { multiplier: 1.0, name: 'Lifestyle', cpm: 2.5 },
    'fashion': { multiplier: 1.4, name: 'Fashion & Beauty', cpm: 3.2 },
    'fitness': { multiplier: 1.2, name: 'Health & Fitness', cpm: 2.8 },
    'food': { multiplier: 1.1, name: 'Food & Travel', cpm: 2.6 },
    'tech': { multiplier: 1.6, name: 'Technology', cpm: 4.1 },
    'finance': { multiplier: 1.8, name: 'Finance & Business', cpm: 4.8 },
    'parenting': { multiplier: 1.3, name: 'Parenting & Family', cpm: 3.0 },
    'pets': { multiplier: 0.9, name: 'Pets & Animals', cpm: 2.2 },
    'entertainment': { multiplier: 0.8, name: 'Entertainment', cpm: 2.0 }
  };

  const accountTypes = {
    'personal': { multiplier: 1.0, name: 'Personal/Creator' },
    'business': { multiplier: 1.2, name: 'Business' },
    'verified': { multiplier: 1.5, name: 'Verified Account' }
  };

  const geographies = {
    'US': { multiplier: 1.0, name: 'United States', flag: '🇺🇸' },
    'GB': { multiplier: 0.9, name: 'United Kingdom', flag: '🇬🇧' },
    'CA': { multiplier: 0.85, name: 'Canada', flag: '🇨🇦' },
    'AU': { multiplier: 0.8, name: 'Australia', flag: '🇦🇺' },
    'DE': { multiplier: 0.75, name: 'Germany', flag: '🇩🇪' },
    'IN': { multiplier: 0.3, name: 'India', flag: '🇮🇳' },
    'BR': { multiplier: 0.4, name: 'Brazil', flag: '🇧🇷' },
    'MX': { multiplier: 0.35, name: 'Mexico', flag: '🇲🇽' }
  };

  const currencies = {
    'USD': { rate: 1, symbol: '$', name: 'US Dollar' },
    'INR': { rate: 83.12, symbol: '₹', name: 'Indian Rupee' },
    'EUR': { rate: 0.92, symbol: '€', name: 'Euro' },
    'GBP': { rate: 0.79, symbol: '£', name: 'British Pound' }
  };

  const calculateEarnings = () => {
    const followers = parseFloat(inputs.followers) || 0;
    const likes = parseFloat(inputs.avgLikes) || 0;
    const comments = parseFloat(inputs.avgComments) || 0;
    const postsPerWeek = parseFloat(inputs.postsPerWeek) || 0;
    const storiesPerDay = parseFloat(inputs.storiesPerDay) || 0;
    const reelsPerWeek = parseFloat(inputs.reelsPerWeek) || 0;

    // Calculate engagement rate
    const engagementRate = followers > 0 ? ((likes + comments) / followers) * 100 : 0;
    
    // Base rates per 1000 followers
    const basePostRate = followers * 0.01; // $0.01 per follower for sponsored posts
    const baseStoryRate = basePostRate * 0.7; // Stories typically pay 70% of post rate
    const baseReelRate = basePostRate * 1.3; // Reels pay 30% more due to higher engagement

    // Apply multipliers
    const nicheMultiplier = niches[inputs.niche]?.multiplier || 1;
    const accountMultiplier = accountTypes[inputs.accountType]?.multiplier || 1;
    const geoMultiplier = geographies[inputs.geography]?.multiplier || 1;
    const engagementMultiplier = Math.min(2.0, Math.max(0.5, engagementRate / 3)); // 3% engagement is baseline

    const totalMultiplier = nicheMultiplier * accountMultiplier * geoMultiplier * engagementMultiplier;

    const sponsoredPostRate = basePostRate * totalMultiplier;
    const storyRate = baseStoryRate * totalMultiplier;
    const reelRate = baseReelRate * totalMultiplier;

    // Monthly earnings estimation (assuming 50% of content is sponsored)
    const monthlySponsored = (postsPerWeek * 4 * 0.5) * sponsoredPostRate;
    const monthlyStories = (storiesPerDay * 30 * 0.3) * storyRate; // 30% of stories are sponsored
    const monthlyReels = (reelsPerWeek * 4 * 0.4) * reelRate; // 40% of reels are sponsored

    const totalMonthlyEarnings = monthlySponsored + monthlyStories + monthlyReels;
    const currencyRate = currencies[inputs.currency]?.rate || 1;

    setResults({
      sponsoredPostRate: (sponsoredPostRate * currencyRate).toFixed(0),
      storyRate: (storyRate * currencyRate).toFixed(0),
      reelRate: (reelRate * currencyRate).toFixed(0),
      monthlyEarnings: (totalMonthlyEarnings * currencyRate).toFixed(0),
      yearlyEarnings: (totalMonthlyEarnings * 12 * currencyRate).toFixed(0),
      engagementRate: engagementRate.toFixed(2)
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
Instagram Earnings Calculator Results
=====================================
Followers: ${inputs.followers}
Average Likes: ${inputs.avgLikes}
Average Comments: ${inputs.avgComments}
Posts per Week: ${inputs.postsPerWeek}
Stories per Day: ${inputs.storiesPerDay}
Reels per Week: ${inputs.reelsPerWeek}
Niche: ${niches[inputs.niche]?.name}
Account Type: ${accountTypes[inputs.accountType]?.name}
Geography: ${geographies[inputs.geography]?.name}

Results:
--------
Engagement Rate: ${results.engagementRate}%
Sponsored Post Rate: ${currencies[inputs.currency]?.symbol}${results.sponsoredPostRate}
Story Rate: ${currencies[inputs.currency]?.symbol}${results.storyRate}
Reel Rate: ${currencies[inputs.currency]?.symbol}${results.reelRate}
Monthly Earnings: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}
Yearly Earnings: ${currencies[inputs.currency]?.symbol}${results.yearlyEarnings}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'instagram-earnings-calculation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    const text = `Post: ${currencies[inputs.currency]?.symbol}${results.sponsoredPostRate} | Monthly: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center text-gray-600 hover:text-purple-600 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </a>
              <div className="flex items-center space-x-2">
                <Instagram className="h-8 w-8 text-purple-600" />
                <span className="text-2xl font-bold text-gray-900">Instagram Calculator</span>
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
                <Calculator className="h-6 w-6 text-purple-600 mr-2" />
                Account Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="h-4 w-4 inline mr-1" />
                    Followers
                  </label>
                  <input
                    type="number"
                    value={inputs.followers}
                    onChange={(e) => handleInputChange('followers', e.target.value)}
                    placeholder="e.g. 50000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Heart className="h-4 w-4 inline mr-1" />
                    Average Likes per Post
                  </label>
                  <input
                    type="number"
                    value={inputs.avgLikes}
                    onChange={(e) => handleInputChange('avgLikes', e.target.value)}
                    placeholder="e.g. 2500"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                    placeholder="e.g. 150"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Camera className="h-4 w-4 inline mr-1" />
                    Posts per Week
                  </label>
                  <input
                    type="number"
                    value={inputs.postsPerWeek}
                    onChange={(e) => handleInputChange('postsPerWeek', e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stories per Day
                  </label>
                  <input
                    type="number"
                    value={inputs.storiesPerDay}
                    onChange={(e) => handleInputChange('storiesPerDay', e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Image className="h-4 w-4 inline mr-1" />
                    Reels per Week
                  </label>
                  <input
                    type="number"
                    value={inputs.reelsPerWeek}
                    onChange={(e) => handleInputChange('reelsPerWeek', e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content Niche
                  </label>
                  <select
                    value={inputs.niche}
                    onChange={(e) => handleInputChange('niche', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {Object.entries(niches).map(([key, niche]) => (
                      <option key={key} value={key}>{niche.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Different niches have different earning potentials</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Account Type
                  </label>
                  <select
                    value={inputs.accountType}
                    onChange={(e) => handleInputChange('accountType', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {Object.entries(accountTypes).map(([key, type]) => (
                      <option key={key} value={key}>{type.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Geography
                  </label>
                  <select
                    value={inputs.geography}
                    onChange={(e) => handleInputChange('geography', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {Object.entries(geographies).map(([key, geo]) => (
                      <option key={key} value={key}>{geo.flag} {geo.name}</option>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
            <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Earning Rates
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Engagement Rate</div>
                  <div className="text-2xl font-bold">{results.engagementRate}%</div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Sponsored Post</div>
                    <div className="text-xl font-bold">
                      {currencies[inputs.currency]?.symbol}{results.sponsoredPostRate}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Story Rate</div>
                    <div className="text-xl font-bold">
                      {currencies[inputs.currency]?.symbol}{results.storyRate}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Reel Rate</div>
                    <div className="text-xl font-bold">
                      {currencies[inputs.currency]?.symbol}{results.reelRate}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-sm opacity-80">Monthly Potential</div>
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
                <li>• Post consistently to maintain engagement</li>
                <li>• Use Instagram Reels - they typically pay more</li>
                <li>• Partner with brands that match your niche</li>
                <li>• Engage with your audience regularly</li>
                <li>• Create high-quality, authentic content</li>
                <li>• Use relevant hashtags to reach new audiences</li>
                <li>• Consider becoming a verified account</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}