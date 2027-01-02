# 🚀 Alfin Agustiar Portfolio

A modern, responsive portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Showcasing the work and skills of Alfin Agustiar, a passionate Frontend Developer and Freelancer.

## ✨ Features

### 🎨 **Modern Design**
- **Glassmorphism Effects** - Beautiful glass-like UI elements
- **Gradient Animations** - Dynamic color transitions and effects
- **Smooth Animations** - Powered by Framer Motion for fluid interactions
- **Responsive Design** - Optimized for all devices and screen sizes

### 🛠️ **Technical Stack**
- **Next.js 15** - Latest React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Advanced animations and transitions
- **Lucide React** - Beautiful icon library
- **React Icons** - Comprehensive icon collection

### 📱 **Performance & SEO**
- **Optimized Performance** - Fast loading with Turbopack
- **SEO Optimized** - Meta tags, Open Graph, and structured data
- **PWA Ready** - Progressive Web App capabilities
- **Accessibility** - WCAG compliant design
- **Error Handling** - Robust error boundaries

### 🎯 **Portfolio Sections**
- **Hero Section** - Animated introduction with typing effect
- **About** - Personal information and background
- **Skills** - Technical skills and expertise
- **Projects** - Showcase of recent work
- **Experience** - Professional experience and achievements
- **Contact** - Contact information and social links
- **Footer** - Additional links and information

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/alfinagustiar/portfolio-alfin.git
   cd portfolio-alfin
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfolio-alfin/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── components/        # React components
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorBoundary.tsx
│   └── lib/               # Utilities and data
│       └── data.ts        # Portfolio data
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Customization

### Updating Personal Information
Edit `src/lib/data.ts` to update:
- Personal information
- Skills and expertise
- Projects and experience
- Contact details

### Styling
- **Colors**: Modify CSS variables in `src/app/globals.css`
- **Animations**: Adjust Framer Motion configurations
- **Layout**: Update Tailwind classes in components

### Adding New Sections
1. Create new component in `src/components/`
2. Add data to `src/lib/data.ts`
3. Import and add to `src/app/page.tsx`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌟 Key Features

### Animations
- **Typing Effect** - Dynamic text animation in hero section
- **Scroll Animations** - Elements animate on scroll
- **Hover Effects** - Interactive hover states
- **Particle Effects** - Floating background elements

### Performance
- **Image Optimization** - Next.js automatic image optimization
- **Code Splitting** - Automatic code splitting
- **Lazy Loading** - Components load on demand
- **Caching** - Optimized caching strategies

### SEO
- **Meta Tags** - Comprehensive meta information
- **Open Graph** - Social media sharing
- **Structured Data** - Rich snippets support
- **Sitemap** - Automatic sitemap generation

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Use `npm run build` and deploy `out` folder
- **GitHub Pages**: Configure for static export
- **AWS S3**: Upload built files

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 About Alfin Agustiar

**Alfin Agustiar** is a passionate Frontend Developer and Freelancer based in Indonesia. Specializing in:
- **Flutter & Dart** - Mobile app development
- **React.js** - Web application development
- **Node.js** - Backend development
- **UI/UX Design** - User interface design

### Contact Information
- **Email**: alvinagustiar774@gmail.com
- **Phone**: +62 851 9845 7985
- **Location**: Mataram, Sekarbela, Kekalik
- **GitHub**: [@alfinagustiar](https://github.com/alfinagustiar)
- **Instagram**: [@alvinagustiarr](https://instagram.com/alvinagustiarr)

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Framer Motion** - For smooth animations
- **Lucide React** - For beautiful icons
- **Vercel** - For hosting and deployment

---

⭐ **Star this repository if you found it helpful!**
