import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Infinity, Shield } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function ValuePropositions() {
  const protectorImage = PlaceHolderImages.find(p => p.id === 'protector');
  const mentorImage = PlaceHolderImages.find(p => p.id === 'mentor');
  const engineImage = PlaceHolderImages.find(p => p.id === 'engine');

  return (
    <section id="features" className="w-full py-20 md:py-28 lg:py-32 bg-primary/5">
      <div className="container px-4 md:px-6 space-y-20">

        {/* Protector */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">The Protector</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">A Shield Against Big Tech. An Advocate for Your Child.</h2>
            <p className="max-w-[600px] text-foreground/80 md:text-lg">
              Your child’s data is precious. In a digital world hungry for information, Guardian AIngel acts as a secure, privacy-preserving layer between your student and the internet.
            </p>
            <ul className="grid gap-4">
              <li className="flex items-start gap-3">
                <Heart className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                <div>
                  <h3 className="font-semibold">Your Child’s Interests First</h3>
                  <p className="text-foreground/70">We are a fiduciary for your child’s future. We never sell data. We use it solely to build a personalized path to success.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Infinity className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                 <div>
                  <h3 className="font-semibold">A Continuous Bond</h3>
                  <p className="text-foreground/70">School districts change. Cities change. Teachers change. Guardian AIngel is the constant. We provide an unbroken chain of support that transcends grade bands and geographic boundaries.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                 <div>
                  <h3 className="font-semibold">The Privacy Shield</h3>
                  <p className="text-foreground/70">We act as an intelligent agent, filtering noise and protecting privacy while ensuring your child gets the best of the digital world without the risks.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex items-center justify-center">
            {protectorImage && <Image
              src={protectorImage.imageUrl}
              width={550}
              height={310}
              alt={protectorImage.description}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center shadow-2xl"
              data-ai-hint={protectorImage.imageHint}
            />}
          </div>
        </div>

        {/* Mentor */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="flex items-center justify-center lg:order-last">
            {mentorImage && <Image
              src={mentorImage.imageUrl}
              width={550}
              height={310}
              alt={mentorImage.description}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center shadow-2xl"
              data-ai-hint={mentorImage.imageHint}
            />}
          </div>
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">The Holistic Mentor</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">Part Mom. Part Teacher. Part Tutor.</h2>
            <p className="max-w-[600px] text-foreground/80 md:text-lg">
              Success requires more than just getting the right answer. Most AI tutors only care about the "what." Guardian AIngel cares about the "how." We model the support system of a loving parent and a dedicated coach to teach the <strong>Life Skills</strong> that actually determine future success.
            </p>
            <div className="space-y-4">
                <h3 className="font-bold text-lg text-primary">Beyond the Classroom</h3>
                <p className="text-foreground/70">We integrate "AVID-style" success strategies directly into the learning process:</p>
                <ul className="list-disc list-inside space-y-2 text-foreground/80">
                    <li><strong>Time Management:</strong> Teaching students how to balance cognitive load and schedules.</li>
                    <li><strong>Study Skills:</strong> Interactive coaching on note-taking, organization, and focus.</li>
                    <li><strong>Career & College Prep:</strong> A long-term vision that aligns today’s homework with tomorrow’s dreams.</li>
                </ul>
            </div>
            <blockquote className="mt-6 border-l-2 border-primary pl-6 italic text-foreground/90">
              "We are the voice in their ear rooting for their success, reminding them to take a break, and cheering them on when they breakthrough."
            </blockquote>
          </div>
        </div>
        
        {/* Engine */}
        <div id="how-it-works" className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">The Academic Engine</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">The Misconception Map: A GPS for Learning.</h2>
            <p className="max-w-[600px] text-foreground/80 md:text-lg">
              Why do students struggle? Usually, it’s not a lack of intelligence—it’s a hidden misconception from years ago. Guardian AIngel features the world’s largest engine for identifying and correcting <strong>Academic Misconceptions</strong>.
            </p>
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle>How We Bridge the Knowledge Gap</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 text-sm">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">1</div>
                  <div>
                    <h4 className="font-semibold">Deep History Analysis</h4>
                    <p className="text-foreground/70">We don’t just look at today's quiz. We ingest results from prior years (including STAR, MAP, and state exams) to build a comprehensive profile of strengths and weaknesses.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">2</div>
                   <div>
                    <h4 className="font-semibold">Pinpointing the "Why"</h4>
                    <p className="text-foreground/70">Standard tutors tell you *that* you got a math problem wrong. Guardian AIngel tells you *why*—identifying the precise cognitive misunderstanding.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">3</div>
                  <div>
                    <h4 className="font-semibold">The Learning GPS</h4>
                    <p className="text-foreground/70">Just like a navigation system reroutes you when you miss a turn, we adjust the cognitive load to bridge the gap. We create a custom path to mastery that respects your child's pace.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <p className="text-xs text-foreground/60">*(Currently featuring the largest library of Math Misconceptions, with Science and Reading support expanding soon.)*</p>
          </div>
           <div className="flex items-center justify-center">
            {engineImage && <Image
              src={engineImage.imageUrl}
              width={550}
              height={310}
              alt={engineImage.description}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center shadow-2xl"
              data-ai-hint={engineImage.imageHint}
            />}
          </div>
        </div>
      </div>
    </section>
  );
}
