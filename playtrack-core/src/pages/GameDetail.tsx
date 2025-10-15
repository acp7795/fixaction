import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/services/api";
import { VideoGame, Rating } from "@/types/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Star, Clock, Calendar, ArrowLeft, Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function GameDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const [game, setGame] = useState<VideoGame | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadGameDetails(parseInt(id));
    }
  }, [id]);

  const loadGameDetails = async (gameId: number) => {
    setIsLoading(true);
    try {
      const [gameData, ratingsData] = await Promise.all([
        api.getGame(gameId),
        api.getRatingsByGame(gameId),
      ]);
      setGame(gameData);
      setRatings(ratingsData);
    } catch (error) {
      console.error("Failed to load game details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToLibrary = async () => {
    if (!user || !game) return;
    
    try {
      await api.createOwnedGame({
        userId: user.id,
        gameId: game.id,
        isPurchased: true,
      });
      toast({
        title: "Added to library!",
        description: `${game.title} has been added to your library.`,
      });
    } catch (error) {
      toast({
        title: "Failed to add game",
        description: "This game may already be in your library.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-8">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="grid md:grid-cols-3 gap-8">
            <Skeleton className="aspect-[3/4] w-full" />
            <div className="md:col-span-2 space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-8 w-1/2" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Game not found</h2>
          <Link to="/games">
            <Button>Back to Games</Button>
          </Link>
        </div>
      </div>
    );
  }

  const averageRating =
    ratings.length > 0
      ? ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length
      : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <Link to="/games">
          <Button variant="ghost" className="mb-8 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Games
          </Button>
        </Link>

        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <Card className="overflow-hidden shadow-card border-border">
              <div className="aspect-[3/4] bg-secondary">
                {game.coverImage ? (
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full gradient-card">
                    <span className="text-6xl">🎮</span>
                  </div>
                )}
              </div>
            </Card>
            {user && (
              <Button onClick={handleAddToLibrary} className="w-full mt-4 gap-2 gradient-primary">
                <Plus className="h-4 w-4" />
                Add to Library
              </Button>
            )}
          </div>

          <div className="md:col-span-2 space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl font-bold">{game.title}</h1>
                {game.esrbRating && (
                  <Badge variant="outline" className="text-lg">
                    {game.esrbRating}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                {game.releaseDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(game.releaseDate).toLocaleDateString()}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-semibold text-foreground">
                    {averageRating.toFixed(1)}
                  </span>
                  <span>({ratings.length} ratings)</span>
                </div>
              </div>

              {game.description && (
                <p className="text-muted-foreground leading-relaxed">{game.description}</p>
              )}
            </div>

            <Separator />

            <div>
              <h2 className="text-2xl font-bold mb-4">Community Reviews</h2>
              {ratings.length === 0 ? (
                <Card className="p-6 text-center">
                  <p className="text-muted-foreground">No reviews yet. Be the first to rate this game!</p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {ratings.slice(0, 5).map((rating) => (
                    <Card key={rating.id} className="p-4 bg-secondary border-border">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < rating.rating
                                  ? "fill-accent text-accent"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(rating.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {rating.review && (
                        <p className="text-sm text-muted-foreground">{rating.review}</p>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
