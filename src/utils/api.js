// Mock API functions for demonstration
export const mockHouses = [
  {
    id: 1,
    title: "Modern Family Home",
    description: "Spacious 4 bedroom house with modern amenities and beautiful garden",
    price: 25000,
    location: "Dhanmondi, Dhaka",
    bedrooms: 4,
    bathrooms: 3,
    area: 2200,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["Air Conditioning", "Garden", "Parking", "Security"],
    type: "Family"
  },
  {
    id: 2,
    title: "Luxury Apartment",
    description: "Elegant 2 bedroom apartment in the heart of the city",
    price: 18000,
    location: "Gulshan, Dhaka",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["Gym", "Pool", "24/7 Security", "Elevator"],
    type: "Apartment"
  },
  {
    id: 3,
    title: "Cozy Studio",
    description: "Perfect studio apartment for young professionals",
    price: 12000,
    location: "Banani, Dhaka",
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["Wi-Fi", "Kitchen", "Laundry", "Balcony"],
    type: "Studio"
  },
  {
    id: 4,
    title: "Villa with Pool",
    description: "Luxurious villa with private pool and stunning views",
    price: 45000,
    location: "Baridhara, Dhaka",
    bedrooms: 5,
    bathrooms: 5,
    area: 4500,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["Private Pool", "Garden", "Garage", "Security"],
    type: "Villa"
  }
]

export const mockTestimonials = [
  {
    id: 1,
    name: "John Smith",
    location: "Dhanmondi",
    text: "Finding my dream home was never this easy! SmartRent made the entire process seamless and stress-free.",
    rating: 5
  },
  {
    id: 2,
    name: "Sarah Johnson",
    location: "Gulshan",
    text: "Excellent service and great properties. The team was very helpful throughout the entire process.",
    rating: 5
  },
  {
    id: 3,
    name: "Michael Brown",
    location: "Banani",
    text: "Highly recommended! The property listings are accurate and the booking process is very convenient.",
    rating: 4
  }
]

export const mockStats = [
  {
    label: "Happy Customers",
    value: "1000+"
  },
  {
    label: "Properties Listed",
    value: "500+"
  },
  {
    label: "Cities Covered",
    value: "15+"
  },
  {
    label: "Years of Experience",
    value: "5+"
  }
]

// Mock API calls
export const getHouses = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockHouses), 500)
  })
}

export const getHouseById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockHouses.find(house => house.id === parseInt(id))), 500)
  })
}

export const getTestimonials = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockTestimonials), 500)
  })
}