import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getHouses } from '../utils/api'
import { useAuth } from '../contexts/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [houses, setHouses] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    const fetchHouses = async () => {
      try {
        const data = await getHouses()
        setHouses(data)
      } catch (error) {
        console.error('Error fetching houses:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchHouses()
  }, [])

  const filteredHouses = houses.filter(house => {
    const matchesSearch = house.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         house.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || house.type.toLowerCase() === filterType.toLowerCase()
    return matchesSearch && matchesType
  })

  const houseTypes = ['all', 'Family', 'Apartment', 'Studio', 'Villa']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-accent-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome back, {user?.name}!</h1>
            <p className="text-xl text-primary-100">Find your perfect home from our extensive collection</p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <input
                  type="text"
                  placeholder="Search properties by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Property Types</option>
                  {houseTypes.slice(1).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Properties Grid */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredHouses.map((house, index) => (
                  <div key={house.id} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div className="relative h-48 overflow-hidden">
                      <img src={house.image} alt={house.title} className="w-full h-full object-cover" />
                      <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {house.type}
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                        ৳{house.price.toLocaleString()}/month
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{house.title}</h3>
                      <p className="text-gray-600 mb-4 text-sm">{house.location}</p>
                      
                      <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                        <span>{house.bedrooms} Beds</span>
                        <span>{house.bathrooms} Baths</span>
                        <span>{house.area} sqft</span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {house.features.slice(0, 3).map((feature, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        <Link 
                          to={`/house/${house.id}`}
                          className="flex-1 btn-primary text-center"
                        >
                          View Details
                        </Link>
                        <Link 
                          to={`/checkout/${house.id}`}
                          className="flex-1 btn-secondary text-center"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredHouses.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🏠</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No properties found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters</p>
                  <button 
                    onClick={() => { setSearchTerm(''); setFilterType('all') }}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default Dashboard