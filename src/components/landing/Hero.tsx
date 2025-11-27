import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  return (
    <section className="w-full py-24 md:py-32 lg:py-40 bg-background">
        <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="flex flex-col justify-center space-y-6">
                    <div className="space-y-4">
                        <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl/none">
                            The Lifelong Protector of Your Child’s Potential.
                        </h1>
                        <p className="max-w-[600px] text-foreground/80 md:text-xl">
                            <strong>Meet Guardian AIngel.</strong> The privacy-first AI agent that acts as part mom, part teacher, and full-time advocate. We don’t just teach subjects; we nurture success from Kindergarten to Career.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 min-[400px]:flex-row">
                        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                            <Link href="#contact">Meet Your Guardian</Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="#how-it-works">See How It Works</Link>
                        </Button>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    {heroImage && <Image
                        src={heroImage.imageUrl}
                        width={600}
                        height={400}
                        alt={heroImage.description}
                        className="mx-auto aspect-[3/2] overflow-hidden rounded-xl object-cover shadow-2xl"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />}
                </div>
            </div>
        </div>
    </section>
  );
}
