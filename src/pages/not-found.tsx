export function NotFound() {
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
