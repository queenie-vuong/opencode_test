const Footer: React.FC = () => {
  return (
    <footer className="bg-background/80 backdrop-blur-sm border-t border-border/50 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Nemotron3. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;