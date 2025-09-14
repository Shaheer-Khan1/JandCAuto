# Auto Service Manager - Frontend + Firebase

A modern auto service management website built with React, TypeScript, and Firebase.

## Features

- **Responsive Design**: Modern, mobile-first UI built with Tailwind CSS
- **Firebase Integration**: 
  - Authentication for admin access
  - Firestore for data storage (posts, contact inquiries)
  - Firebase Storage for image uploads
- **Admin Dashboard**: 
  - Create and manage service posts
  - View customer contact inquiries
  - Image upload functionality
- **Public Website**:
  - Service gallery with carousel
  - Contact form with inquiry submission
  - Responsive navigation and modern UI

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: Radix UI + Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Forms**: React Hook Form + Zod validation
- **Routing**: Wouter

## Getting Started

### Prerequisites

- Node.js 18+ 
- Firebase project with Authentication, Firestore, and Storage enabled

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Firebase configuration:
   - Create a `.env` file in the root directory
   - Add your Firebase configuration:
     ```
     VITE_FIREBASE_API_KEY=your_api_key
     VITE_FIREBASE_PROJECT_ID=your_project_id
     VITE_FIREBASE_APP_ID=your_app_id
     ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Firebase Setup

1. **Authentication**: Enable Email/Password authentication in Firebase Console
2. **Firestore**: Create the following collections:
   - `posts` - for service posts
   - `contactInquiries` - for customer inquiries
3. **Storage**: Set up Firebase Storage for image uploads
4. **Security Rules**: Configure appropriate Firestore and Storage rules

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
client/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Page components
│   ├── lib/                # Utilities and configurations
│   │   ├── firebase.ts     # Firebase configuration
│   │   ├── schema.ts       # TypeScript schemas
│   │   └── queryClient.ts  # React Query configuration
│   └── hooks/              # Custom React hooks
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run check` - Type checking

## Features Overview

### Public Website
- **Home Page**: Hero section with service highlights
- **Services**: List of automotive services offered
- **Gallery**: Carousel and grid of recent work
- **Contact**: Contact form and business information
- **About**: Company information and team details

### Admin Dashboard
- **Authentication**: Secure login with Firebase Auth
- **Post Management**: Create, view, and delete service posts
- **Inquiry Management**: View customer contact inquiries
- **Image Upload**: Upload images to Firebase Storage

## Environment Variables

Create a `.env` file with the following variables:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
