import {Link} from "react-router-dom";
import { ArrowRight, Clock, CreditCard, Shield } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AboutUs() {
  return (
    <div className="flex flex-col min-h-screen dark:text-gray-400">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-background to-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                About Campus Tix
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                We're redefining online ticketing with a seamless, hassle-free
                experience for campus events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Our Mission
              </h2>
              <p className="text-muted-foreground md:text-xl">
                At Campus Tix, we believe that organizing events should be
                simple and accessible to everyone. Our mission is to empower
                event organizers with tools that make ticket sales effortless,
                so they can focus on creating memorable experiences.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative w-full max-w-[500px] aspect-video rounded-xl overflow-hidden shadow-xl">
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="Campus event with attendees"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                What Makes Us Different
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                We've built Campus Tix with simplicity and efficiency in mind,
                focusing on what matters most to event organizers.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-12 mt-8">
            <Card className="bg-background">
              <CardHeader className="pb-2">
                <Clock className="h-12 w-12 text-primary mb-2" />
                <CardTitle>Fastest Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Go from no account to a live event in minutes. No unnecessary
                  sign-ups or long forms—just create, share, and start selling.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-background">
              <CardHeader className="pb-2">
                <CreditCard className="h-12 w-12 text-primary mb-2" />
                <CardTitle>Free Event Hosting</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  We believe in empowering event organizers, so we offer free
                  hosting with zero upfront costs. Focus on your event while we
                  handle the tech.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-background">
              <CardHeader className="pb-2">
                <Shield className="h-12 w-12 text-primary mb-2" />
                <CardTitle>Simple & Secure</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Our platform provides a smooth checkout experience for
                  attendees, with instant ticket generation and verification.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team/Story Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex justify-center order-last lg:order-first">
              <div className="relative w-full max-w-[500px] aspect-video rounded-xl overflow-hidden shadow-xl">
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="Campus Tix team"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Our Story
              </h2>
              <p className="text-muted-foreground">
                Campus Tix was born out of frustration with existing ticketing
                platforms that were either too complex or too expensive for
                campus events. Founded by a group of former student event
                organizers, we understand the unique challenges of campus event
                planning.
              </p>
              <p className="text-muted-foreground">
                Today, we're proud to serve thousands of organizers across
                campuses nationwide, helping them create successful events with
                our simple, affordable ticketing solution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Trusted by Event Organizers
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Join thousands of organizers who trust Campus Tix to power their
                events.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-12 mt-8">
            <Card className="bg-background">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <p className="italic">
                    "Campus Tix made our annual festival so much easier to
                    manage. The setup was quick, and we were able to sell
                    tickets within minutes!"
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="rounded-full overflow-hidden w-12 h-12">
                      <img
                        src="/placeholder.svg?height=100&width=100"
                        alt="Profile"
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <p className="font-medium">Sarah Johnson</p>
                      <p className="text-sm text-muted-foreground">
                        Student Activities Board, State University
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-background">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <p className="italic">
                    "The free hosting option was a game-changer for our small
                    club events. We can now offer professional ticketing without
                    any upfront costs."
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="rounded-full overflow-hidden w-12 h-12">
                      <img
                        src="/placeholder.svg?height=100&width=100"
                        alt="Profile"
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <p className="font-medium">Michael Chen</p>
                      <p className="text-sm text-muted-foreground">
                        Engineering Club President, Tech Institute
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Ready to Host Your Next Event?
              </h2>
              <p className="mx-auto max-w-[700px] md:text-xl">
                Get started with Campus Tix today and experience the easiest way
                to sell tickets for your campus events.
              </p>
            </div>
            <div className="space-x-4">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/login?create=true">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
