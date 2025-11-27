import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, GraduationCap } from "lucide-react";
import Link from "next/link";

export function Header() {
  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#trust", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="inline-block font-bold font-headline">Guardian AIngel</span>
        </Link>
        <nav className="hidden flex-1 items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Button variant="outline" className="hidden sm:inline-flex" asChild>
                <Link href="#how-it-works">See How It Works</Link>
            </Button>
            <Button className="hidden sm:inline-flex bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link href="#contact">Meet Your Guardian</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full">
                <div className="flex flex-col h-full">
                  <div className="flex items-center border-b pb-4 mb-4">
                    <Link href="/" className="flex items-center space-x-2">
                      <GraduationCap className="h-6 w-6 text-primary" />
                      <span className="font-bold font-headline">Guardian AIngel</span>
                    </Link>
                  </div>
                  <div className="flex flex-col space-y-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-foreground/80 transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-col space-y-2">
                    <Button variant="outline" asChild><Link href="#how-it-works">See How It Works</Link></Button>
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild><Link href="#contact">Meet Your Guardian</Link></Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </nav>
        </div>
      </div>
    </header>
  );
}
