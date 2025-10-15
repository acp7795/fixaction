import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Gamepad2, Library, Users, TrendingUp } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-20" />
        <div className="container relative z-10 text-center">
          <Gamepad2 className="h-16 w-16 mx-auto mb-6 text-primary" />
          <h1 className="text-6xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">
            Your Ultimate Game Library
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Track your games, rate your favorites, and connect with fellow gamers. Build the perfect gaming collection.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/games">
              <Button size="lg" className="gap-2 gradient-primary shadow-glow">
                Browse Games
              </Button>
            </Link>
            <Link to="/auth?mode=register">
              <Button size="lg" variant="outline" className="gap-2">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-secondary/50">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-card mb-4">
                <Library className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Build Your Library</h3>
              <p className="text-muted-foreground">
                Organize and track all your games in one place
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-card mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Connect with Gamers</h3>
              <p className="text-muted-foreground">
                Follow friends and discover what they're playing
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-card mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Track Your Progress</h3>
              <p className="text-muted-foreground">
                Log play sessions and see your gaming stats
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
