# 🚀 SpaceX Explorer

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![React Query](https://img.shields.io/badge/React%20Query-5.12-ff4154)](https://tanstack.com/query)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4)](https://tailwindcss.com/)

A modern web application for exploring SpaceX launches with advanced filtering, caching, and offline support.

## ✨ Features

### Core Features

- ✅ **Server-side pagination** via POST `/launches/query` (20 items per page)
- ✅ **Advanced filtering** (upcoming/past, success/failure, date range)
- ✅ **Search** by mission name with debouncing
- ✅ **Sorting** by date (newest/oldest) and mission name
- ✅ **Favorites system** with localStorage persistence
- ✅ **Detailed launch view** with rocket and launchpad information
- ✅ **Image gallery** with lightbox (Flickr images)

### UX Features

- ✅ **Infinite scroll** with "Load More" button
- ✅ **Loading skeletons** for better perceived performance
- ✅ **Error states** with retry logic
- ✅ **Empty states** with helpful messages
- ✅ **Responsive design** (mobile, tablet, desktop)
- ✅ **Accessibility** (ARIA labels, keyboard navigation)

## 🛠 Tech Stack

| Category             | Technology                |
|----------------------|---------------------------|
| **Framework**        | Next.js 14 (App Router)   |
| **Language**         | TypeScript 5.3            |
| **State Management** | TanStack React Query 5.12 |
| **Styling**          | Tailwind CSS 3.4          |
| **Icons**            | Lucide React              |
| **Date Handling**    | date-fns 3.0              |
| **Linting**          | ESLint 8.56               |
| **Package Manager**  | npm / yarn                |

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/spacex-explorer.git
cd spacex-explorer

# Install dependencies
npm install
# or
yarn install
```



