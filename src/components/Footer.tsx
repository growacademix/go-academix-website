import { useEffect, useState } from "react";
import { Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/go-academix-stacked-color.png.asset.json";

export const Footer = () => {
  // The saved page carries the year it was built in; swap in the visitor's current year once loaded.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <footer className="border-t border-border bg-accent/50 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center">
            <img src={logo.url} alt="GO ACADEMIX" className="h-10 w-auto" />
          </div>

          <p className="text-sm text-muted-foreground text-center">
            © <span key={mounted ? "current" : "saved"} suppressHydrationWarning>{new Date().getFullYear()}</span> GO ACADEMIX. Transforming healthcare education.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
            <Link to="/blog" className="hover:text-foreground transition-colors">
              Blog
            </Link>
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link to="/support" className="hover:text-foreground transition-colors">
              Support
            </Link>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
            <a
              href="https://www.linkedin.com/company/goacademix/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GO ACADEMIX on LinkedIn"
              className="hover:text-foreground transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
