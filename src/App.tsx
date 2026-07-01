import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StudentProvider } from '@/context/StudentContext';
import { NotificationProvider } from '@/context/NotificationContext';
import { DashboardPage } from '@/pages/DashboardPage';
import { StudentsPage } from '@/pages/StudentsPage';
import { StudentDetailsPage } from '@/pages/StudentDetailsPage';
import { AboutPage } from '@/pages/AboutPage';
import ShaderDemoPage from '@/pages/ShaderDemoPage';

function App() {
  return (
    <StudentProvider>
      <NotificationProvider>
        <Router>
          <Routes>
            {/* Shader demo route - full screen, no header/footer */}
            <Route path="/shader-demo" element={<ShaderDemoPage />} />
          
          {/* Main app routes with header and footer */}
          <Route
            path="*"
            element={
              <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <Header />
                <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                  <Routes>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/students" element={<StudentsPage />} />
                    <Route path="/students/:id" element={<StudentDetailsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </main>
                <Footer />
                <ToastContainer
                  position="bottom-right"
                  autoClose={3000}
                  hideProgressBar={false}
                  newestOnTop={false}
                  closeOnClick
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="dark"
                />
              </div>
            }
          />
        </Routes>
      </Router>
    </NotificationProvider>
    </StudentProvider>
  );
}

export default App;
