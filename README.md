# DebtIQ Nexus - Frontend Only

A modern, responsive debt management system frontend built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Built with shadcn/ui components and Tailwind CSS
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Multi-language Support**: Arabic and English with i18next
- **Authentication**: Frontend-only mock authentication system
- **Dashboard**: Overview of clients, vendors, and debt statistics
- **Client Management**: Add, view, edit, and delete client information
- **Vendor Management**: Manage vendor data and track amounts owed
- **Mock Data**: Pre-populated with sample data for demonstration
- **Dark/Light Theme**: Theme switching support
- **Animations**: Smooth transitions and hover effects

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **i18next** - Internationalization
- **Lucide React** - Beautiful icons
- **Recharts** - Charts and data visualization

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd debtiq-nexus-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔐 Demo Login

The application includes mock authentication with the following test accounts:

### Admin Account
- **Email**: `admin@debtiq.com`
- **Password**: `password`

### User Account
- **Email**: `user@debtiq.com`
- **Password**: `password`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── AppSidebar.tsx  # Application sidebar
│   ├── MainLayout.tsx  # Main layout wrapper
│   └── ProtectedRoute.tsx # Route protection
├── pages/              # Application pages
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Login.tsx       # Login page
│   ├── Clients.tsx     # Client management
│   ├── Vendors.tsx     # Vendor management
│   └── ...
├── lib/                # Utilities and configurations
│   ├── auth.ts         # Authentication logic
│   ├── mock-data.ts    # Sample data
│   ├── mock-auth.ts    # Mock authentication
│   ├── i18n.ts         # Internationalization
│   └── utils.ts        # Utility functions
├── hooks/              # Custom React hooks
└── assets/             # Static assets
```

## 🎨 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Features Overview

### Dashboard
- Overview cards showing total clients, vendors, and debt amounts
- Recent activity and statistics
- Quick navigation to different sections

### Client Management
- View all clients in a responsive table
- Add new clients (UI ready)
- Edit existing client information (UI ready)
- Delete clients with confirmation
- Search and filter capabilities (UI ready)

### Vendor Management
- Manage vendor information
- Track amounts owed to vendors
- Similar CRUD operations as clients

### Authentication
- Mock login system for demonstration
- Protected routes
- User session management
- Role-based access (admin/user)

## 🔧 Customization

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Update navigation in `src/components/AppSidebar.tsx`

### Modifying Mock Data
Edit `src/lib/mock-data.ts` to change the sample data displayed in the application.

### Styling
The application uses Tailwind CSS. Modify `tailwind.config.ts` for theme customization.

### Adding Real Backend
To connect to a real backend:
1. Replace mock functions in `src/lib/mock-data.ts` with real API calls
2. Update authentication in `src/lib/auth.ts`
3. Add proper error handling and loading states

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory, ready to be deployed to any static hosting service like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any web server

### Environment Variables
For production deployment, you may want to add environment variables for:
- API endpoints (when connecting to backend)
- Authentication providers
- Analytics tracking

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🌍 Internationalization

Currently supports:
- Arabic (ar)
- English (en)

To add more languages, update the translation files in the i18n configuration.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions, please open an issue in the repository.

---

**Note**: This is a frontend-only version designed for demonstration and development purposes. To use in production, connect it to a proper backend API and database system.