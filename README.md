# BalanceAI React

## 🚀 Stack
- **React 18+** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first styling
- **Zustand** - State management
- **Lucide React** - Icon library
- **React Google reCAPTCHA** - Form security
- **Recharts** - Chart library
- **Sonner** - Toast notifications

## 📁 Project Structure

```
src/
├── features/          # Feature-first modules
│   ├── auth/         # Authentication feature
│   │   ├── components/
│   │   │   └── LoginPageView.tsx  # Login UI
│   │   ├── LoginPage.tsx          # Login Container
│   │   └── index.ts
│   ├── dashboard/    # Dashboard feature
│   │   ├── components/
│   │   │   ├── DashboardView.tsx  # Main dashboard layout
│   │   │   ├── StatCard.tsx       # Metric cards
│   │   │   ├── CuradoresChart.tsx # Curators chart
│   │   │   ├── OrgChart.tsx       # Organizations chart
│   │   │   ├── SummaryLists.tsx   # Data tables
│   │   │   └── FilterDropdown.tsx # Filter controls
│   │   ├── Dashboard.tsx          # Dashboard Container
│   │   └── index.ts
│   └── home/         # Legacy home (can be removed)
│       └── ...
├── shared/           # Shared/reusable code
│   └── components/   # Presentational components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── ImageWithFallback.tsx
│       ├── Sidebar.tsx            # Navigation sidebar
│       ├── TopNav.tsx             # Top navigation bar
│       └── index.ts
├── services/         # API clients & external services
│   └── apiClient.ts
├── stores/           # Zustand stores
│   ├── useAppStore.ts   # App global state
│   └── useAuthStore.ts  # Authentication state
└── App.tsx          # Root component (handles layout & routing)
```

## ✨ Features

### 🔐 Authentication
- Professional login page with corporate design
- Email and password authentication

## ✨ Features

### 🎨 Theme System
- **Dark Mode**: Full support for light and dark themes
  - Toggle button in TopNav (Moon/Sun icon)
  - Persistent theme (saved to localStorage)
  - CSS variables for all colors
  - Smooth transitions between themes
  - Applies to all components automatically
- **CSS Variables**: Comprehensive color system
  - Light theme: Clean, professional colors
  - Dark theme: High contrast, easy on the eyes
  - Chart colors for data visualization
  - Sidebar-specific colors

### 🎨 Layout & Navigation
- **Sidebar**: Collapsible navigation (desktop) / Overlay menu (mobile)
  - Brand logo and navigation links
  - User profile section
  - Active state indicators
  - Logout button
- **TopNav**: Sticky header with search, notifications, user info
  - Responsive toggle for sidebar/menu
  - **Theme toggle** (Moon/Sun icon) - persists to localStorage
  - Search bar (visible on sm+)
  - Notification bell with badge
  - User avatar with role
- **Toast Notifications**: Success/error feedback with Sonner

### 📊 Dashboard Analytics
- **4 Metric Cards**: Total processed, queue, compliance, alerts
- **2 Interactive Charts** (Recharts):
  - Curators: Horizontal bar chart showing document volume
  - Organizations: Vertical bar chart by entity
- **2 Data Tables**: Detailed summaries with hover effects
- **Filters**: Date range, organization, curator selection
- **Time Periods**: Quick filters (7d, 15d, 30d, 60d, 90d)
- **System Status**: Infrastructure health, sync time, latency
- Google reCAPTCHA integration
- SSO login option (UI ready)
- Responsive from 320px to desktop
- Loading states and error handling

### 🏠 Dashboard
- Theme toggle (light/dark)
- Sidebar management
- User greeting with name
- Logout functionality
- Feature cards showing stack benefits

## 🏗️ Architecture Principles

### 1. Feature-First Organization
- Each feature is self-contained in `src/features/<feature>/`
- Shared code lives in `src/shared/`
- Easy to scale and maintain

