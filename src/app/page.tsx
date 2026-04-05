
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GAMES, NEWS } from "@/lib/data";
import GameCard from "@/components/GameCard";
import { ArrowRight, Zap, Trophy, ShieldCheck, Gamepad } from "lucide-react";

export default function Home() {
  const featuredGames = GAMES.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/kavisith-hero/1200/600"
            alt="Hero Background"
            fill
            className="object-cover opacity-30 grayscale-[0.5]"
            priority
            data-ai-hint="cyberpunk city landscape"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold mb-6 tracking-wider">
              <Zap className="w-3 h-3" /> WELCOME TO KAVISITH
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight mb-6">
              Level Up Your <span className="text-gradient">Gaming Experience</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Discover the latest titles, compete in global leaderboards, and join the fastest growing gaming community on the planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/games">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg font-bold">
                  Explore Games
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold border-white/10 hover:bg-white/5">
                  View Leaderboards
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Quick Links Section */}
      <section className="py-20 border-y border-white/5 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 rounded-2xl border border-white/5 glass-panel">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Gamepad className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">500+</h3>
              <p className="text-muted-foreground">Unique Games</p>
            </div>
            <div className="p-8 rounded-2xl border border-white/5 glass-panel">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">12K</h3>
              <p className="text-muted-foreground">Active Players</p>
            </div>
            <div className="p-8 rounded-2xl border border-white/5 glass-panel">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-3xl font-bold mb-2">100%</h3>
              <p className="text-muted-foreground">Verified Players</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4">Featured <span className="text-primary">Games</span></h2>
              <p className="text-muted-foreground max-w-xl">Curated selection of the most popular and highly rated titles across all platforms.</p>
            </div>
            <Link href="/games">
              <Button variant="ghost" className="text-primary hover:text-primary/80 group">
                View All Games <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-headline font-bold mb-12 text-center">Latest <span className="text-secondary">News</span></h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {NEWS.map(item => (
              <div key={item.id} className="group flex flex-col sm:flex-row bg-card border border-white/5 rounded-2xl overflow-hidden hover:border-secondary/50 transition-colors">
                <div className="relative w-full sm:w-48 aspect-video sm:aspect-square shrink-0">
                  <Image src={item.imageUrl} alt={item.title} fill className="object-cover" data-ai-hint="news image" />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <span className="text-xs font-bold text-secondary mb-2 uppercase tracking-widest">{item.date}</span>
                  <h3 className="text-xl font-headline font-bold mb-3 group-hover:text-secondary transition-colors leading-tight">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{item.excerpt}</p>
                  <Button variant="link" className="p-0 h-auto text-secondary w-fit group-hover:underline">Read More</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Gamepad className="w-6 h-6 text-primary" />
              <span className="font-headline text-2xl font-bold tracking-tighter">KAVISITH</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-white transition-colors">Contact Us</Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Kavisith Gaming. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
