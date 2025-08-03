import React, { useState } from 'react'
import { Eye, EyeOff, ShoppingCart, Mail, Lock, User } from 'lucide-react'
import toast from "react-hot-toast"
import { useNavigate } from 'react-router-dom'

const Login = ({ getUser }) => {
  const initialData = {
    email: "",
    password: ""
  }

  const [formData, setFormData] = useState(initialData)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      })

      const data = await res.json()

      if (data.success) {
        setFormData(initialData)
        toast.success(data.message)
        getUser()
        navigate("/")
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error("Something went wrong.")
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen pt-32 pb-10 flex items-center justify-center px-4 bg-gradient-to-br from-indigo-100 to-white'>
      <div className='relative z-10 w-full max-w-md'>
        <div className='bg-white rounded-2xl p-8 shadow-xl border border-gray-200'>
          {/* Header */}
          <div className='text-center mb-8'>
            <div className='inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full mb-4 shadow-md'>
              <ShoppingCart className='w-8 h-8 text-white' />
            </div>
            <h1 className='text-3xl font-bold text-gray-800 mb-2'>Welcome Back!</h1>
            <p className='text-gray-600'>Sign in to your shopping account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Email */}
            <div className='relative'>
              <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                <Mail className='h-5 w-5 text-gray-400' />
              </div>
              <input
                type="email"
                placeholder='Enter your email'
                name='email'
                className='w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete='off'
              />
            </div>

            {/* Password */}
            <div className='relative'>
              <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                <Lock className='h-5 w-5 text-gray-400' />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder='Enter your password'
                name='password'
                className='w-full pl-10 pr-12 py-3 bg-gray-50 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete='off'
              />
              <button
                type="button"
                className='absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition-colors'
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
              </button>
            </div>

            {/* Button */}
            <button
              type='submit'
              className='w-full py-3 px-4 bg-indigo-500 hover:bg-indigo-600 font-semibold rounded-xl text-white shadow-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
            >
              {loading ? (
                <div className='flex items-center justify-center'>
                  <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
                  Signing in...
                </div>
              ) : (
                <div className='flex items-center justify-center'>
                  <User className='w-5 h-5 mr-2' />
                  Sign In
                </div>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className='my-6 flex items-center'>
            <div className='flex-1 border-t border-gray-200'></div>
            <span className='px-4 text-gray-500 text-sm'>or</span>
            <div className='flex-1 border-t border-gray-200'></div>
          </div>

          {/* Register */}
          <div className='text-center'>
            <p className='text-gray-600'>
              Don't have an account?{' '}
              <button
                className='text-indigo-600 hover:text-indigo-800 font-semibold transition duration-200 hover:underline'
                onClick={() => navigate("/register")}
              >
                Create Account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
