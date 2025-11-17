# Bhavesh Goswami - Portfolio Website

A modern, production-ready portfolio website built with Next.js 14, TypeScript, TailwindCSS, and Framer Motion.

## Features

- ✨ Modern, responsive design with dark/light mode
- 🚀 Built with Next.js 14 (App Router)
- 💻 TypeScript for type safety
- 🎨 TailwindCSS for styling
- 🎭 Framer Motion for smooth animations
- 🎯 ShadCN UI components
- 📱 Fully responsive and mobile-friendly
- 🔍 SEO optimized
- ⚡ Fast and performant

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **UI Components:** ShadCN UI
- **Theme:** next-themes (dark/light mode)
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── about/        # About page
│   │   ├── experience/   # Experience page
│   │   ├── projects/     # Projects page
│   │   ├── contact/      # Contact page
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── ui/          # ShadCN UI components
│   │   ├── header.tsx   # Navigation header
│   │   ├── footer.tsx   # Footer component
│   │   └── theme-toggle.tsx
│   ├── data/            # Data files
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── personal.ts
│   └── lib/             # Utility functions
│       └── utils.ts
├── public/              # Static assets
└── package.json
```

## Customization

### Update Personal Information

Edit the data files in `src/data/`:
- `personal.ts` - Personal info, education, awards
- `experience.ts` - Work experience
- `projects.ts` - Project details
- `skills.ts` - Technical skills

### Styling

The project uses TailwindCSS with custom theme variables defined in `src/app/globals.css`. You can customize colors, fonts, and other design tokens there.

## Deployment

### Quick Deploy to Vercel (Recommended)

**Easiest Method:**

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Select your repository
   - Click "Deploy" (settings are auto-detected)
   - Your site will be live in 2-3 minutes! 🎉

**That's it!** Your portfolio will be live at `your-project-name.vercel.app`

### Other Deployment Options

This project can also be deployed on:
- **Netlify** - Similar to Vercel, connect GitHub repo
- **AWS Amplify** - For AWS users
- **Any platform** that supports Next.js

### Test Build Locally First

Before deploying, test your production build:

```bash
npm run build
npm start
```

Visit `http://localhost:3000` to preview your production build.

📖 **For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**

## License

This project is open source and available under the MIT License.

## Contact

- **Email:** bhaveshgoswami3432@gmail.com
- **LinkedIn:** [linkedin.com/in/bhavesh-goswami11](https://linkedin.com/in/bhavesh-goswami11)
- **GitHub:** [github.com/BhaveshGoswami11](https://github.com/BhaveshGoswami11)

