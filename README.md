# Smart House Rent System

A modern, responsive house rent management system built with ReactJS and TailwindCSS. This project provides a comprehensive platform for property management with user authentication, property listings, and secure payment integration.

## Features

### 🏠 **Property Management**
- Browse featured properties with detailed information
- Search and filter properties by type and location
- View property details with high-quality images
- Property types: Family homes, Apartments, Studios, Villas

### 🔐 **User Authentication**
- Secure login and registration system
- Protected routes for authenticated users
- User profile management
- Local storage for session persistence

### 💰 **Payment Integration**
- SSLCOMMERZ payment gateway integration
- Multiple payment method support (bKash, Nagad, Rocket, SSLCommerz)
- Secure booking process with order forms
- Payment confirmation and booking references

### 📱 **Responsive Design**
- Mobile-first design approach
- Fully responsive across all devices
- Modern UI with smooth animations
- Accessibility-focused design

### 🎨 **Modern UI/UX**
- 6-7 section landing page with hero, features, stats, properties, testimonials, and CTA
- Clean, professional color scheme
- Smooth scrolling and hover effects
- Loading states and error handling

## Tech Stack

- **Frontend**: ReactJS 18
- **Styling**: TailwindCSS 3
- **Routing**: React Router DOM 6
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **JavaScript**: ES6+

## Project Structure

```
Smart_House_Rent_System/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx      # Navigation bar
│   │   └── Footer.jsx      # Footer component
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Landing page with 6-7 sections
│   │   ├── Login.jsx       # User login
│   │   ├── Register.jsx    # User registration
│   │   ├── Dashboard.jsx   # Property dashboard
│   │   ├── HouseDetails.jsx # Property details
│   │   └── Checkout.jsx    # Booking and payment
│   ├── contexts/           # React contexts
│   │   └── AuthContext.jsx # Authentication context
│   ├── utils/              # Utility functions
│   │   └── api.js          # Mock API functions
│   ├── App.jsx             # Main app component
│   └── main.jsx            # Entry point
├── index.html              # HTML template
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── package.json            # Project dependencies
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Smart_House_Rent_System
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### For Users
1. **Browse Properties**: Visit the homepage to see featured properties
2. **Search & Filter**: Use the search bar and filters to find specific properties
3. **View Details**: Click on any property to see detailed information
4. **Book Property**: Use the checkout page to book and pay for properties
5. **User Dashboard**: Registered users can access their dashboard for bookings

### For Property Owners
- The system provides a platform to showcase properties
- Detailed property information and high-quality images
- Secure payment processing through SSLCOMMERZ

## Key Features Implementation

### 1. Landing Page Sections
- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **Features Section**: Highlight key benefits and features
- **Stats Section**: Display company statistics with animated counters
- **Properties Section**: Showcase featured properties
- **Testimonials Section**: Customer reviews and ratings
- **CTA Section**: Final call-to-action for conversions

### 2. Authentication System
- JWT-like token storage in localStorage
- Protected routes for authenticated users only
- Form validation and error handling
- Remember me functionality

### 3. Payment System
- SSLCOMMERZ integration for secure payments
- Multiple payment method options
- Order form with validation
- Payment confirmation and booking reference

### 4. Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Development

### Adding New Properties
1. Update the `mockHouses` array in `src/utils/api.js`
2. Add property details including images, features, and pricing

### Customizing Styling
1. Modify color schemes in `tailwind.config.js`
2. Update custom CSS in `src/index.css`
3. Use Tailwind classes for component styling

### Adding New Features
1. Create new components in `src/components/`
2. Add new pages in `src/pages/`
3. Update routing in `src/App.jsx`
4. Implement state management as needed

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments for implementation details

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**Smart House Rent System** - Making property rental easier and more secure! 🏡✨