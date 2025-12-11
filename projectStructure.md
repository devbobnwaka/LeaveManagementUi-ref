src/
├── assets/ # Static assets (images, fonts, global styles)
│ ├── fonts/
│ ├── images/
│ └── css/
│ └── index.css
│
├── components/ # Reusable UI components (buttons, modals, inputs, etc.)
│ ├── ui/
│ │ ├── Button.tsx
│ │ └── Input.tsx
│ └── layout/
│ └── Navbar.tsx
│
├── layouts/ # Page-level layouts
│ ├── AuthLayout.tsx
│ └── MainLayout.tsx
│
├── pages/ # Route-based pages
│ ├── auth/
│ │ ├── Login.tsx
│ │ ├── Register.tsx
│ │ └── ForgotPassword.tsx
│ ├── dashboard/
│ │ ├── Dashboard.tsx
│ │ └── Settings.tsx
│ └── NotFound.tsx
│
├── hooks/ # Custom hooks
│ └── useAuth.ts
│
├── context/ # React context providers
│ └── AuthContext.tsx
│
├── services/ # API calls / external services
│ ├── apiClient.ts
│ └── authService.ts
│
├── types/ # Global TypeScript type definitions
│ ├── auth.d.ts
│ └── user.d.ts
│
├── utils/ # Helper functions
│ └── formatDate.ts
│
├── routes/ # Central route configuration
│ └── index.tsx
│
├── App.tsx # Root component (entry for routes/layouts)
├── main.tsx # App bootstrap (ReactDOM.createRoot)
└── vite-env.d.ts # Vite type declarations
