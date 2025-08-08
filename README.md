# Personal Homepage

A modern, responsive personal homepage built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your professional information, bio, and links to your resume and social profiles.

## Features

- 🎨 Modern, responsive design with dark mode support
- 📱 Mobile-friendly layout
- ⚡ Fast performance with Next.js
- 🎯 SEO optimized
- 🔗 Easy to customize links and content
- 📄 Resume download functionality
- 📧 Contact information integration

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd personal-homepage
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Customization

### Personal Information

Edit the following files to customize your personal information:

1. **Bio Section**: Update the content in `app/page.tsx` in the "About Me" section
2. **Contact Links**: Modify the email, GitHub, and LinkedIn links in the "Get In Touch" section
3. **Resume**: Add your resume PDF file to the `public` folder and name it `resume.pdf`

### Styling

- The app uses Tailwind CSS for styling
- Colors and themes can be customized in `tailwind.config.ts`
- Global styles are in `app/globals.css`

## Deployment to Vercel

### Step 1: Prepare Your Project

1. Make sure your project is in a Git repository (GitHub, GitLab, or Bitbucket)
2. Ensure all your changes are committed and pushed to the repository

### Step 2: Create a Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Sign up for a free account (you can use GitHub, GitLab, or Bitbucket to sign up)

### Step 3: Deploy Your Project

1. **Option A: Deploy via Vercel Dashboard**
   - Log in to your Vercel dashboard
   - Click "New Project"
   - Import your Git repository
   - Vercel will automatically detect it's a Next.js project
   - Click "Deploy"

2. **Option B: Deploy via Vercel CLI**
   - Install Vercel CLI globally:
     ```bash
     npm install -g vercel
     ```
   - Run the deployment command:
     ```bash
     vercel
     ```
   - Follow the prompts to link your project

### Step 4: Configure Your Domain (Optional)

1. In your Vercel dashboard, go to your project settings
2. Navigate to the "Domains" section
3. Add your custom domain if you have one
4. Vercel will provide you with DNS configuration instructions

### Step 5: Automatic Deployments

- Every time you push changes to your main branch, Vercel will automatically deploy the updates
- You can also set up preview deployments for pull requests

## Project Structure

```
personal-homepage/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main homepage component
├── public/
│   └── resume.pdf           # Your resume (add this file)
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## Customization Checklist

Before deploying, make sure to:

- [ ] Update the bio content in `app/page.tsx`
- [ ] Replace `your.email@example.com` with your actual email
- [ ] Update GitHub and LinkedIn URLs with your profiles
- [ ] Add your resume PDF to the `public` folder
- [ ] Update the footer with your name
- [ ] Customize colors and styling if desired

## Technologies Used

- **Next.js 14** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vercel** - Deployment platform

## Support

If you encounter any issues or have questions about deployment, check out:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

This project is open source and available under the [MIT License](LICENSE).
