import React from 'react';
import {
  Building2,
  Users,
  GraduationCap,
  Award,
  BookOpen,
  Globe,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in relative z-10 pb-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-900 to-indigo-900 text-white shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIS8Fz5CDzBXRYrNAqyPitFwocAgAJnBC_xKDRwr1lVQ&s=10')] opacity-20 bg-cover bg-center" />
        <div className="relative z-10 px-8 py-16 md:py-24 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            S. B. Jain Institute of Technology, Management & Research
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Empowering the next generation of engineers, managers, and innovators in Nagpur.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="badge bg-white/20 text-white border border-white/30 px-4 py-2 text-lg">
              Est. 2008
            </span>
            <span className="badge bg-white/20 text-white border border-white/30 px-4 py-2 text-lg">
              NAAC Accredited
            </span>
            <span className="badge bg-white/20 text-white border border-white/30 px-4 py-2 text-lg">
              AICTE Approved
            </span>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8 border-t-4 border-t-blue-500">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
            <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            To provide quality technical education and management training through excellence in teaching,
            research, and innovation. We strive to develop competent professionals with strong ethical values
            ready to face global challenges.
          </p>
        </div>

        <div className="glass-card p-8 border-t-4 border-t-indigo-500">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-6">
            <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Vision</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            To emerge as a premier institute of technical and management education by creating a center of
            excellence for research and innovation, fostering holistic development of our students.
          </p>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Users, label: "Total Students", value: "3,500+" },
          { icon: Building2, label: "Departments", value: "11" },
          { icon: GraduationCap, label: "Alumni", value: "10,000+" },
          { icon: BookOpen, label: "Programs", value: "15+" }
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-blue-500/30">
              <stat.icon className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stat.value}</h3>
            <p className="text-slate-600 dark:text-slate-400 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* About The Portal */}
      <div className="glass-card p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -ml-32 -mb-32" />

        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
            About the Student Portal
          </h2>
          <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
            <p className="mb-4">
              This official Student Management Portal is designed to streamline academic administration
              and enhance the student experience at SBJITMR. It provides real-time access to academic
              records, departmental analytics, and student progression data.
            </p>
            <p className="mb-6">
              Built with cutting-edge web technologies, the portal ensures secure, fast, and reliable
              access for faculty, administrators, and students alike.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Key Features</h4>
                <ul className="space-y-2 list-none m-0 p-0">
                  <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Comprehensive student profiles</li>
                  <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Department-wise analytics</li>
                  <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Real-time status tracking</li>
                  <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Advanced data filtering</li>
                </ul>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Contact Us</h4>
                <ul className="space-y-3 list-none m-0 p-0">
                  <li className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-500" />
                    <span>Near Jain International School, Yerla Village, Nagpur 441501</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-500" />
                    <span>+91 712 266 7777</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <span>info@sbjit.edu.in</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
