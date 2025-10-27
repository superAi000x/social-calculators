import {
  Calculator,
  Users,
  TrendingUp,
  DollarSign,
  Play,
  Instagram,
  Music,
  Facebook,
  Twitter,
  Globe,
} from "lucide-react";

export default function HomePage() {
  const platforms = [
    {
      name: "YouTube",
      description: "Calculate your YouTube ad revenue and channel earnings",
      icon: Play,
      color: "from-red-500 to-red-600",
      textColor: "text-red-600",
      bgColor: "bg-red-50",
      link: "/youtube-calculator",
      features: ["Ad Revenue", "Subscriber Value", "RPM Calculator"],
    },
    {
      name: "Instagram",
      description: "Estimate Instagram sponsorship and brand deal rates",
      icon: Instagram,
      color: "from-purple-500 via-pink-500 to-orange-400",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50",
      link: "/instagram-calculator",
      features: ["Sponsored Posts", "Story Rates", "Reel Earnings"],
    },
    {
      name: "TikTok",
      description:
        "Calculate TikTok Creator Fund and brand partnership earnings",
      icon: Music,
      color: "from-black via-gray-800 to-blue-600",
      textColor: "text-gray-800",
      bgColor: "bg-gray-50",
      link: "/tiktok-calculator",
      features: ["Creator Fund", "Live Gifts", "Brand Deals"],
    },
    {
      name: "Facebook",
      description: "Estimate Facebook page monetization and ad breaks revenue",
      icon: Facebook,
      color: "from-blue-500 to-blue-600",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      link: "/facebook-calculator",
      features: ["Ad Breaks", "Fan Subscriptions", "Brand Content"],
    },
    {
      name: "Twitter",
      description: "Calculate Twitter monetization and sponsored tweet rates",
      icon: Twitter,
      color: "from-sky-400 to-sky-500",
      textColor: "text-sky-600",
      bgColor: "bg-sky-50",
      link: "/twitter-calculator",
      features: ["Sponsored Tweets", "Super Follows", "Tip Jar"],
    },
    {
      name: "Website/Blog",
      description: "Calculate ad revenue and affiliate marketing earnings",
      icon: Globe,
      color: "from-green-500 to-green-600",
      textColor: "text-green-600",
      bgColor: "bg-green-50",
      link: "/website-calculator",
      features: ["Ad Revenue", "Affiliate Income", "Sponsored Content"],
    },
  ];

  const quickStats = [
    { icon: Users, label: "Active Calculators", value: "6+" },
    { icon: Calculator, label: "Calculations Done", value: "50K+" },
    { icon: TrendingUp, label: "Accuracy Rate", value: "95%" },
    { icon: DollarSign, label: "Revenue Tracked", value: "$2M+" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Calculator className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">
                EarningsHub
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a
                href="#calculators"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Calculators
              </a>
              <a
                href="/about"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                About
              </a>
              <a
                href="/contact"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Calculate Your
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}
              Social Media Earnings
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Get accurate estimates for your earnings across all major social
            media platforms. From YouTube ad revenue to Instagram sponsorships -
            we've got you covered.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {quickStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="bg-white rounded-lg shadow-md p-6">
                  <IconComponent className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Calculators Grid */}
      <section id="calculators" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Choose Your Platform
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Select a platform below to start calculating your potential earnings
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform, index) => {
              const IconComponent = platform.icon;
              return (
                <a key={index} href={platform.link} className="group">
                  <div
                    className={`${platform.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100`}
                  >
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${platform.color} rounded-xl mb-6`}
                    >
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>

                    <h3
                      className={`text-2xl font-bold ${platform.textColor} mb-3`}
                    >
                      {platform.name}
                    </h3>

                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {platform.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {platform.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center text-sm text-gray-600"
                        >
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${platform.color} rounded-full mr-3`}
                          ></div>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div
                      className={`inline-flex items-center ${platform.textColor} font-semibold group-hover:translate-x-2 transition-transform`}
                    >
                      Calculate Now
                      <svg
                        className="w-4 h-4 ml-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            Why Choose EarningsHub?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Real-time Calculations
              </h3>
              <p className="text-gray-600">
                Get instant results as you type with our advanced calculation
                algorithms
              </p>
            </div>

            <div className="p-8">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Accurate Estimates
              </h3>
              <p className="text-gray-600">
                Based on real market data and industry standards for precise
                earnings predictions
              </p>
            </div>

            <div className="p-8">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Multiple Currencies
              </h3>
              <p className="text-gray-600">
                Support for USD, INR, EUR, GBP and more with live conversion
                rates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Calculator className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold">EarningsHub</span>
          </div>
          <p className="text-gray-400 mb-8">
            Your trusted partner for social media earnings calculations
          </p>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500">
              © 2025 EarningsHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
