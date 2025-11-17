# OccasionSuper Frontend

A modern, responsive React application for the OccasionSuper event planning platform, built with Vite and featuring a comprehensive vendor management system.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Backend API running (see backend README)

### Installation

1. **Clone and navigate to frontend directory**
```bash
git clone <repository-url>
cd OcassionSuper/frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration**
Create a `.env` file in the frontend root directory:
```env
# Backend API Configuration
VITE_BACKEND_URL=http://localhost:5000

# EmailJS Configuration (for contact forms)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Cloudinary Configuration (for file uploads)
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

4. **Start development server**
```bash
npm run dev
```

The application will start on `http://localhost:5173`

## 🏗️ Project Structure

```
frontend/
├── public/
│   ├── occasion Logo.png        # Application logo
│   └── vite.svg                # Vite default icon
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── EventPlanning/      # Event planning wizard components
│   │   ├── VendorRegister/     # Vendor registration components
│   │   ├── AdminContent.jsx    # Admin dashboard content
│   │   ├── Card.jsx           # Generic card component
│   │   ├── CustomerStories.jsx # Customer testimonials
│   │   ├── FeatureCard.jsx    # Feature showcase cards
│   │   ├── FileUploadTest.jsx  # File upload testing
│   │   ├── Footer.jsx         # Site footer
│   │   ├── GetStarted.jsx     # Getting started section
│   │   ├── Hero.jsx           # Hero section
│   │   ├── HowItWorks.jsx     # How it works section
│   │   ├── Login.jsx          # Login form
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── Packages.jsx       # Service packages
│   │   ├── Quote.jsx          # Quote request form
│   │   ├── RecommendationCard.jsx # AI recommendations
│   │   ├── ReviewCard.jsx     # Review cards
│   │   ├── SearchBar.jsx      # Search functionality
│   │   ├── ServiceCard.jsx    # Service display cards
│   │   ├── Services.jsx       # Services section
│   │   ├── ShowHideButton.jsx # Toggle button
│   │   ├── ThankYou.jsx       # Thank you page
│   │   ├── VendorContent.jsx  # Vendor dashboard content
│   │   ├── VendorDetails.jsx  # Vendor details display
│   │   ├── VendorIntro.jsx    # Vendor introduction
│   │   ├── VendorProfile.jsx  # Vendor profile management
│   │   └── VendorUserForm.jsx # Vendor user form
│   ├── pages/                 # Page components
│   │   ├── customer/          # Customer-specific pages
│   │   ├── Admin.jsx          # Admin page
│   │   ├── AdminDashboard.jsx # Admin dashboard
│   │   ├── AIRecommendations.jsx # AI recommendations page
│   │   ├── EventPlanning.jsx  # Event planning wizard
│   │   ├── ForgotPassword.jsx # Password reset
│   │   ├── Home.jsx           # Home page
│   │   ├── Services.jsx       # Services listing
│   │   ├── VendorAuth.jsx     # Vendor authentication
│   │   ├── VendorDashBoard.jsx # Vendor dashboard
│   │   ├── VendorUsers.jsx    # Vendor users management
│   │   └── VendorUsersList.jsx # Vendor users listing
│   ├── utils/                 # Utility functions
│   │   └── passwordGenerator.js # Password generation utility
│   ├── workers/               # Web workers
│   │   └── fileUploadWorker.js # File upload worker
│   ├── assets/                # Static assets
│   │   ├── images/            # Image files
│   │   └── index.js           # Asset exports
│   ├── App.jsx                # Main App component
│   ├── App.css                # Global styles
│   ├── index.css              # Base styles
│   └── main.jsx               # Application entry point
├── package.json
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── eslint.config.js          # ESLint configuration
├── vercel.json               # Vercel deployment configuration
└── README.md
```

## 🛠️ Technology Stack

### Core Framework
- **React 19.1.1** - UI library
- **Vite 7.1.2** - Build tool and dev server [[memory:7019038]]

### UI & Styling
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **Material-UI (MUI) 7.3.1** - React component library
- **Lucide React 0.542.0** - Icon library
- **React Icons 5.5.0** - Additional icon sets

### Routing & Navigation
- **React Router DOM 7.8.2** - Client-side routing

### HTTP & API
- **Axios 1.11.0** - HTTP client for API calls

### File Management
- **Cloudinary 2.7.0** - Cloud file storage
- **Multer 2.0.2** - File upload handling

### Email & Communication
- **EmailJS 4.4.1** - Email service integration

### Data Visualization
- **Recharts 3.2.0** - Chart library for analytics

### Development Tools
- **ESLint 9.33.0** - Code linting
- **PostCSS 8.5.6** - CSS processing

## 🎨 Component Architecture

### Page Components

#### Home Page (`Home.jsx`)
- Hero section with call-to-action
- Featured services showcase
- Customer testimonials
- How it works section
- Service categories overview

#### Event Planning (`EventPlanning.jsx`)
Multi-step wizard for event planning:
- **EventBasics.jsx** - Event type, date, guest count
- **VenuePreferences.jsx** - Location and venue requirements
- **ServicesRequired.jsx** - Service categories selection
- **BudgetPriorities.jsx** - Budget allocation
- **SpecialInstructions.jsx** - Custom requirements

#### Vendor Registration (`VendorRegister/`)
Comprehensive vendor onboarding:
- **Register.jsx** - Main registration container
- **VendorStep1.jsx** - Business information
- **VendorStep2.jsx** - Service details
- **VendorStep3.jsx** - Document uploads
- **VendorStep4.jsx** - Review and submission

#### Admin Dashboard (`AdminDashboard.jsx`)
- Vendor management interface
- User administration
- Analytics and reporting
- System configuration

