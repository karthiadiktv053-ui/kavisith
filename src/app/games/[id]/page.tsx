
import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { GAMES } from "@/lib/data";
import { Star, Calendar, Monitor, Layers, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AIDescription from "@/components/AIDescription";

export default async function GameDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const game = GAMES.find(g => g.id === id);

  if (!game) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Banner Section */}
        <div className="relative h-[50vh] w-full">
          <Image 
            src={game.imageUrl} 
            alt={game.title} 
            fill 
            className="object-cover" 
            priority
            data-ai-hint="game detail banner"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-8">
            <div className="container mx-auto">
              <div className="flex flex-col md:flex-row items-end gap-8">
                <div className="hidden md:block w-64 aspect-[10/14] relative rounded-xl overflow-hidden shadow-2xl border-4 border-white/10 shrink-0 transform -translate-y-12">
                  <Image src={game.imageUrl} alt={game.title} fill className="object-cover" data-ai-hint="game box art" />
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge className="bg-primary hover:bg-primary">{game.genre}</Badge>
                    <div className="flex items-center gap-1 text-yellow-500 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-bold">{game.rating}</span>
                    </div>
                  </div>
                  <h1 className="text-5xl md:text-6xl font-headline font-bold mb-4 tracking-tight uppercase">{game.title}</h1>
                </div>
                <div className="pb-4">
                  <Button size="lg" className="bg-[#6882FF] hover:bg-[#6882FF]/90 text-white font-bold h-16 px-10 text-xl shadow-xl shadow-blue-500/20">
                    <PlayCircle className="w-6 h-6 mr-2" /> Play Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h2 className="text-2xl font-headline font-bold mb-6 flex items-center gap-3">
                  <Monitor className="w-6 h-6 text-primary" /> About Game
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {game.summary}
                </p>
              </section>

              {/* AI Powered Description Section */}
              <section>
                <AIDescription 
                  input={{
                    gameTitle: game.title,
                    gameGenre: game.genre,
                    gamePlatform: game.platform,
                    gameSummary: game.summary
                  }}
                />
              </section>

              <section>
                <h2 className="text-2xl font-headline font-bold mb-6">Gallery</h2>
                <div className="grid grid-cols-2 gap-4">
                   <div className="aspect-video relative rounded-lg overflow-hidden border border-white/10 group cursor-zoom-in">
                      <Image src={`https://picsum.photos/seed/${game.id}1/800/450`} alt="screenshot" fill className="object-cover group-hover:scale-110 transition-transform duration-500" data-ai-hint="game screenshot" />
                   </div>
                   <div className="aspect-video relative rounded-lg overflow-hidden border border-white/10 group cursor-zoom-in">
                      <Image src={`https://picsum.photos/seed/${game.id}2/800/450`} alt="screenshot" fill className="object-cover group-hover:scale-110 transition-transform duration-500" data-ai-hint="game screenshot" />
                   </div>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <div className="bg-card border border-white/5 rounded-2xl p-8 sticky top-24">
                <h3 className="text-xl font-headline font-bold mb-6">Details</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Monitor className="w-4 h-4" /> Platforms
                    </span>
                    <span className="font-medium">{game.platform}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Release Date
                    </span>
                    <span className="font-medium">{game.releaseDate}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Layers className="w-4 h-4" /> Genre
                    </span>
                    <span className="font-medium">{game.genre}</span>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                   <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">Follow Updates</Button>
                   <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">Share</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
