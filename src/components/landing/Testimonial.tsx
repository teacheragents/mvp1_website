import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Testimonial() {
  const avatar = PlaceHolderImages.find(p => p.id === 'avatar-sarah');
  return (
    <section id="trust" className="w-full py-20 md:py-28 lg:py-32 bg-primary/5">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
            "Finally, technology that feels like family."
          </h2>
          <Card className="bg-background/80 shadow-xl">
            <CardContent className="p-8">
              <blockquote className="text-lg md:text-xl leading-relaxed text-foreground/90">
                "I worried about my son's privacy online, and I worried he was falling behind in math. Guardian AIngel fixed both. It identified a gap in his algebra logic from two years ago and fixed it in a week. It’s not just an app; it’s a partner."
              </blockquote>
              <div className="mt-6 flex items-center justify-center space-x-4">
                <Avatar>
                  {avatar && <AvatarImage src={avatar.imageUrl} alt="Sarah J." data-ai-hint={avatar.imageHint}/>}
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-primary">Sarah J.</p>
                  <p className="text-sm text-foreground/70">Parent of an 8th Grader</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
