import { Heart, ArrowUp } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          <button
            onClick={scrollToTop}
            className="mb-8 p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6" />
          </button>

          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-2">Md. Motaharul Islam</h3>
            <p className="text-gray-400">Senior Full-Stack &amp; AI Systems Architect</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-8 text-gray-400">
            <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-white transition-colors">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-white transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection('experience')} className="hover:text-white transition-colors">
              Experience
            </button>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Link to="/api-playground" className="hover:text-white transition-colors">
              API Lab
            </Link>
            <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">
              Contact
            </button>
          </div>

          <div className="border-t border-gray-800 w-full max-w-4xl pt-8 text-center">
            <p className="text-gray-400 flex items-center justify-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by Md. Motaharul
              Islam
            </p>
            <p className="text-gray-500 text-sm mt-2">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
