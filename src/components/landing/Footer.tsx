import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact" className="w-full bg-background border-t">
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold inline-block font-headline">Guardian AIngel</span>
            </Link>
            <p className="text-foreground/70 max-w-xs">
              Protecting the future, one student at a time.
            </p>
          </div>
          <div className="flex flex-col items-start gap-6 text-left md:items-end">
              <div className="text-left lg:text-right">
                  <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary tracking-tighter">
                    Give your child the advantage of a lifelong ally.
                  </h3>
                  <p className="text-foreground/80 mt-2">
                    Secure their privacy. Bridge their gaps. Unlock their future.
                  </p>
                  <Button size="lg" className="mt-4 bg-accent hover:bg-accent/90 text-accent-foreground">
                    Start Your Free Trial
                  </Button>
              </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
          <p className="text-sm text-foreground/60">
            Copyright © 2024 Guardian AIngel. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <Link href="#" className="text-sm text-foreground/80 hover:underline underline-offset-4">Privacy Policy</Link>
            <Link href="#" className="text-sm text-foreground/80 hover:underline underline-offset-4">Our Methodology</Link>
            <Link href="#" className="text-sm text-foreground/80 hover:underline underline-offset-4">The Misconceptions Model</Link>
            <Link href="#" className="text-sm text-foreground/80 hover:underline underline-offset-4">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
