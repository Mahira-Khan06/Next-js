const WORDS = [
  "time", "light", "paper", "garden", "river", "window", "simple", "table",
  "coffee", "morning", "quiet", "wood", "bread", "letter", "warm", "road",
  "stone", "cloud", "story", "candle", "honey", "forest", "bridge", "music",
  "place", "small", "green", "water", "house", "think", "world", "bring",
  "night", "plant", "again", "voice", "clock", "dream", "field", "shape",
  "other", "learn", "sleep", "smile", "begin", "pocket", "market", "season",
  "travel", "silver", "flower", "gentle", "thread", "button", "autumn", "lemon",
  "bottle", "walk", "open", "near", "turn", "rain", "wind", "page", "kind",
  "name", "hand", "easy", "slow", "soft", "gold", "leaf", "bird", "seed", "Mahira", 
  "Dharmesh", "Mohit", "Deepak", "Anshul", "Mahi", "Mimi"
];

export function generateText(count = 120): string {
  return Array.from(
    { length: count },
    () => WORDS[Math.floor(Math.random() * WORDS.length)]
  ).join(" ");
}