const Footer = () => {
  return (
    <footer className="py-8 bg-secondary/50 border-t border-border">
      <div className="container px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Rohith VS. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with passion and code
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
