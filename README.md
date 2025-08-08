# Ecommerce Dashboard AI

A modern ecommerce dashboard with **AI-powered product recommendations** built with Next.js 15, TypeScript, and Supabase.

## 🎯 Main Feature: AI Product Recommendations

The core feature of this application is its intelligent product recommendation system powered by **Google Gemini AI** and **OpenRouter**. The AI analyzes your product catalog and provides smart, contextual recommendations to users based on:

- **Current product being viewed**
- **Product category/type**
- **User browsing patterns**

### How AI Recommendations Work

- **Context-Aware**: When viewing a product, the AI suggests related items from the same category
- **Smart Filtering**: Excludes the currently viewed product from recommendations
- **Fallback System**: Gracefully handles AI service outages with deterministic recommendations
- **Multiple AI Providers**: Supports both Google Gemini and OpenRouter for redundancy

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   yarn install
   ```

2. **Set up environment variables**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GEMINI_API_KEY=your_gemini_api_key
   OPENROUTER_API_KEY=your_openrouter_api_key
   ```

3. **Run the development server**
   ```bash
   yarn dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)**

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **UI**: shadcn/ui components with Radix UI
- **Database**: Supabase (PostgreSQL)
- **AI**: Google Gemini AI, OpenRouter
- **Charts**: Recharts for analytics

## 📁 Key Components

- **AI Recommendations**: `/app/api/suggestions/route.ts` - AI-powered product suggestions
- **Product Management**: `/app/api/products/route.ts` - Product CRUD operations
- **Dashboard**: `/app/dashboard/page.tsx` - Main dashboard interface
- **Product Details**: `/app/dashboard/products/[id]/page.tsx` - Individual product pages

## 🎨 Features

- **AI-Powered Recommendations**: Smart product suggestions using multiple AI providers
- **Modern Dashboard**: Clean, responsive interface with interactive charts
- **Product Management**: Full CRUD operations with filtering by type
- **Real-time Data**: Connected to Supabase for live product updates
- **Mobile Responsive**: Optimized for all device sizes

## 🔧 AI Configuration

The AI recommendation system supports multiple providers:

```typescript
// Google Gemini (Primary)
GEMINI_API_KEY=your_gemini_api_key

// OpenRouter (Fallback)
OPENROUTER_API_KEY=your_openrouter_api_key
```

If no AI keys are provided, the system uses intelligent fallback recommendations based on product categories and popularity.

---

**Built with Next.js, TypeScript, and AI-powered recommendations**
