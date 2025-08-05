# Sage Education Website

A fully responsive React educational institution website inspired by leading educational platforms like Sage Education, UniHawk, and Crimson Education. This modern, animated website showcases comprehensive educational services with a focus on student success and academic excellence.

## 🌟 Features

### 🎨 Design & User Experience
- **Fully Responsive Design** - Optimized for all devices (desktop, tablet, mobile)
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Hover Effects** - Interactive elements with engaging hover animations
- **Smooth Transitions** - Framer Motion powered animations throughout
- **Professional Color Scheme** - Blue gradient theme with modern typography

### 📱 Pages & Navigation
- **Home** - Hero section, features, testimonials, and call-to-action
- **About** - Mission, vision, team, and company story
- **Services** - Educational programs and offerings
- **Events** - Upcoming and past events with registration
- **Workshops** - Educational workshops and training programs
- **Blogs** - Educational articles and insights
- **Newsletter** - Subscription and archive functionality
- **Contact** - Comprehensive contact form and information
- **Student Portal** - Secure access to student data

### 📋 Contact Form Features
- **Comprehensive Student Registration** including:
  - Student Name and Email
  - Phone Number
  - Parents Name and Phone Number
  - Class/Grade Selection
  - Complete Address
  - Additional Message
- **Form Validation** - Real-time validation with error handling
- **Success Feedback** - User-friendly success messages
- **Data Storage** - Local storage for demo purposes

### 🔐 Student Portal System
- **Secure Login** - Username/password authentication
- **Dashboard** - Overview of student registrations
- **Search & Filter** - Advanced filtering and search capabilities
- **Data Export** - CSV export functionality
- **Responsive Table** - Clean data presentation
- **Demo Credentials**: 
  - Username: `admin`
  - Password: `admin123`

### 🛠 Technical Features
- **React 18** - Latest React features and hooks
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations and transitions
- **React Icons** - Comprehensive icon library
- **CSS Grid & Flexbox** - Modern layout techniques
- **Tailwind CSS** - Utility-first CSS framework
- **Local Storage** - Data persistence for demo

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd sage-education-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js       # Navigation component
│   └── Footer.js       # Footer component
├── pages/              # Page components
│   ├── Home.js         # Home page
│   ├── About.js        # About page
│   ├── Services.js     # Services page
│   ├── Events.js       # Events page
│   ├── Workshops.js    # Workshops page
│   ├── Blogs.js        # Blogs page
│   ├── Newsletter.js   # Newsletter page
│   ├── Contact.js      # Contact page
│   └── StudentPortal.js # Student portal
├── App.js              # Main app component
├── index.js            # App entry point
└── index.css           # Global styles
```

## 🎯 Key Features Explained

### Contact Form
The contact form includes all requested fields:
- Student information (name, email, phone, class)
- Parent/guardian information (name, phone)
- Address field
- Additional message
- Form validation and error handling
- Success feedback

### Student Portal
- Secure login system with demo credentials
- Dashboard with registration statistics
- Search and filter functionality
- Data export to CSV
- Responsive table design
- Real-time data updates

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Optimized navigation for mobile devices
- Touch-friendly interface elements

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Deploy to Vercel**
   ```bash
   vercel
   ```

### Deploy to GitHub Pages

1. **Add homepage to package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/your-repo-name"
   }
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy scripts to package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎨 Customization

### Colors
The color scheme can be customized by modifying the CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #2563eb;
  --primary-dark: #1d4ed8;
  --secondary-color: #f59e0b;
  --accent-color: #10b981;
  /* ... other colors */
}
```

### Content
- Update text content in respective page components
- Modify images and icons as needed
- Customize form fields in Contact.js
- Update navigation links in Navbar.js

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by educational websites like Sage Education, UniHawk, and Crimson Education
- Built with React and modern web technologies
- Icons from React Icons library
- Animations powered by Framer Motion

## 📞 Support

For support or questions, please contact:
- Email: support@sageeducation.ae
- Phone: +971 4 123 4567

---

**Built with ❤️ for educational excellence** 