import {
  Calculator,
  ArrowLeft,
  Mail,
  MessageSquare,
  Phone,
  MapPin,
  Send,
  Clock,
  Users,
  HelpCircle,
} from "lucide-react";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Support",
      content: "support@earningshub.com",
      description: "Get help with technical issues and calculations",
    },
    {
      icon: MessageSquare,
      title: "Live Chat",
      content: "Available 24/7",
      description: "Instant support for quick questions",
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Global Team",
      description: "Serving creators worldwide",
    },
  ];

  const faqs = [
    {
      question: "How accurate are your earnings calculations?",
      answer:
        "Our calculators use real industry data and are updated regularly. While estimates can vary based on many factors, our accuracy rate is approximately 95% for established creators.",
    },
    {
      question: "Do you store my calculation data?",
      answer:
        "No, we prioritize your privacy. All calculations are performed locally in your browser and are not stored on our servers unless you explicitly save them.",
    },
    {
      question: "Which currencies do you support?",
      answer:
        "We currently support USD, EUR, GBP, INR, and many other major currencies with live conversion rates.",
    },
    {
      question: "Can I use this for business planning?",
      answer:
        "Yes! Many content creators and agencies use our tools for revenue projections and business planning. For enterprise solutions, please contact our business team.",
    },
    {
      question: "How often do you update your calculation algorithms?",
      answer:
        "We update our algorithms monthly to reflect current market conditions and platform changes. Major updates are announced on our social media channels.",
    },
  ];

  const reasons = [
    {
      icon: HelpCircle,
      title: "Technical Support",
      description: "Help with calculator features, bugs, or errors",
    },
    {
      icon: Users,
      title: "Feature Requests",
      description: "Suggest new platforms or calculation features",
    },
    {
      icon: MessageSquare,
      title: "General Feedback",
      description: "Share your experience and suggestions",
    },
    {
      icon: Mail,
      title: "Business Partnerships",
      description: "Collaboration and integration opportunities via email",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <a
                href="/"
                className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </a>
              <div className="flex items-center space-x-2">
                <Calculator className="h-8 w-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">
                  EarningsHub
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Have questions about our calculators? Need support? Want to suggest
            a new feature? We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
                >
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {info.title}
                  </h3>
                  <div className="text-blue-600 font-medium mb-2">
                    {info.content}
                  </div>
                  <p className="text-sm text-gray-600">{info.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Reasons */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Send us a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Technical Support</option>
                    <option>Feature Request</option>
                    <option>General Feedback</option>
                    <option>Business Inquiry</option>
                    <option>Bug Report</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Reasons */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Why Contact Us?
              </h2>
              <div className="space-y-6">
                {reasons.map((reason, index) => {
                  const IconComponent = reason.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="bg-blue-100 rounded-lg w-12 h-12 flex items-center justify-center flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {reason.title}
                        </h3>
                        <p className="text-gray-600">{reason.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Response Time */}
              <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                <div className="flex items-center mb-3">
                  <Clock className="h-5 w-5 text-blue-600 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Response Time
                  </h3>
                </div>
                <p className="text-gray-700">
                  We typically respond to all inquiries within 24 hours during
                  business days. For urgent technical issues, our live chat
                  support is available 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl mb-8 opacity-90">
            Don't hesitate to reach out. Our team is here to help you succeed!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@earningshub.com"
              className="inline-flex items-center bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Mail className="h-5 w-5 mr-2" />
              Email Support
            </a>
            <a
              href="/"
              className="inline-flex items-center bg-transparent border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Back to Calculators
            </a>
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
