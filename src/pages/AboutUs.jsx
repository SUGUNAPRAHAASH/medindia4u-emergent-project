import React from 'react'
import { Users, Brain, Shield, Zap, Award, Globe } from 'lucide-react'

function AboutUs() {
  const leadershipTeam = [
    {
      name: "Dr. Sunil Shroff",
      title: "Chief Medical Officer, Editorial Director",
      tag: "Medical Leadership & Editorial Excellence",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
      bio: "Leading medical expert with over 20 years of experience in healthcare content and editorial excellence."
    },
    {
      name: "Prof. Michael Chen",
      title: "Head of AI Research",
      tag: "Natural Language Processing",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      bio: "AI research pioneer specializing in natural language processing and medical content optimization."
    },
    {
      name: "Dr. Emily Rodriguez",
      title: "Clinical Content Director",
      tag: "Medical Writing & Education",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
      bio: "Clinical expert focused on medical writing, education, and ensuring content accuracy and clarity."
    },
    {
      name: "James Wilson",
      title: "Chief Technology Officer",
      tag: "Healthcare Technology",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      bio: "Technology leader driving innovation in healthcare platforms and AI-powered medical solutions."
    }
  ]

  const values = [
    {
      icon: Shield,
      title: "Medical Accuracy",
      description: "We ensure all content meets the highest medical standards with rigorous fact-checking and expert review."
    },
    {
      icon: Brain,
      title: "AI Innovation",
      description: "Our cutting-edge AI technology continuously improves to deliver better medical content optimization."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our team combines medical expertise with AI research to deliver reliable, professional content."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "We're committed to improving healthcare communication worldwide through better medical content."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About MedIndia4U
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Pioneering AI-powered medical content intelligence for healthcare professionals worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                To revolutionize medical content creation and optimization through advanced AI technology, 
                ensuring healthcare professionals have access to accurate, clear, and professional medical content.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We combine decades of medical expertise with cutting-edge artificial intelligence to deliver 
                solutions that improve healthcare communication and patient outcomes.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">99.8%</div>
                  <div className="text-sm text-gray-600">Accuracy Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
                  <div className="text-sm text-gray-600">Medical Articles</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">100K+</div>
                  <div className="text-sm text-gray-600">Healthcare Professionals</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                  <div className="text-sm text-gray-600">Countries Served</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What We Do</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="p-2 bg-blue-100 rounded-lg mr-4">
                    <Brain className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">AI Content Generation</h4>
                    <p className="text-gray-600">Generate accurate medical content using advanced AI algorithms</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-2 bg-green-100 rounded-lg mr-4">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Content Optimization</h4>
                    <p className="text-gray-600">Enhance existing medical content for clarity and accuracy</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-2 bg-purple-100 rounded-lg mr-4">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Quality Assurance</h4>
                    <p className="text-gray-600">Ensure all content meets medical standards and best practices</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-2 bg-orange-100 rounded-lg mr-4">
                    <Award className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Review</h4>
                    <p className="text-gray-600">Medical professionals review and validate all AI-generated content</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Meet the experts behind our innovative medical AI platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadershipTeam.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center card-hover border border-gray-200">
                <div className="mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.title}</p>
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full mb-3">
                  {member.tag}
                </span>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="p-4 bg-white rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Technology
            </h2>
            <p className="text-xl text-gray-600">
              Powered by Emergent AI - Advanced medical content intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8">
              <Brain className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Natural Language Processing</h3>
              <p className="text-blue-100">
                Advanced NLP algorithms understand medical terminology and context to deliver accurate content optimization.
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-xl p-8">
              <Shield className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Medical Knowledge Base</h3>
              <p className="text-green-100">
                Comprehensive database of medical terms, conditions, and treatments for accurate content generation.
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-xl p-8">
              <Zap className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Real-time Processing</h3>
              <p className="text-purple-100">
                Lightning-fast AI processing delivers optimized content in seconds, not hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Ready to transform your medical content? Contact us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:contact@medindia4u.com"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="/content-optimization"
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
            >
              Try Our Platform
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
