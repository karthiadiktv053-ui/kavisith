
import Navbar from "@/components/Navbar";
import { LEADERBOARD } from "@/lib/data";
import { Trophy, Medal, Crown } from "lucide-react";
import Image from "next/image";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function LeaderboardPage() {
  const topThree = LEADERBOARD.slice(0, 3);
  const others = LEADERBOARD.slice(3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">Global <span className="text-primary">Leaderboard</span></h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Rise to the top and etch your name in gaming history. Rankings updated every 15 minutes.</p>
        </div>

        {/* Podium for Top 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 items-end max-w-4xl mx-auto">
          {/* 2nd Place */}
          <div className="order-2 md:order-1 flex flex-col items-center">
            <div className="relative mb-4">
              <Avatar className="w-20 h-20 border-4 border-[#C0C0C0]">
                <AvatarImage src={topThree[1].avatar} />
                <AvatarFallback>U2</AvatarFallback>
              </Avatar>
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#C0C0C0] rounded-full flex items-center justify-center font-bold text-black border-2 border-background">2</div>
            </div>
            <div className="text-center p-6 bg-card border border-[#C0C0C0]/20 rounded-t-2xl w-full">
              <p className="font-headline font-bold text-lg">{topThree[1].username}</p>
              <p className="text-primary font-bold">{topThree[1].score.toLocaleString()}</p>
            </div>
          </div>

          {/* 1st Place */}
          <div className="order-1 md:order-2 flex flex-col items-center">
            <Crown className="w-10 h-10 text-yellow-400 mb-2 animate-bounce" />
            <div className="relative mb-4">
              <Avatar className="w-28 h-28 border-4 border-yellow-400">
                <AvatarImage src={topThree[0].avatar} />
                <AvatarFallback>U1</AvatarFallback>
              </Avatar>
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black border-2 border-background">1</div>
            </div>
            <div className="text-center p-8 bg-card border border-yellow-400/20 rounded-t-3xl w-full shadow-2xl shadow-yellow-400/5">
              <p className="font-headline font-bold text-2xl mb-1">{topThree[0].username}</p>
              <p className="text-primary text-xl font-black">{topThree[0].score.toLocaleString()}</p>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="order-3 md:order-3 flex flex-col items-center">
            <div className="relative mb-4">
              <Avatar className="w-20 h-20 border-4 border-[#CD7F32]">
                <AvatarImage src={topThree[2].avatar} />
                <AvatarFallback>U3</AvatarFallback>
              </Avatar>
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#CD7F32] rounded-full flex items-center justify-center font-bold text-black border-2 border-background">3</div>
            </div>
            <div className="text-center p-6 bg-card border border-[#CD7F32]/20 rounded-t-2xl w-full">
              <p className="font-headline font-bold text-lg">{topThree[2].username}</p>
              <p className="text-primary font-bold">{topThree[2].score.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Remaining Ranks */}
        <div className="max-w-4xl mx-auto space-y-4">
          {others.map((entry) => (
            <div key={entry.rank} className="flex items-center gap-6 p-4 bg-card border border-white/5 rounded-xl hover:border-primary/30 transition-colors group">
              <span className="w-8 text-center font-headline font-bold text-muted-foreground group-hover:text-primary transition-colors">{entry.rank}</span>
              <Avatar className="w-12 h-12">
                <AvatarImage src={entry.avatar} />
                <AvatarFallback>{entry.username[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-bold text-lg">{entry.username}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">{entry.game}</p>
              </div>
              <div className="text-right">
                <p className="font-headline font-bold text-primary">{entry.score.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">POINTS</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
