import { Calculator, ArrowLeft, Users, TrendingUp, Target, Shield, Clock, Globe } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: Calculator,
      title: 'Advanced Algorithms',
      description: 'Our calculators use industry-standard formulas and real market data to provide the most accurate earnings estimates.'
    },
    {
      icon: TrendingUp,
      title: 'Real-time Updates',
      description: 'Get instant calculations as you type, with live currency conversion and market rate adjustments.'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'We don\'t store your personal data. All calculations are performed locally in your browser.'
    },
    {
      icon: Globe,
      title: 'Global Support',
      description: 'Support for multiple currencies and geographic regions to serve creators worldwide.'
    },
    {
      icon: Clock,
      title: '24/7 Available',
      description: 'Access our calculators anytime, anywhere. No registration required for basic features.'
    },
    {
      icon: Target,
      title: 'Platform Specific',
      description: 'Each calculator is tailored to the unique monetization models of different social platforms.'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Calculations Performed' },
    { number: '6', label: 'Platform Calculators' },
    { number: '95%', label: 'Accuracy Rate' },
    { number: '180+', label: 'Countries Supported' }
  ];

  const team = [
    {
      name: 'Digital Marketing Team',
      role: 'Platform Research & Data Analysis',
      description: 'Experts in social media monetization trends and industry standards.'
    },
    {
      name: 'Development Team',
      role: 'Technical Implementation',
      description: 'Full-stack developers ensuring accurate calculations and smooth user experience.'
    },
    {
      name: 'Creator Community',
      role: 'Real-world Testing',
      description: 'Active content creators who help validate our calculation accuracy.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </a>
              <div className="flex items-center space-x-2">
                <Calculator className="h-8 w-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">EarningsHub</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EarningsHub</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            EarningsHub is the most comprehensive platform for calculating social media earnings across all major platforms. 
            We help content creators, influencers, and digital marketers make informed decisions about their monetization strategies.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              In the rapidly evolving world of social media, content creators need reliable tools to understand their earning potential. 
              Traditional calculators often provide generic estimates that don't reflect the complex algorithms and varying monetization 
              models of different platforms.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              EarningsHub was created to bridge this gap by providing platform-specific calculators that consider factors like:
            </p>
            <ul className="text-gray-700 space-y-2 mb-6">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Geographic location and audience demographics
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Content category and niche-specific rates
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Engagement rates and audience quality
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Platform-specific monetization features
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                Current market trends and algorithm changes
              </li>
            </ul>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our goal is to empower creators with accurate, actionable insights that help them optimize their content strategy 
              and maximize their earning potential across all platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose EarningsHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <div className="bg-blue-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Behind EarningsHub</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <div className="text-blue-600 font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Ready to Calculate Your Earnings?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators who trust EarningsHub for accurate earning estimates
          </p>
          <a
            href="/"
            className="inline-flex items-center bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Start Calculating
            <TrendingUp className="h-5 w-5 ml-2" />
          </a>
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
            <p className="text-gray-500">© 2025 EarningsHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}