# Tishy Patel - Personal Brand Website

A production-grade, premium personal portfolio and brand website for **Tishykumar Chandrakantbhai Patel**, Founder & CEO of QUANTIFYRE LLP and ENDLESSINFOSYS.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion & React Type Animation
- **CMS**: Sanity.io (Headless CMS)
- **Icons**: Lucide React + Custom Brand SVGs
- **Forms**: React Hook Form + Zod Validation

## 📂 Folder Structure

- `/src/app`: Next.js App Router routes and layouts.
- `/src/components/layout`: Core persistent UI (Navbar, Footer).
- `/src/components/sections`: Individual modular website sections (Hero, About, etc.).
- `/src/sanity/schemas`: Sanity.io data models for dynamic content management.
- `/src/styles`: Global CSS and Tailwind configurations.

## ⚙️ Setup Instructions

### 1. Clone & Install
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file based on `.env.example`:
```bash
NEXT_PUBLIC_SANITY_PROJECT_ID="your_id"
NEXT_PUBLIC_SANITY_DATASET="production"
```

### 3. CMS Setup (Sanity)
To manage content, you can run Sanity Studio:
```bash
npx sanity dev
```
(Requires Sanity CLI installation or running from the project root if configured).

### 4. Development Server
```bash
npm run dev
```

## 🌐 SEO & Performance
- Full JSON-LD Structured Data (Person/Organization) implemented.
- optimized metadata for Open Graph and Twitter Cards.
- High-performance font loading via `next/font`.
- Image optimization enabled for Sanity CDN.

## ⚖️ License
© 2025 Tishykumar Patel. All Rights Reserved.
