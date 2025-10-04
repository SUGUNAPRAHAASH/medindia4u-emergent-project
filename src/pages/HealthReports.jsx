import React, { useState, useEffect } from 'react'
import { Search, Calendar, Clock, ExternalLink } from 'lucide-react'

function HealthReports() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const categories = ['All', 'Cardiology', 'Neurology', 'Oncology', 'Pediatrics', 'Surgery']

  // Sample health reports data (in a real app, this would come from an API)
  const healthReports = [
    {
      id: 1,
      title: "Revolutionary Gene Therapy Shows Promise for Heart Disease Treatment",
      excerpt: "New research demonstrates significant improvements in cardiac function using advanced gene therapy techniques...",
      category: "Cardiology",
      date: "January 15, 2025",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      source: "https://medindia.net"
    },
    {
      id: 2,
      title: "AI-Powered Diagnostic Tool Detects Early-Stage Cancer with 95% Accuracy",
      excerpt: "Breakthrough AI technology shows remarkable accuracy in early cancer detection, potentially saving thousands of lives...",
      category: "Oncology",
      date: "January 14, 2025",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      source: "https://medindia.net"
    },
    {
      id: 3,
      title: "New Neurological Treatment Restores Movement in Paralyzed Patients",
      excerpt: "Groundbreaking spinal cord treatment shows promising results in restoring motor function for paralyzed patients...",
      category: "Neurology",
      date: "January 13, 2025",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=250&fit=crop",
      source: "https://medindia.net"
    },
    {
      id: 4,
      title: "Pediatric Vaccine Breakthrough Reduces Childhood Infections by 80%",
      excerpt: "New pediatric vaccine formulation shows dramatic reduction in childhood respiratory infections...",
      category: "Pediatrics",
      date: "January 12, 2025",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      source: "https://medindia.net"
    },
    {
      id: 5,
      title: "Minimally Invasive Surgery Technique Reduces Recovery Time by 50%",
      excerpt: "Advanced robotic surgery techniques are revolutionizing patient recovery times and outcomes...",
      category: "Surgery",
      date: "January 11, 2025",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=250&fit=crop",
      source: "https://medindia.net"
    },
    {
      id: 6,
      title: "Cardiovascular Health: New Guidelines for Preventive Care",
      excerpt: "Updated guidelines provide comprehensive recommendations for cardiovascular disease prevention...",
      category: "Cardiology",
      date: "January 10, 2025",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      source: "https://medindia.net"
    }
  ]

  const getCategoryColor = (category) => {
    const colors = {
      'Cardiology': 'bg-red-100 text-red-800',
      'Neurology': 'bg-purple-100 text-purple-800',
      'Oncology': 'bg-orange-100 text-orange-800',
      'Pediatrics': 'bg-pink-100 text-pink-800',
      'Surgery': 'bg-green-100 text-green-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const filteredReports = healthReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || report.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const reportsPerPage = 6
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage)
  const startIndex = (currentPage - 1) * reportsPerPage
  const paginatedReports = filteredReports.slice(startIndex, startIndex + reportsPerPage)

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Health Reports & Medical News
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Stay informed with the latest curated health news and comprehensive medical reports from trusted sources worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedReports.map((report) => (
              <article key={report.id} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover border border-gray-200">
                <div className="relative">
                  <img
                    src={report.image}
                    alt={report.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(report.category)}`}>
                      {report.category.toLowerCase()}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {report.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {report.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{report.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{report.readTime}</span>
                    </div>
                  </div>
                  
                  <a
                    href={report.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Read Full Article
                    <ExternalLink className="ml-1 w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default HealthReports
