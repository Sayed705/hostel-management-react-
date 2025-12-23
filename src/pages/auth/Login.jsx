import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '../../store/authStore'
import { FaLock, FaUser, FaBuilding, FaGraduationCap } from 'react-icons/fa'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import LanguageSelector from '../../components/common/LanguageSelector'

const Login = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { login } = useAuthStore()
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'admin'
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Mock authentication - In real app, make API call
      const mockUsers = {
        admin: { username: 'sadat', password: '123', role: 'admin', name: 'Admin ' },
        clerk: { username: 'said', password: '123', role: 'clerk', name: 'Clerk ' },
        student: { username: 'Amin', password: '123', role: 'student', name: 'Amin Student' }
      }

      const user = mockUsers[formData.role]
      
      if (formData.username === user.username && formData.password === user.password) {
        login(user, 'mock-token')
        
        // Redirect based on role
        switch (formData.role) {
          case 'admin':
            navigate('/admin')
            break
          case 'clerk':
            navigate('/clerk')
            break
          case 'student':
            navigate('/student')
            break
          default:
            navigate('/admin')
        }
      } else {
        setError(t('auth.invalidCredentials'))
      }
    } catch (err) {
      setError(t('common.error'))
    } finally {
      setLoading(false)
    }
  }

  const roleOptions = [
    { value: 'admin', label: t('roles.admin'), icon: <FaBuilding /> },
    { value: 'clerk', label: t('roles.clerk'), icon: <FaUser /> },
    { value: 'student', label: t('roles.student'), icon: <FaGraduationCap /> }
  ]

  return (
    // 
    <div className="min-h-screen bg-gradient from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
      
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <span className="text-3xl">🏨</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Hostel Management
            </h1>
            <p className="text-gray-600 mt-2">
              {t('common.welcomeBack')}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('auth.loginAs')}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {roleOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFormData({...formData, role: option.value})}
                    className={`p-4 border rounded-lg flex flex-col items-center justify-center transition-all ${
                      formData.role === option.value
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="text-lg mb-2">{option.icon}</div>
                    <span className="text-sm font-medium">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Username */}
            <Input
              label={t('auth.username')}
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              placeholder={t('auth.enterUsername')}
              icon={<FaUser className="w-4 h-4" />}
              required
            />

            {/* Password */}
            <Input
              label={t('auth.password')}
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder={t('auth.enterPassword')}
              icon={<FaLock className="w-4 h-4" />}
              required
            />

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                {t('auth.rememberMe')}
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="large"
              fullWidth
              loading={loading}
            >
              {t('auth.signIn')}
            </Button>

            {/* Demo Credentials */}
            {/* <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">{t('auth.demoCredentials')}:</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">{t('roles.admin')}:</span>
                  <span className="font-mono">admin / admin123</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">{t('roles.clerk')}:</span>
                  <span className="font-mono">clerk / clerk123</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">{t('roles.student')}:</span>
                  <span className="font-mono">student / student123</span>
                </div>
              </div>
            </div> */}
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t text-center">
            <p className="text-sm text-gray-600">
              {t('auth.forgotPassword')}{' '}
              <a href="#" className="text-blue-600 hover:text-blue-800">
                {t('auth.resetHere')}
              </a>
            </p>
            <p className="text-sm text-gray-600 mt-2">
              &copy; {new Date().getFullYear()} Hostel Management System
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login