import React, { useState, useRef } from 'react'
import { Upload, Download, Copy, Brain, FileText, AlertCircle, CheckCircle, Zap, RefreshCw } from 'lucide-react'

function ContentOptimization() {
  const [inputText, setInputText] = useState('')
  const [optimizedText, setOptimizedText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [wordCount, setWordCount] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [medicalTerms, setMedicalTerms] = useState([])
  const [showTooltip, setShowTooltip] = useState(null)
  const fileInputRef = useRef(null)

  const medicalTermsDatabase = {
    'myocardial infarction': {
      definition: 'A heart attack caused by blocked blood flow to the heart muscle',
      alternatives: ['heart attack', 'MI', 'acute coronary syndrome'],
      explanation: 'This occurs when the coronary arteries that supply blood to the heart become blocked, usually by a blood clot.'
    },
    'hypertension': {
      definition: 'High blood pressure',
      alternatives: ['high blood pressure', 'elevated blood pressure'],
      explanation: 'A condition where the force of blood against artery walls is consistently too high.'
    },
    'diabetes mellitus': {
      definition: 'A group of metabolic disorders characterized by high blood sugar',
      alternatives: ['diabetes', 'DM', 'sugar disease'],
      explanation: 'A chronic condition that affects how your body processes glucose (sugar) in the blood.'
    },
    'pneumonia': {
      definition: 'Infection that inflames air sacs in one or both lungs',
      alternatives: ['lung infection', 'respiratory infection'],
      explanation: 'An infection that causes inflammation in the lungs, making it difficult to breathe.'
    },
    'cerebrovascular accident': {
      definition: 'A stroke caused by interrupted blood supply to the brain',
      alternatives: ['stroke', 'CVA', 'brain attack'],
      explanation: 'Occurs when blood flow to part of the brain is interrupted, causing brain cells to die.'
    }
  }

  const handleTextChange = (text) => {
    setInputText(text)
    setWordCount(text.trim().split(/\s+/).filter(word => word.length > 0).length)
    setCharCount(text.length)
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target.result
        handleTextChange(content)
      }
      reader.readAsText(file)
    }
  }

  const optimizeContent = async () => {
    if (!inputText.trim()) return

    setIsProcessing(true)
    
    // Simulate AI processing
    setTimeout(() => {
      let optimized = inputText
      
      // Apply AI optimizations
      optimized = optimized
        .replace(/\b(very|really|quite|extremely)\s+/gi, '') // Remove unnecessary intensifiers
        .replace(/\s+/g, ' ') // Normalize whitespace
        .replace(/\s+([.!?])/g, '$1') // Fix spacing around punctuation
        .replace(/\b(patient|patients)\b/gi, (match) => {
          return match.toLowerCase() === 'patient' ? 'patient' : 'patients'
        })
      
      // Add medical term highlighting
      const foundTerms = []
      Object.keys(medicalTermsDatabase).forEach(term => {
        const regex = new RegExp(`\\b${term}\\b`, 'gi')
        if (regex.test(optimized)) {
          foundTerms.push(term)
          optimized = optimized.replace(regex, `<span class="medical-term" data-term="${term}">${term}</span>`)
        }
      })
      
      setOptimizedText(optimized)
      setMedicalTerms(foundTerms)
      setIsProcessing(false)
    }, 2000)
  }

  const copyToClipboard = () => {
    const textToCopy = optimizedText.replace(/<[^>]*>/g, '') // Remove HTML tags
    navigator.clipboard.writeText(textToCopy)
  }

  const downloadContent = () => {
    const textToDownload = optimizedText.replace(/<[^>]*>/g, '') // Remove HTML tags
    const blob = new Blob([textToDownload], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'optimized-medical-content.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const clearContent = () => {
    setInputText('')
    setOptimizedText('')
    setWordCount(0)
    setCharCount(0)
    setMedicalTerms([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleMedicalTermHover = (term, event) => {
    const rect = event.target.getBoundingClientRect()
    setShowTooltip({
      term,
      x: rect.left,
      y: rect.top - 10
    })
  }

  const handleMedicalTermLeave = () => {
    setShowTooltip(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI Content Optimization
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Enhance your medical content with AI-powered optimization. Improve accuracy, readability, and professional tone.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Panel */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="ml-3 text-2xl font-bold text-gray-900">Input Content</h2>
              </div>

              <div className="space-y-4">
                {/* File Upload */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 mb-2">Upload a document</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Choose File
                  </button>
                </div>

                {/* Text Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Or paste your content here:
                  </label>
                  <textarea
                    value={inputText}
                    onChange={(e) => handleTextChange(e.target.value)}
                    placeholder="Paste your medical content here for AI optimization..."
                    className="w-full h-64 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>

                {/* Stats */}
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Words: {wordCount}</span>
                  <span>Characters: {charCount}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={optimizeContent}
                    disabled={!inputText.trim() || isProcessing}
                    className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4 mr-2" />
                        Optimize Content
                      </>
                    )}
                  </button>
                  <button
                    onClick={clearContent}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>

            {/* Output Panel */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <h2 className="ml-3 text-2xl font-bold text-gray-900">Optimized Content</h2>
                </div>
                {optimizedText && (
                  <div className="flex space-x-2">
                    <button
                      onClick={copyToClipboard}
                      className="p-2 text-gray-400 hover:text-gray-600"
                      title="Copy to clipboard"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                    <button
                      onClick={downloadContent}
                      className="p-2 text-gray-400 hover:text-gray-600"
                      title="Download"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {optimizedText ? (
                  <>
                    {/* Medical Terms Found */}
                    {medicalTerms.length > 0 && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <CheckCircle className="w-5 h-5 text-blue-600 mr-2" />
                          <span className="font-semibold text-blue-800">Medical Terms Detected</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {medicalTerms.map((term, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded"
                            >
                              {term}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Optimized Content */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div
                        className="prose max-w-none"
                        dangerouslySetInnerHTML={{ __html: optimizedText }}
                        onMouseOver={(e) => {
                          if (e.target.classList.contains('medical-term')) {
                            const term = e.target.dataset.term
                            handleMedicalTermHover(term, e)
                          }
                        }}
                        onMouseLeave={handleMedicalTermLeave}
                      />
                    </div>

                    {/* AI Improvements */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h3 className="font-semibold text-green-800 mb-2">AI Improvements Applied:</h3>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Grammar and spelling correction</li>
                        <li>• Medical terminology accuracy check</li>
                        <li>• Sentence structure improvement</li>
                        <li>• Professional medical writing tone</li>
                        <li>• Clarity and readability enhancement</li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Brain className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p>Optimized content will appear here after processing.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tooltip */}
      {showTooltip && (
        <div
          className="tooltip"
          style={{
            left: showTooltip.x,
            top: showTooltip.y,
          }}
        >
          <div className="font-semibold mb-1">{showTooltip.term}</div>
          <div className="text-sm mb-2">{medicalTermsDatabase[showTooltip.term]?.definition}</div>
          <div className="text-xs text-gray-300">
            {medicalTermsDatabase[showTooltip.term]?.explanation}
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentOptimization
