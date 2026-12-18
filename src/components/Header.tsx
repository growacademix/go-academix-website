import { useState } from "react";
import { ChevronDown, GraduationCap, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import logo from "@/assets/go-academix-stacked-color.png.asset.json";
import logoWide from "@/assets/go-academix-horizontal-color.png.asset.json";
import { APP_LOGIN_URL } from "@/lib/appUrls";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/advisorycouncil", label: "Advisory Council" },
  { to: "/team", label: "Team" },
  { to: "/blog", label: "Blog" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logoWide.url}
              alt="GO ACADEMIX"
              className="hidden h-12 w-auto sm:block"
            />
            <img src={logo.url} alt="GO ACADEMIX" className="h-16 w-auto sm:hidden" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors data-[state=open]:text-foreground">
                Industries
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" sideOffset={12} className="w-72 p-2">
                <DropdownMenuItem asChild className="cursor-pointer rounded-lg p-3 focus:bg-accent">
                  <Link to="/industries/cna-schools" className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                      <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-foreground">CNA Schools</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        Enrollment, learning, payments, and student records.
                      </span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button asChild size="default" className="rounded-full">
              <Link to="/book-demo">Book a Demo</Link>
            </Button>
            <Button asChild variant="outline" size="default" className="rounded-full">
              <a href={APP_LOGIN_URL}>Login</a>
            </Button>
          </div>

          {/* Mobile and tablet nav */}
          <div className="flex lg:hidden items-center gap-2">
            <Button asChild size="sm" className="rounded-full">
              <Link to="/book-demo">Book a Demo</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="rounded-full">
              <a href={APP_LOGIN_URL}>Login</a>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="rounded-full"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[80vw] max-w-sm">
                <SheetTitle className="sr-only">Site navigation</SheetTitle>
                <div className="flex flex-col h-full">
                  <Link
                    to="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 pb-6 border-b border-border"
                  >
                    <img src={logoWide.url} alt="GO ACADEMIX" className="h-9 w-auto" />
                  </Link>
                  <nav className="flex flex-col gap-1 py-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setOpen(false)}
                        className="text-base font-medium text-foreground hover:text-primary transition-colors py-3 px-2 border-b border-border/50"
                      >
                        {link.label}
                      </Link>
                    ))}
                    <div className="py-3 px-2 border-b border-border/50">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Industries
                      </p>
                      <Link
                        to="/industries/cna-schools"
                        onClick={() => setOpen(false)}
                        className="mt-2 flex items-center gap-2 text-base font-medium text-foreground hover:text-primary transition-colors"
                      >
                        <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
                        CNA Schools
                      </Link>
                    </div>
                  </nav>
                  <div className="mt-auto pb-6 flex flex-col gap-3">
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="w-full rounded-full"
                      onClick={() => setOpen(false)}
                    >
                      <a href={APP_LOGIN_URL}>Login</a>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      className="w-full rounded-full"
                      onClick={() => setOpen(false)}
                    >
                      <Link to="/book-demo">Book a Demo</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
