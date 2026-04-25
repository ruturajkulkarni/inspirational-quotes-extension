const QUOTES = [
  // Messi
  { text: "I start early and I stay late, day after day, year after year. It took me 17 years and 114 days to become an overnight success.", author: "Lionel Messi" },
  { text: "You have to fight to reach your dream. You have to sacrifice and work hard for it.", author: "Lionel Messi" },
  { text: "I don't need the best hairstyle or the best car. I just love football.", author: "Lionel Messi" },
  { text: "Every year I try to grow as a player and not get stuck in a rut. I try to improve my game in every way possible.", author: "Lionel Messi" },
  { text: "There are more important things in life than winning or losing a game.", author: "Lionel Messi" },
  { text: "My ambition is always to get better and better.", author: "Lionel Messi" },
  { text: "I always thought I wanted to play professionally, and I always knew that to do that I'd have to make a lot of sacrifices.", author: "Lionel Messi" },
  { text: "When the year starts, the objective is to win it all with the team — to win the Liga, the Champions League, the Copa del Rey.", author: "Lionel Messi" },

  // Barcelona / Football legends
  { text: "Football is not about one or two or three players. Football is a collective sport and that's what I love about it.", author: "Pep Guardiola" },
  { text: "To win you have to score one more goal than your opponent.", author: "Johan Cruyff" },
  { text: "Quality without results is pointless. Results without quality is boring.", author: "Johan Cruyff" },
  { text: "Playing football is very simple, but playing simple football is the hardest thing there is.", author: "Johan Cruyff" },
  { text: "In my teams, the goalkeeper is the first attacker, and the striker is the first defender.", author: "Johan Cruyff" },
  { text: "The ball is round, the game lasts ninety minutes, and everything else is just theory.", author: "Sepp Herberger" },
  { text: "Some people believe football is a matter of life and death. It is much more important than that.", author: "Bill Shankly" },
  { text: "The more difficult the victory, the greater the happiness in winning.", author: "Pelé" },
  { text: "Success is no accident. It is hard work, perseverance, learning, sacrifice and love of what you are doing.", author: "Pelé" },
  { text: "I learned all about life with a ball at my feet.", author: "Ronaldinho" },
  { text: "When people succeed, it is because of hard work. Luck has nothing to do with success.", author: "Diego Maradona" },
  { text: "A great goal begins with a great dream.", author: "Andrés Iniesta" },
  { text: "Football is the most important of the less important things in the world.", author: "Carlo Ancelotti" },
  { text: "We don't need a great player. We need a great team.", author: "Pep Guardiola" },
  { text: "If you want to win, you have to attack. If you want to survive, you defend.", author: "Johan Cruyff" },

  // Punchy universal motivation
  { text: "Hard choices, easy life. Easy choices, hard life.", author: "Jerzy Gregorek" },
  { text: "Discipline equals freedom.", author: "Jocko Willink" },
  { text: "The obstacle is the way.", author: "Marcus Aurelius" },
  { text: "Suffer the pain of discipline or suffer the pain of regret.", author: "Jim Rohn" },
  { text: "You don't rise to the level of your goals. You fall to the level of your systems.", author: "James Clear" },
  { text: "Be so good they can't ignore you.", author: "Steve Martin" },
  { text: "One day or day one. You decide.", author: "Unknown" },
  { text: "No one is coming to save you. Get up.", author: "Unknown" },
  { text: "Obsessed is a word the lazy use to describe the dedicated.", author: "Unknown" },
  { text: "Vision without execution is hallucination.", author: "Thomas Edison" },
  { text: "Your biggest competitor is your past self.", author: "Unknown" },
  { text: "Stop waiting for the right moment. Create it.", author: "Unknown" },
  { text: "The cave you fear to enter holds the treasure you seek.", author: "Joseph Campbell" },
  { text: "Do the hard thing first. Always.", author: "Brian Tracy" },
  { text: "If not now, when?", author: "Hillel the Elder" },
  { text: "Don't count the days. Make the days count.", author: "Muhammad Ali" },
  { text: "Pressure is a privilege.", author: "Billie Jean King" },
  { text: "Be stubborn about your goals, flexible about your methods.", author: "Unknown" },
  { text: "You are what you repeatedly do. Excellence is not an act, but a habit.", author: "Aristotle" },
  { text: "The graveyard is the richest place on earth — full of ideas that never were acted upon.", author: "Les Brown" },
  { text: "Either you run the day or the day runs you.", author: "Jim Rohn" },
  { text: "Don't wish it were easier. Wish you were better.", author: "Jim Rohn" },
  { text: "Everything you want is on the other side of fear.", author: "Jack Canfield" },
  { text: "Waste no more time arguing what a good man should be. Be one.", author: "Marcus Aurelius" },
  { text: "You have power over your mind, not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "A year from now you'll wish you had started today.", author: "Karen Lamb" },
];

function getRandomQuote() {
  const lastIndex = parseInt(sessionStorage.getItem('lastQuoteIndex') ?? '-1');
  let index;
  do {
    index = Math.floor(Math.random() * QUOTES.length);
  } while (index === lastIndex && QUOTES.length > 1);
  sessionStorage.setItem('lastQuoteIndex', index);
  return QUOTES[index];
}
