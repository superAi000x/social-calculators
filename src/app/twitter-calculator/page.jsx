'use client';
import { useState, useEffect } from 'react';
import { Twitter, Calculator, TrendingUp, Users, MessageCircle, ArrowLeft, Download, Copy, DollarSign, Star, Heart } from 'lucide-react';

export default function TwitterCalculator() {
  const [inputs, setInputs] = useState({
    followers: '',
    monthlyTweets: '',
    avgRetweets: '',
    avgLikes: '',
    avgReplies: '',
    tweetsPerDay: '5',
    threadTweetsPerWeek: '3',
    spacesPerMonth: '2',
    niche: 'general',
    country: 'US',
    currency: 'USD',
    superFollowsEnabled: false,
    tipJarEnabled: true,
    verifiedAccount: false
  });

  const [results, setResults] = useState({
    sponsoredTweetRate: 0,
    threadSponsorshipRate: 0,
    superFollowsEarnings: 0,
    tipJarEarnings: 0,
    monthlyEarnings: 0,
    yearlyEarnings: 0,
    engagementRate: 0
  });

  const niches = {
    'general': { multiplier: 1.0, name: 'General Content' },
    'tech': { multiplier: 1.8, name: 'Technology & Startups' },
    'crypto': { multiplier: 2.2, name: 'Crypto & Web3' },
    'finance': { multiplier: 2.0, name: 'Finance & Investing' },
    'marketing': { multiplier: 1.6, name: 'Marketing & Growth' },
    'business': { multiplier: 1.7, name: 'Business & Entrepreneurship' },
    'design': { multiplier: 1.4, name: 'Design & UX' },
    'writing': { multiplier: 1.3, name: 'Writing & Content' },
    'entertainment': { multiplier: 0.9, name: 'Entertainment & Memes' },
    'news': { multiplier: 1.1, name: 'News & Politics' },
    'sports': { multiplier: 1.0, name: 'Sports' },
    'gaming': { multiplier: 0.8, name: 'Gaming' }
  };

  const countries = {
    'US': { multiplier: 1.0, name: 'United States', flag: '🇺🇸' },
    'GB': { multiplier: 0.85, name: 'United Kingdom', flag: '🇬🇧' },
    'CA': { multiplier: 0.8, name: 'Canada', flag: '🇨🇦' },
    'AU': { multiplier: 0.75, name: 'Australia', flag: '🇦🇺' },
    'DE': { multiplier: 0.7, name: 'Germany', flag: '🇩🇪' },
    'FR': { multiplier: 0.65, name: 'France', flag: '🇫🇷' },
    'JP': { multiplier: 0.9, name: 'Japan', flag: '🇯🇵' },
    'IN': { multiplier: 0.2, name: 'India', flag: '🇮🇳' },
    'BR': { multiplier: 0.3, name: 'Brazil', flag: '🇧🇷' },
    'NG': { multiplier: 0.15, name: 'Nigeria', flag: '🇳🇬' }
  };

  const currencies = {
    'USD': { rate: 1, symbol: '$', name: 'US Dollar' },
    'INR': { rate: 83.12, symbol: '₹', name: 'Indian Rupee' },
    'EUR': { rate: 0.92, symbol: '€', name: 'Euro' },
    'GBP': { rate: 0.79, symbol: '£', name: 'British Pound' }
  };

  const calculateEarnings = () => {
    const followers = parseFloat(inputs.followers) || 0;
    const monthlyTweets = parseFloat(inputs.monthlyTweets) || 0;
    const retweets = parseFloat(inputs.avgRetweets) || 0;
    const likes = parseFloat(inputs.avgLikes) || 0;
    const replies = parseFloat(inputs.avgReplies) || 0;
    const tweetsPerDay = parseFloat(inputs.tweetsPerDay) || 0;
    const threadTweetsPerWeek = parseFloat(inputs.threadTweetsPerWeek) || 0;
    const spacesPerMonth = parseFloat(inputs.spacesPerMonth) || 0;

    // Calculate engagement rate (Twitter specific calculation)
    const totalEngagement = retweets * 2 + likes + replies; // Retweets count double
    const engagementRate = followers > 0 ? (totalEngagement / followers) * 100 : 0;
    
    // Base sponsored tweet rate (Twitter typically pays less than other platforms)
    const baseRate = followers * 0.008; // $0.008 per follower
    const nicheMultiplier = niches[inputs.niche]?.multiplier || 1;
    const countryMultiplier = countries[inputs.country]?.multiplier || 1;
    const engagementMultiplier = Math.min(3.0, Math.max(0.4, engagementRate / 2)); // 2% engagement baseline
    const verifiedMultiplier = inputs.verifiedAccount ? 1.3 : 1.0;

    const totalMultiplier = nicheMultiplier * countryMultiplier * engagementMultiplier * verifiedMultiplier;
    const sponsoredTweetRate = baseRate * totalMultiplier;

    // Thread sponsorship rates (typically 2-3x single tweet rate)
    const threadSponsorshipRate = sponsoredTweetRate * 2.5;

    // Super Follows earnings (Twitter Blue feature)
    const avgSuperFollowPrice = 5; // Average $5/month
    const superFollowConversionRate = 0.015; // 1.5% conversion rate
    const superFollowsEarnings = inputs.superFollowsEnabled && followers >= 600 ? 
      followers * superFollowConversionRate * avgSuperFollowPrice * 0.8 : 0; // Twitter takes 20%

    // Tip Jar earnings (highly variable, conservative estimate)
    const tipConversionRate = 0.005; // 0.5% of followers tip monthly
    const avgTipAmount = 3; // Average tip $3
    const tipJarEarnings = inputs.tipJarEnabled ? 
      followers * tipConversionRate * avgTipAmount : 0;

    // Monthly sponsored content estimation (10% of tweets are sponsored - Twitter is more restrictive)
    const monthlySponsoredTweets = monthlyTweets * 0.1;
    const monthlyThreadSponsorship = threadTweetsPerWeek * 4 * 0.3; // 30% of threads sponsored

    const monthlySponsoredEarnings = (monthlySponsoredTweets * sponsoredTweetRate) + 
                                   (monthlyThreadSponsorship * threadSponsorshipRate);

    const totalMonthlyEarnings = monthlySponsoredEarnings + superFollowsEarnings + tipJarEarnings;
    const currencyRate = currencies[inputs.currency]?.rate || 1;

    setResults({
      sponsoredTweetRate: (sponsoredTweetRate * currencyRate).toFixed(0),
      threadSponsorshipRate: (threadSponsorshipRate * currencyRate).toFixed(0),
      superFollowsEarnings: (superFollowsEarnings * currencyRate).toFixed(0),
      tipJarEarnings: (tipJarEarnings * currencyRate).toFixed(0),
      monthlyEarnings: (totalMonthlyEarnings * currencyRate).toFixed(2),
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
Twitter Earnings Calculator Results
===================================
Followers: ${inputs.followers}
Monthly Tweets: ${inputs.monthlyTweets}
Average Retweets: ${inputs.avgRetweets}
Average Likes: ${inputs.avgLikes}
Average Replies: ${inputs.avgReplies}
Tweets per Day: ${inputs.tweetsPerDay}
Thread Tweets per Week: ${inputs.threadTweetsPerWeek}
Spaces per Month: ${inputs.spacesPerMonth}
Niche: ${niches[inputs.niche]?.name}
Country: ${countries[inputs.country]?.name}
Super Follows Enabled: ${inputs.superFollowsEnabled ? 'Yes' : 'No'}
Tip Jar Enabled: ${inputs.tipJarEnabled ? 'Yes' : 'No'}
Verified Account: ${inputs.verifiedAccount ? 'Yes' : 'No'}

Results:
--------
Engagement Rate: ${results.engagementRate}%
Sponsored Tweet Rate: ${currencies[inputs.currency]?.symbol}${results.sponsoredTweetRate}
Thread Sponsorship Rate: ${currencies[inputs.currency]?.symbol}${results.threadSponsorshipRate}
Super Follows Earnings: ${currencies[inputs.currency]?.symbol}${results.superFollowsEarnings}/month
Tip Jar Earnings: ${currencies[inputs.currency]?.symbol}${results.tipJarEarnings}/month
Monthly Earnings: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}
Yearly Earnings: ${currencies[inputs.currency]?.symbol}${results.yearlyEarnings}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'twitter-earnings-calculation.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    const text = `Tweet: ${currencies[inputs.currency]?.symbol}${results.sponsoredTweetRate} | Monthly: ${currencies[inputs.currency]?.symbol}${results.monthlyEarnings}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center text-gray-600 hover:text-sky-600 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </a>
              <div className="flex items-center space-x-2">
                <Twitter className="h-8 w-8 text-sky-500" />
                <span className="text-2xl font-bold text-gray-900">Twitter Calculator</span>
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
                <Calculator className="h-6 w-6 text-sky-500 mr-2" />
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
                    placeholder="e.g. 15000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MessageCircle className="h-4 w-4 inline mr-1" />
                    Monthly Tweets
                  </label>
                  <input
                    type="number"
                    value={inputs.monthlyTweets}
                    onChange={(e) => handleInputChange('monthlyTweets', e.target.value)}
                    placeholder="e.g. 150"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average Retweets per Tweet
                  </label>
                  <input
                    type="number"
                    value={inputs.avgRetweets}
                    onChange={(e) => handleInputChange('avgRetweets', e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Heart className="h-4 w-4 inline mr-1" />
                    Average Likes per Tweet
                  </label>
                  <input
                    type="number"
                    value={inputs.avgLikes}
                    onChange={(e) => handleInputChange('avgLikes', e.target.value)}
                    placeholder="e.g. 100"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average Replies per Tweet
                  </label>
                  <input
                    type="number"
                    value={inputs.avgReplies}
                    onChange={(e) => handleInputChange('avgReplies', e.target.value)}
                    placeholder="e.g. 15"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tweets per Day
                  </label>
                  <input
                    type="number"
                    value={inputs.tweetsPerDay}
                    onChange={(e) => handleInputChange('tweetsPerDay', e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Thread Tweets per Week
                  </label>
                  <input
                    type="number"
                    value={inputs.threadTweetsPerWeek}
                    onChange={(e) => handleInputChange('threadTweetsPerWeek', e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Spaces per Month
                  </label>
                  <input
                    type="number"
                    value={inputs.spacesPerMonth}
                    onChange={(e) => handleInputChange('spacesPerMonth', e.target.value)}
                    placeholder="e.g. 2"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content Niche
                  </label>
                  <select
                    value={inputs.niche}
                    onChange={(e) => handleInputChange('niche', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  >
                    {Object.entries(niches).map(([key, niche]) => (
                      <option key={key} value={key}>{niche.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Tech and crypto niches typically earn more</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Country
                  </label>
                  <select
                    value={inputs.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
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
                      id="superFollows"
                      checked={inputs.superFollowsEnabled}
                      onChange={(e) => handleInputChange('superFollowsEnabled', e.target.checked)}
                      className="w-4 h-4 text-sky-600 bg-gray-100 border-gray-300 rounded focus:ring-sky-500"
                    />
                    <label htmlFor="superFollows" className="text-sm text-gray-700">
                      Super Follows Enabled (600+ followers)
                    </label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="tipJar"
                      checked={inputs.tipJarEnabled}
                      onChange={(e) => handleInputChange('tipJarEnabled', e.target.checked)}
                      className="w-4 h-4 text-sky-600 bg-gray-100 border-gray-300 rounded focus:ring-sky-500"
                    />
                    <label htmlFor="tipJar" className="text-sm text-gray-700">
                      Tip Jar Enabled
                    </label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="verified"
                      checked={inputs.verifiedAccount}
                      onChange={(e) => handleInputChange('verifiedAccount', e.target.checked)}
                      className="w-4 h-4 text-sky-600 bg-gray-100 border-gray-300 rounded focus:ring-sky-500"
                    />
                    <label htmlFor="verified" className="text-sm text-gray-700">
                      Verified Account (Blue Checkmark)
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-sky-400 to-sky-500 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Earning Potential
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-sm opacity-80">Engagement Rate</div>
                  <div className="text-2xl font-bold">{results.engagementRate}%</div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Sponsored Tweet</div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.sponsoredTweetRate}
                    </div>
                    <div className="text-xs opacity-60">per tweet</div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80">Thread Sponsorship</div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.threadSponsorshipRate}
                    </div>
                    <div className="text-xs opacity-60">per thread</div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80 flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Super Follows/Month
                    </div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.superFollowsEarnings}
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-sm opacity-80 flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      Tip Jar/Month
                    </div>
                    <div className="text-lg font-bold">
                      {currencies[inputs.currency]?.symbol}{results.tipJarEarnings}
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
                <li>• Focus on high-value niches like tech, crypto, and finance</li>
                <li>• Create valuable thread content for higher sponsorship rates</li>
                <li>• Enable Super Follows for recurring revenue</li>
                <li>• Use Tip Jar for direct fan support</li>
                <li>• Engage consistently to build loyal followers</li>
                <li>• Partner with relevant brands and tools</li>
                <li>• Host Twitter Spaces to showcase expertise</li>
                <li>• Get verified to increase credibility and rates</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}