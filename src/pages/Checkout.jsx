import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { getHouseById } from '../utils/api'
import { useAuth } from '../contexts/AuthContext'

const Checkout = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [house, setHouse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      address: '',
      moveInDate: '',
      duration: '12'
    }
  })

  useEffect(() => {
    const fetchHouse = async () => {
      try {
        const data = await getHouseById(id)
        setHouse(data)
      } catch (error) {
        console.error('Error fetching house:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchHouse()
  }, [id])

  const onSubmit = async (data) => {
    setPaymentLoading(true)
    
    try {
      // Simulate SSLCOMMERZ payment process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock payment success
      setPaymentSuccess(true)
      
      // In a real application, you would:
      // 1. Send order data to your backend
      // 2. Backend would communicate with SSLCOMMERZ API
      // 3. Handle payment response and redirect accordingly
      
      console.log('Order data:', {
        ...data,
        houseId: house.id,
        houseTitle: house.title,
        totalAmount: house.price
      })
      
    } catch (error) {
      console.error('Payment failed:', error)
    } finally {
      setPaymentLoading(false)
    }
  }

  const calculateTotal = (duration) => {
    if (!house) return 0
    return house.price * parseInt(duration)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!house) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏠</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Property Not Found</h1>
          <p className="text-gray-600 mb-8">The property you're trying to book doesn't exist.</p>
          <button onClick={() => navigate('/dashboard')} className="btn-primary">
            Back to Properties
          </button>
        </div>
      </div>
    )
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-6">Your booking has been confirmed. You will receive a confirmation email shortly.</p>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600 mb-2">Booking Reference: <span className="font-semibold">#{Math.floor(Math.random() * 1000000)}</span></p>
            <p className="text-sm text-gray-600">Property: <span className="font-semibold">{house.title}</span></p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="flex-1 btn-primary"
            >
              View Properties
            </button>
            <button 
              onClick={() => navigate('/')}
              className="flex-1 btn-secondary"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="flex items-center space-x-4 mb-6">
                <img src={house.image} alt={house.title} className="w-20 h-20 object-cover rounded-lg" />
                <div>
                  <h3 className="font-semibold text-gray-900">{house.title}</h3>
                  <p className="text-gray-600 text-sm">{house.location}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2">
                    <span>{house.bedrooms} Beds</span>
                    <span>{house.bathrooms} Baths</span>
                    <span>{house.area} sqft</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Monthly Rent</span>
                  <span className="font-semibold">৳{house.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Security Deposit</span>
                  <span className="font-semibold">৳{house.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Service Charge</span>
                  <span className="font-semibold">৳500</span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total Amount</span>
                    <span>৳{(house.price * 2 + 500).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary-500 transition-colors">
                    <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-2">
                      <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04a13.073 13.073 0 0 0 7.05 2.04c8.017 0 12.404-6.73 12.404-12.402 0-.195-.004-.39-.012-.583.94-.69 1.76-1.56 2.41-2.55z"/>
                      </svg>
                    </div>
                    <p className="text-center text-sm font-medium">bKash</p>
                  </div>
                  <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary-500 transition-colors">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto mb-2">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.001c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 22.955 24 17.99 24 12.001z"/>
                      </svg>
                    </div>
                    <p className="text-center text-sm font-medium">Nagad</p>
                  </div>
                  <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary-500 transition-colors">
                    <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mx-auto mb-2">
                      <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
                        <path d="M11 7h2v7h-2zM11 16h2v2h-2z"/>
                      </svg>
                    </div>
                    <p className="text-center text-sm font-medium">Rocket</p>
                  </div>
                  <div className="border-2 border-primary-500 rounded-lg p-4 bg-primary-50">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary-600 rounded-full mx-auto mb-2">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
                        <path d="M11 7h2v7h-2zM11 16h2v2h-2z"/>
                      </svg>
                    </div>
                    <p className="text-center text-sm font-medium">SSLCommerz</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Form */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Booking</h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    {...register('phone', { 
                      required: 'Phone number is required',
                      pattern: {
                        value: /^(\+880|880|0)?1[3-9]\d{8}$/,
                        message: 'Please enter a valid Bangladeshi phone number'
                      }
                    })}
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Complete Address</label>
                  <textarea
                    {...register('address', { required: 'Address is required' })}
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Enter your complete address"
                  ></textarea>
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Move-in Date</label>
                    <input
                      {...register('moveInDate', { required: 'Move-in date is required' })}
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    {errors.moveInDate && <p className="text-red-500 text-sm mt-1">{errors.moveInDate.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Booking Duration (Months)</label>
                    <select
                      {...register('duration')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="6">6 Months</option>
                      <option value="12">12 Months</option>
                      <option value="18">18 Months</option>
                      <option value="24">24 Months</option>
                    </select>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-3 mb-2">
                    <input type="checkbox" id="terms" required className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                    <label htmlFor="terms" className="text-sm text-gray-700">
                      I agree to the <Link to="#" className="text-primary-600 hover:text-primary-500">terms and conditions</Link> and <Link to="#" className="text-primary-600 hover:text-primary-500">privacy policy</Link>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={paymentLoading}
                  className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {paymentLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Processing Payment...
                    </div>
                  ) : (
                    `Pay ৳${(house.price * 2 + 500).toLocaleString()} Now`
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Checkout