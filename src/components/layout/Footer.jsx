import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaHeart } from 'react-icons/fa'

const Footer = () => {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-gray-600">
              &copy; {currentYear} Hostel Management System. {t('')}
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              {t('privacy Policy')}
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              {t('terms Of Service')}
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              {t('Contactus +93798116566')}
            </a>
          </div>
          
          <div className="mt-4 md:mt-0">
            <p className="text-sm text-gray-600 flex items-center">
              {t('By  ')}   {t( 'Said Rohullah Sadat')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer