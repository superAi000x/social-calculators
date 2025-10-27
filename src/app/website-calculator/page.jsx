'use client';
import { useState, useEffect } from 'react';
import { Globe, Calculator, TrendingUp, Eye, Users, MousePointer, ArrowLeft, Download, Copy, DollarSign, BarChart3, Target } from 'lucide-react';

export default function WebsiteCalculator() {
  const [inputs, setInputs] = useState({
    monthlyPageviews: '',
    uniqueVisitors: '',
    avgCTR: '1.5',
    avgCPC: '0.50',
    avgCPM: '2.00',
    bounceRate: '50',
    sessionsPerUser: '2',
    pageviewsPerSession: '3',
    siteCategory: 'general',
    trafficSource: 'organic',
    geography: 'US',
    currency: 'USD',
    adsenseEnabled: true,
    affiliateEnabled: false,
    sponsoredEnabled: false
  });

  const [results, setResults] = useState({
    adSenseEarnings: 0,
    affiliateEarnings: 0,
    sponsoredEarnings: 0,
    totalMonthlyEarnings: 0,
    yearlyEarnings: 0,
    rpmValue: 0,
    effectiveCPM: 0
  });

  const siteCategories = {
    'general': { multiplier: 1.0, name: 'General/Lifestyle', cpm: 2.0, cpc: 0.4 },
    'tech': { multiplier: 1.8, name: 'Technology', cpm: 3.6, cpc: 1.2 },
    'finance': { multiplier: 2.2, name: 'Finance & Insurance', cpm: 4.4, cpc: 2.5 },
    'health': { multiplier: 1.9, name: 'Health & Medicine', cpm: 3.8, cpc: 1.8 },
    'business': { multiplier: 1.7, name: 'Business & B2B', cpm: 3.4, cpc: 1.5 },
    'travel': { multiplier: 1.3, name: 'Travel & Tourism', cpm: 2.6, cpc: 0.8 },
    'food': { multiplier: 1.1, name: 'Food & Cooking', cpm: 2.2, cpc: 0.5 },
    'fashion': { multiplier: 1.2, name: 'Fashion & Beauty', cpm: 2.4, cpc: 0.6 },
    'education': { multiplier: 1.4, name: 'Education', cpm: 2.8, cpc: 0.9 },
    'gaming': { multiplier: 0.8, name: 'Gaming', cpm: 1.6, cpc: 0.3 },
    'entertainment': { multiplier: 0.9, name: 'Entertainment', cpm: 1.8, cpc: 0.3 },
    'news': { multiplier: 1.0, name: 'News & Media', cpm: 2.0, cpc: 0.4 }
  };

  const trafficSources = {
    'organic': { multiplier: 1.0, name: 'Organic Search (SEO)' },
    'paid': { multiplier: 1.2, name: 'Paid Search (PPC)' },
    'social': { multiplier: 0.7, name: 'Social Media' },
    'direct': { multiplier: 1.1, name: 'Direct Traffic' },
    'referral': { multiplier: 0.9, name: 'Referral Traffic' },
    'email': { multiplier: 1.3, name: 'Email Marketing' }
  };

  const geographies = {
    'US': { multiplier: 1.0, name: 'United States', flag: '🇺🇸' },
    'GB': { multiplier: 0.85, name: 'United Kingdom', flag: '🇬🇧' },
    'CA': { multiplier: 0.8, name: 'Canada', flag: '🇨🇦' },
    'AU': { multiplier: 0.75, name: 'Australia', flag: '🇦🇺' },
    'DE': { multiplier: 0.7, name: 'Germany', flag: '🇩🇪' },
    'FR': { multiplier: 0.65, name: 'France', flag: '🇫🇷' },
    'JP': { multiplier: 0.9, name: 'Japan', flag: '🇯🇵' },
    'NL': { multiplier: 0.8, name: 'Netherlands', flag: '🇳🇱' },
    'IN': { multiplier: 0.1, name: 'India', flag: '🇮🇳' },
    'BR': { multiplier: 0.2, name: 'Brazil', flag: '🇧🇷' }
  };

  const currencies = {
    'USD': { rate: 1, symbol: '$', name: 'US Dollar' },
    'INR': { rate: 83.12, symbol: '₹', name: 'Indian Rupee' },
    'EUR': { rate: 0.92, symbol: '€', name: 'Euro' },
    'GBP': { rate: 0.79, symbol: '£', name: 'British Pound' }
  };

  const calculateEarnings = () => {
    const monthlyPageviews = parseFloat(inputs.monthlyPageviews) || 0;
    const uniqueVisitors = parseFloat(inputs.uniqueVisitors) || 0;
    const ctr = parseFloat(inputs.avgCTR) / 100 || 0.015;
    const cpc = parseFloat(inputs.avgCPC) || 0.5;
    const cpm = parseFloat(inputs.avgCPM) || 2.0;
    const bounceRate = parseFloat(inputs.bounceRate) / 100 || 0.5;
    const sessionsPerUser = parseFloat(inputs.sessionsPerUser) || 2;
    const pageviewsPerSession = parseFloat(inputs.pageviewsPerSession) || 3;

    // Get multipliers
    const categoryMultiplier = siteCategories[inputs.siteCategory]?.multiplier || 1;
    const trafficMultiplier = trafficSources[inputs.trafficSource]?.multiplier || 1;
    const geoMultiplier = geographies[inputs.geography]?.multiplier || 1;
    const qualityMultiplier = (1 - bounceRate) * 1.5; // Lower bounce rate = higher quality

    const totalMultiplier = categoryMultiplier * trafficMultiplier * geoMultiplier * qualityMultiplier;

    // Calculate effective rates
    const effectiveCPM = cpm * totalMultiplier;
    const effectiveCPC = cpc * totalMultiplier;

    // AdSense/Display Ad Earnings
    let adSenseEarnings = 0;
    if (inputs.adsenseEnabled) {
      const adImpressions = monthlyPageviews * 3; // Assume 3 ads per pageview
      const adClicks = adImpressions * ctr;
      const cpmEarnings = (adImpressions / 1000) * effectiveCPM;
      const cpcEarnings = adClicks * effectiveCPC;
      adSenseEarnings = (cpmEarnings + cpcEarnings) * 0.68; // Google takes ~32%
    }

    // Affiliate Marketing Earnings
    let affiliateEarnings = 0;
    if (inputs.affiliateEnabled && monthlyPageviews > 1000) {
      const conversionRate = 0.02; // 2% conversion rate
      const avgCommission = 25; // $25 average commission
      const affiliateClicks = monthlyPageviews * 0.05; // 5% of pageviews click affiliate links
      affiliateEarnings = affiliateClicks * conversionRate * avgCommission;
    }

    // Sponsored Content Earnings
    let sponsoredEarnings = 0;
    if (inputs.sponsoredEnabled && monthlyPageviews > 10000) {
      // Estimate based on pageviews - very rough estimate
      const sponsorsPerMonth = monthlyPageviews > 100000 ? 4 : monthlyPageviews > 50000 ? 2 : 1;
      const avgSponsorshipRate = Math.min(5000, (monthlyPageviews / 1000) * 2); // $2 per 1K pageviews, max $5K
      sponsoredEarnings = sponsorsPerMonth * avgSponsorshipRate;
    }

    const totalMonthlyEarnings = adSenseEarnings + affiliateEarnings + sponsoredEarnings;
    const rpmValue = monthlyPageviews > 0 ? (totalMonthlyEarnings / monthlyPageviews * 1000) : 0;

    const currencyRate = currencies[inputs.currency]?.rate || 1;

    setResults({
      adSenseEarnings: (adSenseEarnings * currencyRate).toFixed(2),
      affiliateEarnings: (affiliateEarnings * currencyRate).toFixed(2),
      sponsoredEarnings: (sponsoredEarnings * currencyRate).toFixed(2),
      totalMonthlyEarnings: (totalMonthlyEarnings * currencyRate).toFixed(2),
      yearlyEarnings: (totalMonthlyEarnings * 12 * currencyRate).toFixed(0),
      rpmValue: (rpmValue * currencyRate).toFixed(4),
      effectiveCPM: (effectiveCPM * currencyRate).toFixed(2)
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
Website/Blog Earnings Calculator Results
========================================
Monthly Pageviews: ${inputs.monthlyPageviews}
Unique Visitors: ${inputs.uniqueVisitors}
Average CTR: ${inputs.avgCTR}%
Average CPC: $${inputs.avgCPC}
Average CPM: $${inputs.avgCPM}
Bounce Rate: ${inputs.bounceRate}%
Sessions per User: ${inputs.sessionsPerUser}
Pageviews per Session: ${inputs.pageviewsPerSession}
Site Category: ${siteCategories[inputs.siteCategory]?.name}
Traffic Source: ${trafficSources[inputs.trafficSource]?.name}
Geography: ${geographies[inputs.geography]?.name}
AdSense Enabled: ${inputs.adsenseEnabled ? 'Yes' : 'No'}
Affiliate Marketing: ${inputs.affiliateEnabled ? 'Yes' : 'No'}
Sponsored Content: ${inputs.sponsoredEnabled ? 'Yes' : 'No'}

Results:
--------
Effective CPM: ${currencies[inputs.currency]?.symbol}${results.effectiveCPM}
RPM Value: ${currencies[inputs.currency]?.symbol}${results.rpmValue}
AdSense Earnings: ${currencies[inputs.currency]?.symbol}${results.adSenseEarnings}/month
Affiliate Earnings: ${currencies[inputs.currency]?.symbol}${results.affiliateEarnings}/month
Sponsored Earnings: ${currencies[inputs.currency]?.symbol}${results.sponsoredEarnings}/month
Monthly Earnings: ${currencies[inputs.currency]?.symbol}${results.totalMonthlyEarnings}
Yearly Earnings: ${currencies[inputs.currency]?.symbol}${results.yearlyEarnings}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'website-earnings-calculation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    const text = `RPM: ${currencies[inputs.currency]?.symbol}${results.rpmValue} | Monthly: ${currencies[inputs.currency]?.symbol}${results.totalMonthlyEarnings}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center text-gray-600 hover:text-green-600 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </a>
              <div className="flex items-center space-x-2">
                <Globe className="h-8 w-8 text-green-600" />
                <span className="text-2xl font-bold text-gray-900">Website Calculator</span>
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
                <Calculator className="h-6 w-6 text-green-600 mr-2" />
                Website Analytics
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Eye className="h-4 w-4 inline mr-1" />
                    Monthly Pageviews
                  </label>
                  <input
                    type="number"
                    value={inputs.monthlyPageviews}
                    onChange={(e) => handleInputChange('monthlyPageviews', e.target.value)}
                    placeholder="e.g. 50000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="h-4 w-4 inline mr-1" />
                    Unique Monthly Visitors
                  </label>
                  <input
                    type="number"
                    value={inputs.uniqueVisitors}
                    onChange={(e) => handleInputChange('uniqueVisitors', e.target.value)}
                    placeholder="e.g. 25000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MousePointer className="h-4 w-4 inline mr-1" />
                    Average CTR (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={inputs.avgCTR}
                    onChange={(e) => handleInputChange('avgCTR', e.target.value)}
                    placeholder="e.g. 1.5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Click-through rate for ads</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <DollarSign className="h-4 w-4 inline mr-1" />
                    Average CPC ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={inputs.avgCPC}
                    onChange={(e) => handleInputChange('avgCPC', e.target.value)}
                    placeholder="e.g. 0.50"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Cost per click</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average CPM ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={inputs.avgCPM}
                    onChange={(e) => handleInputChange('avgCPM', e.target.value)}
                    placeholder="e.g. 2.00"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Cost per mille (1000 impressions)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bounce Rate (%)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={inputs.bounceRate}
                    onChange={(e) => handleInputChange('bounceRate', e.target.value)}
                    placeholder="e.g. 50"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Lower bounce rate = higher quality</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sessions per User
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={inputs.sessionsPerUser}
                    onChange={(e) => handleInputChange('sessionsPerUser', e.target.value)}
                    placeholder="e.g. 2"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pageviews per Session
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={inputs.pageviewsPerSession}
                    onChange={(e) => handleInputChange('pageviewsPerSession', e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website Category
                  </label>
                  <select
                    value={inputs.siteCategory}
                    onChange={(e) => handleInputChange('siteCategory', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {Object.entries(siteCategories).map(([key, category]) => (
                      <option key={key} value={key}>{category.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Different categories have different ad values</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Target className="h-4 w-4 inline mr-1" />
                    Primary Traffic Source
                  </label>
                  <select
                    value={inputs.trafficSource}
                    onChange={(e) => handleInputChange('trafficSource', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {Object.entries(trafficSources).map(([key, source]) => (
                      <option key={key} value={key}>{source.name}</option>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                      id="adsense"
                      checked={inputs.adsenseEnabled}
                      onChange={(e) => handleInputChange('adsenseEnabled', e.target.checked)}
                      className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="adsense" className="text-sm text-gray-700">
                      Google AdSense / Display Ads Enabled
                    </label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="affiliate"
                      checked={inputs.affiliateEnabled}
                      onChange={(e) => handleInputChange('affiliateEnabled', e.target.checked)}
                      className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="affiliate" className="text-sm text-gray-700">
                      Affiliate Marketing Enabled
                    </label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="sponsored"
                      checked={inputs.sponsoredEnabled}
                      onChange={(e) => handleInputChange('sponsoredEnabled', e.target.checked)}
                      className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="sponsored" className="text-sm text-gray-700">
                      Sponsored Content Enabled (10K+ monthly pageviews)
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Revenue Breakdown
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Revenue per Mille (RPM)</div>
                  <div className="text-2xl font-bold">
                    {currencies[inputs.currency]?.symbol}{results.rpmValue}
                  </div>
                </div>

                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Effective CPM</div>
                  <div className="text-xl font-bold">
                    {currencies[inputs.currency]?.symbol}{results.effectiveCPM}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80 flex items-center">
                      <BarChart3 className="h-4 w-4 mr-1" />
                      Display Ads/Month
                    </div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.adSenseEarnings}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Affiliate/Month</div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.affiliateEarnings}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Sponsored/Month</div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.sponsoredEarnings}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-sm opacity-80">Monthly Total</div>
                    <div className="text-2xl font-bold">
                      {currencies[inputs.currency]?.symbol}{results.totalMonthlyEarnings}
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
                <li>• Focus on high-value niches like finance and tech</li>
                <li>• Improve page loading speed to reduce bounce rate</li>
                <li>• Create quality content to increase session duration</li>
                <li>• Optimize ad placement without hurting user experience</li>
                <li>• Diversify revenue with affiliate and sponsored content</li>
                <li>• Target high-value geographic regions</li>
                <li>• Use email marketing to drive returning traffic</li>
                <li>• Regularly analyze and optimize your content strategy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}