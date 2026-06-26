import { ArrowUpRight, Target, Eye, HeartHandshake, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "Empower developers and businesses with modern, scalable web solutions that drive real impact.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To be the leading platform that bridges cutting-edge technology with practical, real-world applications.",
  },
  {
    icon: HeartHandshake,
    title: "Our Commitment",
    description: "We prioritise quality, performance, and user experience in everything we build.",
  },
];

// http://localhost:3000/about
export default function AboutPage() {
  return (
    <div>
      <section className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="relative z-10 max-w-3xl text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="size-6 text-primary" />
          </div>
          <h1 className="mx-auto mt-6 max-w-xl font-medium text-4xl tracking-[-0.04em] sm:text-[2.75rem] md:text-6xl/[1.2]">
            About Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground text-xl md:text-2xl/normal">
            We are a team passionate about building modern web applications
            that make a difference — from AI-powered tools to full-fledged
            e-commerce platforms.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
          {values.map((item) => (
            <Card key={item.title} className="border-border/50">
              <CardContent className="flex flex-col items-start gap-4 p-6">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-lg tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground text-[15px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-border/50 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-medium text-3xl tracking-[-0.03em] sm:text-4xl">
            Ready to build something great?
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Let&apos;s work together to bring your ideas to life.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button className="rounded-full" size="lg" asChild>
              <Link href="/contact">
                Contact Us <ArrowUpRight className="size-5!" />
              </Link>
            </Button>
            <Button
              className="rounded-full shadow-none"
              size="lg"
              variant="outline"
              asChild
            >
              <Link href="/">
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
