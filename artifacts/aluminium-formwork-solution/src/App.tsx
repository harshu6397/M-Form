import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import { Navbar } from './components/navbar';
import { Hero } from './components/hero';
import { About } from './components/about';
import { Services } from './components/services';
import { Projects } from './components/projects';
import { Clients } from './components/clients';
import { Leadership } from './components/leadership';
import { Contact } from './components/contact';
import { Footer } from './components/footer';

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen w-full font-sans">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Clients />
      <Leadership />
      <Contact />
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-display font-bold text-foreground mb-4">404</h1>
        <p className="text-muted-foreground mb-6">Page not found.</p>
        <a href="/" className="bg-primary text-primary-foreground px-6 py-3 font-display font-bold uppercase hover:bg-primary/90 transition-colors">
          Return Home
        </a>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
