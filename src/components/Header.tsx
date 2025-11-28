import logo from "@/assets/logo.png";

/*
const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <img src={logo} alt="Phone by School" className="h-10" />
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm hover:text-accent transition-colors">
              Home
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Chi Siamo
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Contatti
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Unisciti a Noi
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};
*/

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <img src={logo} alt="Phone by School" className="h-10" />
        </div>
      </div>
    </header>
  );
};

export default Header;
