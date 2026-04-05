
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { type Game } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link href={`/games/${game.id}`} className="group block bg-card rounded-xl border border-white/5 overflow-hidden hover:border-primary/50 transition-all duration-300 shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={game.imageUrl}
          alt={game.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          data-ai-hint="game thumbnail"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-primary/90 text-white backdrop-blur-sm border-none">{game.genre}</Badge>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-sm font-medium flex items-center gap-2">
            View Details <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-headline text-lg font-bold group-hover:text-primary transition-colors">
            {game.title}
          </h3>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">{game.rating}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {game.summary}
        </p>
      </div>
    </Link>
  );
}
