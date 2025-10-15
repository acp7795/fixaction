import { Link } from "react-router-dom";
import { Star, Clock } from "lucide-react";
import { VideoGame } from "@/types/api";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GameCardProps {
  game: VideoGame;
}

export const GameCard = ({ game }: GameCardProps) => {
  return (
    <Link to={`/games/${game.id}`}>
      <Card className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 shadow-card hover:shadow-glow">
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
          {game.coverImage ? (
            <img
              src={game.coverImage}
              alt={game.title}
              className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full gradient-card">
              <span className="text-4xl text-muted-foreground">🎮</span>
            </div>
          )}
          {game.esrbRating && (
            <Badge className="absolute top-2 right-2 bg-background/80 backdrop-blur">
              {game.esrbRating}
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {game.title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span>4.5</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>15h</span>
            </div>
          </div>
          {game.releaseDate && (
            <p className="text-xs text-muted-foreground mt-2">
              {new Date(game.releaseDate).getFullYear()}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};
