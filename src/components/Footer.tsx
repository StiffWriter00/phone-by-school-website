import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <img src={logo} alt="Phone by School" className="h-10 mx-auto" />
          <p className="text-sm text-muted-foreground">
            © 2025 Phone by School. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
