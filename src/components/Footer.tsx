const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="flex justify-center mb-4">
            <a href="https://ais-aki.com" target="_blank" rel="noopener noreferrer">
              <img src="/src/assets/logo_aag.jpg" alt="AIS AKI Group Logo" className="h-16 w-auto hover:opacity-80 transition-opacity cursor-pointer" />
            </a>
          </div>
          <h3 className="text-2xl font-bold">
            <span className="text-primary">Battman</span> by AIS AKI Group
          </h3>
          <p className="text-muted-foreground">
            Program kemitraan usaha aki dengan pendampingan hingga sukses mandiri
          </p>
          <div className="pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © 2025 Battman. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