### 2. Component Purity
- **Presentational components**: Props in, UI out. No store access, no API calls
- **Container components**: Connect to Zustand, handle effects, pass data down
- Clear separation of concerns

### 3**Toggle theme** with Moon/Sun button in top bar (persists across sessions)
   - . 100% Responsive
   - Success toast notification appears

2. **Dashboard Layout**: After login, full application layout loads
   - **Sidebar** (left): Navigation menu with logo, links, user info
     - Desktop: Collapsible with toggle button
     - Mobile: Overlay menu with backdrop
   - **TopNav** (top): Header with search, notifications, user dropdown
   - **Main Content**: Dashboard with metrics, charts, and tables

3. **Navigation**:
   - Click menu items in sidebar to navigate (currently all show Dashboard)
   - Toggle sidebar with hamburger menu (desktop: collapse, mobile: overlay)
   - **Toggle theme** with Moon/Sun button in top bar (persists across sessions)
   - Search documents in top bar
   - View notifications (bell icon with badge)

4. **Dashboard Features**:
   - View real-time metrics across 4 stat cards
   - Analyze charts for curators and organizations
   - Filter data by date range, organization, or curator
   - Switch between time periods (7d, 15d, 30d, etc.)
   - Print reports with the printer icon

5. **Logout**: Click "Sair" button in sidebar to logout with toast notification

## 🏗️ Architecture Principles

### 1. Feature-First Organization
- Each feature is self-contained in `src/features/<feature>/`
- Shared code lives in `src/shared/`
- Easy to scale and maintain

### 2. Component Purity
- **Presentational components**: Props in, UI out. No store access, no API calls
- **Container components**: Connect to Zustand, handle effects, pass data down
- Clear separation of concerns

### 3. 100% Responsive
- Mobile-first design (starts at 320px)
- Tailwind breakpoints: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- All components tested on mobile and desktop

### 4. Zustand Best Practices
- Always use minimal selectors: `useStore(s => s.specificValue)`
- Never subscribe to entire store: ❌ `useStore()`
- Actions defined in store for consistency
- Async flows include loading/error states
- **Persist middleware**: Theme preference saved to localStorage

### 5. Performance Optimized
- Minimal re-renders by design
- State as low as possible in component tree
- Memoization only when needed

## 🛠️ Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Using the Application

1. **Login Page**: The app starts with a professional login page
   - Enter any email address
   - Enter any password (for demo purposes)
   - Complete the reCAPTCHA verification
   - Click "AUTENTICAR AGORA" to login

2. **Dashboard**: After login, you'll see the home dashboard
   - Toggle theme (light/dark mode)
   - Open/close sidebar
   - View your name in the header
   - Logout to return to login page

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## 📝 Adding a New Feature

1. Create feature folder: `src/features/<feature-name>/`
2. Add container component (connects to store)
3. Add presentational components (pure UI)
4. Export from `index.ts`

Example:
```typescript
// Container (connects state)
export function MyFeature() {
  const data = useMyStore(s => s.data)
  return <MyFeatureView data={data} />
}

// Presentational (pure UI)
interface MyFeatureViewProps {
  data: MyData
}

export function MyFeatureView({ data }: MyFeatureViewProps) {
  return <div>{/* UI only */}</div>
}
```

## 🎨 Styling Guidelines

- Use Tailwind utility classes
- Mobile-first: base styles for mobile, breakpoints to enhance
- Consistent spacing: `p-4`, `gap-4`, `mt-6`
- Focus states for accessibility

## ♿ Accessibility

- Semantic HTML
- Keyboard navigation support
- Visible focus states
- ARIA labels where needed

## 🧪 TypeScript

- Strict mode enabled
- No `any` types
- Define interfaces for all props and state
- Use `unknown` + type guards for external data

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://github.com/pmndrs/zustand)

---

Built following best practices from [`agent.md`](./agent.md)
