import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <img src="logo.png" className="w-8 h-8 bg-primary rounded-full flex items-center justify-center" />
        <span className="text-lg font-semibold text-foreground">Tourvisto</span>
      </Link>
      
      <div className="flex items-center gap-4">
        <span className="text-sm hidden text-foreground font-semibold sm:block">John Doe</span>
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-muted">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face" 
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
