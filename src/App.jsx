import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative selection:bg-purple-500/30 selection:text-purple-200">
      {/* Background radial gradients for extra depth */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="py-8 text-center border-t border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Jayesh Badhe. Built with React & Tailwind.
        </p>
      </footer>
    </div>
  );
}

export default App;
