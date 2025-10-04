import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            © 2025 MedIndia4U Pvt Ltd. All rights reserved.
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span>Made with</span>
            <span className="mx-1 text-blue-600 font-semibold">Emergent</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
