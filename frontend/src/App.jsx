import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './layouts/PublicLayout.jsx';
import { DashboardLayout } from './layouts/DashboardLayout.jsx';
import { HomePage } from './pages/public/HomePage.jsx';
import { AboutPage } from './pages/public/AboutPage.jsx';
import { ProgramsPage } from './pages/public/ProgramsPage.jsx';
import { NutritionPage } from './pages/public/NutritionPage.jsx';
import { CoachesPage } from './pages/public/CoachesPage.jsx';
import { BlogPage } from './pages/public/BlogPage.jsx';
import { ContactPage } from './pages/public/ContactPage.jsx';
import { LoginPage } from './pages/auth/LoginPage.jsx';
import { RegisterPage } from './pages/auth/RegisterPage.jsx';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage.jsx';
import { MemberDashboard } from './pages/dashboard/MemberDashboard.jsx';
import { CoachDashboard } from './pages/dashboard/CoachDashboard.jsx';
import { AdminDashboard } from './pages/dashboard/AdminDashboard.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { ProtectedRoute } from './routes/ProtectedRoute.jsx';

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/programmes" element={<ProgramsPage />} />
        <Route path="/nutrition" element={<NutritionPage />} />
        <Route path="/coachs" element={<CoachesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/connexion" element={<LoginPage />} />
        <Route path="/inscription" element={<RegisterPage />} />
        <Route path="/mot-de-passe-oublie" element={<ForgotPasswordPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="membre" replace />} />
          <Route path="membre" element={<MemberDashboard />} />
          <Route path="coach" element={<CoachDashboard />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

