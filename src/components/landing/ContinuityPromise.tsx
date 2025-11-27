import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function ContinuityPromise() {
    const continuityImage = PlaceHolderImages.find(p => p.id === 'continuity');
  return (
    <section className="w-full py-20 md:py-28 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">One Account. One Journey. Kindergarten to Life.</h2>
            <p className="max-w-[600px] text-foreground/80 md:text-lg">
              The modern education system is fragmented. Elementary schools don't talk to Middle schools. District A doesn't share data with District B.
            </p>
            <p className="max-w-[600px] font-semibold text-primary md:text-xl">
              Guardian AIngel fixes the broken link.
            </p>
            <p className="max-w-[600px] text-foreground/80 md:text-lg">
              Whether you move across the street or across the country, your Guardian AIngel travels with you. It carries the history, the learning style, and the trust your child has built, ensuring there is never a "Day One" reset on their education.
            </p>
          </div>
          <div className="flex items-center justify-center">
            {continuityImage && <Image
              src={continuityImage.imageUrl}
              width={550}
              height={310}
              alt={continuityImage.description}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center shadow-2xl"
              data-ai-hint={continuityImage.imageHint}
            />}
          </div>
        </div>
      </div>
    </section>
  );
}