#### Vendor Dashboard (`VendorDashBoard.jsx`)
- Profile management
- Service listings
- Booking management
- Performance analytics

### Reusable Components

#### Navigation (`Navbar.jsx`)
- Responsive navigation bar
- User authentication state
- Role-based menu items
- Mobile-friendly hamburger menu

#### File Upload (`FileUpload.jsx`)
- Drag-and-drop interface
- Progress tracking
- Cloudinary integration
- Multiple file format support

#### Search & Filter (`SearchBar.jsx`)
- Real-time search functionality
- Category filtering
- Location-based search
- Advanced filter options

## 🎯 Key Features

### 1. Multi-Role Authentication
- **Customer**: Browse services, plan events, book vendors
- **Vendor**: Manage profile, handle bookings, track performance
- **Admin**: Oversee platform, manage users, approve vendors

### 2. Event Planning Wizard
Interactive step-by-step event planning:
- Event basics (type, date, guests)
- Venue preferences and requirements
- Service category selection
- Budget planning and allocation
- Special instructions and customizations

### 3. Vendor Management System
Comprehensive vendor onboarding:
- Business information collection
- Service category selection
- Document verification
- Profile completion tracking
- Admin approval workflow

### 4. File Upload System
Advanced file handling:
- Cloudinary cloud storage
- Web worker for background uploads
- Progress tracking and error handling
- Multiple file format support
- Automatic optimization

### 5. AI-Powered Recommendations
- Personalized service suggestions
- Budget-optimized recommendations
- Vendor matching algorithms
- Real-time availability checking

### 6. Responsive Design
- Mobile-first approach
- Cross-device compatibility
- Touch-friendly interfaces
- Optimized performance

## 🔧 Development Commands

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint -- --fix
```

## 🌐 Environment Variables

### Required Variables
```env
# Backend API URL
VITE_BACKEND_URL=http://localhost:5000

# For production
VITE_BACKEND_URL=https://your-backend-api.com
```

### Optional Variables
```env
# EmailJS Configuration (for contact forms)
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxx

# Cloudinary Configuration (for file uploads)
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile-First Approach
All components are designed with mobile-first principles:
- Touch-friendly interfaces
- Optimized navigation
- Reduced data usage
- Fast loading times

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. **Connect Repository**
   - Link your GitHub repository to Vercel
   - Configure build settings

2. **Environment Variables**
   Set the following in Vercel dashboard:
   ```
   VITE_BACKEND_URL=https://your-backend-api.com
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Build Configuration**
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "installCommand": "npm install"
   }
   ```

4. **Deploy**
   - Automatic deployment on git push
   - Preview deployments for pull requests

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Upload dist folder**
   - Upload the `dist` folder to your hosting provider
   - Configure server to serve index.html for all routes

3. **Configure environment variables**
   - Set production environment variables on your hosting platform

### Other Deployment Options

#### Netlify
- Drag and drop `dist` folder
- Configure redirects for SPA routing
- Set environment variables in dashboard

#### GitHub Pages
- Use GitHub Actions for automated deployment
- Configure custom domain if needed

#### AWS S3 + CloudFront
- Upload to S3 bucket
- Configure CloudFront distribution
- Set up custom domain and SSL

## 🔧 Configuration Files

### Vite Configuration (`vite.config.js`)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Additional configuration for production
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser'
  }
})
```

### Tailwind Configuration
Tailwind CSS is configured with custom theme extensions and component utilities.

### ESLint Configuration
Modern ESLint configuration with React-specific rules and accessibility checks.

## 🧪 Testing

### Component Testing
```bash
# Run component tests (if configured)
npm run test

# Run tests in watch mode
npm run test:watch
```

### Manual Testing Checklist
- [ ] User authentication flows
- [ ] Vendor registration process
- [ ] File upload functionality
- [ ] Responsive design on different devices
- [ ] Cross-browser compatibility
- [ ] API integration
- [ ] Form validations
- [ ] Navigation and routing

## 🎨 Styling Guidelines

### CSS Architecture
- **Tailwind CSS**: Utility-first styling
- **Component Styles**: Scoped CSS modules
- **Global Styles**: Base styles in `index.css`

### Design System
- **Colors**: Consistent color palette
- **Typography**: Responsive font scales
- **Spacing**: Consistent spacing system
- **Components**: Reusable UI components

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance

## 🔍 Performance Optimization

### Build Optimizations
- **Code Splitting**: Automatic route-based splitting
- **Tree Shaking**: Unused code elimination
- **Minification**: JavaScript and CSS minification
- **Asset Optimization**: Image and font optimization

### Runtime Optimizations
- **Lazy Loading**: Component lazy loading
- **Memoization**: React.memo and useMemo
- **Virtual Scrolling**: For large lists
- **Image Optimization**: WebP format support

## 🐛 Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
npm run dev -- --force
```

#### Environment Variables Not Loading
- Ensure variables start with `VITE_`
- Restart development server after changes
- Check for typos in variable names

#### API Connection Issues
- Verify backend is running
- Check CORS configuration
- Validate API endpoints

#### File Upload Issues
- Check Cloudinary configuration
- Verify upload presets
- Test with different file formats

### Debug Mode
```bash
# Enable debug logging
VITE_DEBUG=true npm run dev
```

## 📚 Additional Resources

### Documentation
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Material-UI Documentation](https://mui.com/)

### Learning Resources
- [React Router Tutorial](https://reactrouter.com/en/main)
- [Axios Documentation](https://axios-http.com/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style Guidelines
- Use functional components with hooks
- Follow ESLint rules
- Write descriptive commit messages
- Add comments for complex logic
- Maintain responsive design principles

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check browser console for errors
- Review network tab for API issues
- Consult the troubleshooting section above