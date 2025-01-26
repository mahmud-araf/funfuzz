# FunFuzz Frontend

The frontend application for FunFuzz, a modern educational platform that makes learning fun and interactive for children through AR technology and engaging exercises.

## Features

### 1. Interactive Learning Interface
- Dynamic theme switching (Boy/Girl themes)
- Responsive design for all devices
- Smooth animations and transitions
- User-friendly navigation
- Progress visualization

### 2. Math Practice Module
- Interactive math problems
- Multiple choice interface
- Real-time feedback
- Difficulty selection
- Progress tracking
- Score visualization

### 3. Word Practice Module
- Word learning interface
- Difficulty-based word sets
- Interactive exercises
- Progress tracking
- Custom word lists

### 4. AR Animals Experience
- AR model viewer integration
- 3D model interaction
- Educational content display
- Mobile-friendly AR interface
- Model information display

### 5. Story Telling Platform
- Story creation interface
- Multimedia content support:
  - Image galleries
  - Audio player
  - Video player
  - PDF viewer
- User story collections
- Story sharing capabilities

### 6. User Features
- Profile management
- Theme customization
- Progress dashboard
- Settings management
- Admin dashboard for content management

## Technology Stack

- Next.js 13
- TypeScript
- Tailwind CSS
- Context API for state management
- Shadcn UI components
- React Icons
- Axios for API integration

## Project Structure
```
frontend/
├── app/                           # Next.js 13 app directory
│   ├── admin/                    # Admin routes
│   │   └── dashboard/           # Admin dashboard
│   │       ├── animal-management/
│   │       ├── math-management/
│   │       ├── story-management/
│   │       ├── user-management/
│   │       └── word-management/
│   ├── ar_animal/               # AR animal routes
│   ├── math_difficulty/         # Math practice routes
│   ├── story_telling/           # Story telling routes
│   ├── word_difficulty/         # Word practice routes
│   ├── profile/                 # User profile routes
│   ├── forgot_password/         # Password recovery
│   ├── reset_password/          # Password reset
│   ├── signin/                  # Sign in page
│   ├── signup/                  # Sign up page
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/                  # React components
│   ├── ui/                     # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── input.tsx
│   ├── auth/                   # Authentication components
│   │   ├── SignIn.tsx
│   │   └── SignUp.tsx
│   ├── admin/                  # Admin components
│   │   ├── AnimalManagement.tsx
│   │   ├── MathManagement.tsx
│   │   ├── StoryManagement.tsx
│   │   ├── UserManagement.tsx
│   │   └── WordManagement.tsx
│   ├── LatestNewsCarousel.tsx  # News carousel
│   ├── NavBar.tsx             # Navigation bar
│   ├── Profile.tsx            # Profile component
├── contexts/                   # React contexts
│   ├── AR_Context.tsx         # AR state management
│   ├── Div_Context.tsx        # Navigation state
│   ├── SignIn_Context.tsx     # Auth state
│   └── Theme_Context.tsx      # Theme state
├── hooks/                      # Custom hooks
├── lib/                       # Utility functions
│   ├── font.ts              # Font configurations
│   └── utils.ts             # Helper functions
├── public/                    # Static assets
├── types/                   # TypeScript types
├── .env                    # Environment variables
├── next.config.js         # Next.js configuration
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

## Getting Started

### Prerequisites
- Node.js 16 or higher
- npm or yarn
- Backend server running

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/funfuzz.git
cd funfuzz/frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Configure environment variables:
Create a `.env` file:
```env
NEXT_PUBLIC_ENDPOINT=http://localhost:8080
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## Key Components

### Navigation
- Responsive navbar with theme switching
- Mobile-friendly menu
- Dynamic route handling
- Authentication state management

### Authentication
- Sign in/Sign up forms
- Password reset flow
- Protected routes
- Token management
- Role-based access control

### Theme System
- Dynamic theme switching
- Gender-based themes (Boy/Girl)
- Consistent color schemes
- Smooth transitions

### AR Integration
- Model viewer component
- AR scene management
- Mobile device optimization
- Loading state handling

### Admin Dashboard
- Content management interface
- User management
- Statistics and analytics
- CRUD operations for all content types

## State Management

Using React Context for:
- Authentication state
- Theme preferences
- AR model state
- Navigation state
- User preferences

## Styling

- Tailwind CSS for utility-first styling
- Custom CSS for complex animations
- Responsive design principles
- Accessibility considerations
- Theme variables

## Performance Optimization

- Image optimization
- Lazy loading
- Route pre-fetching
- Component code splitting
- Caching strategies

## Development Guidelines

### Code Style
- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Component documentation
- Type definitions

### Component Structure
- Functional components
- Custom hooks
- Props validation
- Error boundaries
- Loading states

### Testing
- Jest for unit tests
- React Testing Library
- Component testing
- Integration testing
- E2E testing setup

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details
