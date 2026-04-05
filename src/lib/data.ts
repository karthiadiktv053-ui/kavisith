
export interface Game {
  id: string;
  title: string;
  genre: string;
  platform: string;
  summary: string;
  rating: number;
  imageUrl: string;
  releaseDate: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  imageUrl: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  game: string;
  avatar: string;
}

export const GAMES: Game[] = [
  {
    id: "1",
    title: "Aethelgard Reborn",
    genre: "Action RPG",
    platform: "PC, PS5, Xbox",
    summary: "An epic journey through a shattered kingdom where ancient magic and steampunk technology collide.",
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/kavisith-game1/600/400",
    releaseDate: "2024-03-15"
  },
  {
    id: "2",
    title: "Starbound Legacy",
    genre: "Space Explorer",
    platform: "PC, Xbox",
    summary: "Venture into the deepest reaches of the Andromeda galaxy in this open-world space odyssey.",
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/kavisith-game2/600/400",
    releaseDate: "2023-11-20"
  },
  {
    id: "3",
    title: "The Silent Ruins",
    genre: "Mystery Puzzle",
    platform: "PC, PS5, Switch",
    summary: "Uncover the secrets of a vanished civilization through intricate environmental storytelling.",
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/kavisith-game3/600/400",
    releaseDate: "2024-01-10"
  },
  {
    id: "4",
    title: "Neon Velocity",
    genre: "Racing Simulator",
    platform: "PC, PS5, Xbox",
    summary: "High-octane racing through futuristic cityscapes with customizable gravity-defying vehicles.",
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/kavisith-game4/600/400",
    releaseDate: "2024-05-01"
  },
  {
    id: "5",
    title: "Shadow Protocol",
    genre: "Cyberpunk Stealth",
    platform: "PC, PS5",
    summary: "In a world of corporate espionage, one hacker-assassin stands between order and chaos.",
    rating: 4.6,
    imageUrl: "https://picsum.photos/seed/kavisith-game5/600/400",
    releaseDate: "2023-09-12"
  }
];

export const NEWS: NewsItem[] = [
  {
    id: "n1",
    title: "Kavisith World Championships 2024 Announced",
    date: "Feb 20, 2024",
    excerpt: "Join the best players from around the globe in a competition for a $1M prize pool.",
    imageUrl: "https://picsum.photos/seed/kavisith-news1/400/250"
  },
  {
    id: "n2",
    title: "Update 1.4: New Maps and Hero Balancing",
    date: "Feb 15, 2024",
    excerpt: "The latest patch brings huge changes to the meta and two stunning new battlegrounds.",
    imageUrl: "https://picsum.photos/seed/kavisith-news2/400/250"
  }
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, username: "ZeroAlpha", score: 98500, game: "Neon Velocity", avatar: "https://picsum.photos/seed/avatar1/40/40" },
  { rank: 2, username: "ShadowStep", score: 94200, game: "Neon Velocity", avatar: "https://picsum.photos/seed/avatar2/40/40" },
  { rank: 3, username: "Lumina99", score: 91000, game: "Neon Velocity", avatar: "https://picsum.photos/seed/avatar3/40/40" },
  { rank: 4, username: "EchoRunner", score: 88500, game: "Neon Velocity", avatar: "https://picsum.photos/seed/avatar4/40/40" },
  { rank: 5, username: "NitroFuel", score: 86000, game: "Neon Velocity", avatar: "https://picsum.photos/seed/avatar5/40/40" }
];
