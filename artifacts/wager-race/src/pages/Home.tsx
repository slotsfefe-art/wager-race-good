import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, ChevronDown, UserPlus, Gamepad2, Gift, Twitch, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Types
interface Player {
  rank: number;
  username: string;
  wagerVolume: number;
  prize?: number;
}

// Generate static player data
const generatePlayers = (): Player[] => {
  const baseNames = ['RAC', 'KIL', 'JON', 'WIN', 'BET', 'GAM', 'PRO', 'MAX', 'VIP', 'HGH', 'SHA', 'DAN', 'LUC', 'ACE', 'ZEN', 'TOP', 'BIG', 'RYN', 'STK', 'FLX'];
  const prizes = [2500, 1000, 500, 250, 200, 150, 125, 100, 100, 75];

  // Manually defined top 10 with big, distinct gaps
  const top10Wagers = [698450, 521300, 389700, 274100, 198600, 141200, 97800, 64300, 38900, 21500];

  const players: Player[] = top10Wagers.map((wager, i) => ({
    rank: i + 1,
    username: `${baseNames[i]}***`,
    wagerVolume: wager,
    prize: prizes[i],
  }));

  // Ranks 11–100: drop sharply then taper off, each with noticeable differences
  let current = 17200;
  for (let i = 11; i <= 100; i++) {
    const baseName = baseNames[Math.floor((i * 7) % baseNames.length)];
    // Drops get smaller as rank increases, but still clearly different from each other
    const drop = Math.round((Math.random() * 800 + 400) * ((101 - i) / 10));
    current = Math.max(current - drop, 800);
    players.push({
      rank: i,
      username: `${baseName}***`,
      wagerVolume: current,
    });
  }

  return players;
};

const players = generatePlayers();
const CAMPAIGN_LINK = "https://peergame.com?campaignCode=1a578adc";
const TWITCH_LINK = "https://twitch.tv/racks7";

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [visibleRows, setVisibleRows] = useState(20);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      
      {/* 1. Header / Nav */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-display font-black tracking-tight text-white">
              WAGER<span className="text-primary">RACE</span>
            </span>
            <span className="hidden sm:inline-block ml-2 px-2 py-1 bg-white/5 rounded text-xs font-semibold text-muted-foreground border border-white/10 tracking-widest uppercase">
              By RACKS7
            </span>
          </div>
          <Button 
            className="font-bold text-black uppercase tracking-wide px-6" 
            size="lg"
            onClick={() => window.open(CAMPAIGN_LINK, '_blank')}
          >
            Join Race
          </Button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-10 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Casino Background" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div variants={fadeIn} className="inline-flex flex-col items-center justify-center space-y-4">
              <div className="px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-semibold tracking-widest text-sm shadow-[0_0_15px_rgba(245,166,35,0.2)] uppercase">
                $5,000 Monthly Prize Pool
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-tighter uppercase leading-[0.9] text-white">
                The Ultimate <br/>
                <span className="text-gradient-gold drop-shadow-sm">High Stakes Battle</span>
              </h1>
            </motion.div>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Compete against the stream. Wager on Peergame. Climb the leaderboard and claim your share of the monthly prize pool.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
              <Button 
                size="lg" 
                className="h-16 px-10 text-lg font-black uppercase tracking-wider shadow-[0_0_30px_rgba(245,166,35,0.4)] hover:shadow-[0_0_45px_rgba(245,166,35,0.6)] transition-all duration-300"
                onClick={() => window.open(CAMPAIGN_LINK, '_blank')}
              >
                Join Race Now
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
              
              <div className="flex flex-col items-center sm:items-start gap-1 p-3 rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Referral Code</span>
                <span className="text-xl font-display font-bold text-white tracking-widest">1A578ADC</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="py-24 relative border-t border-white/5 bg-black/50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight text-white">How It Works</h2>
            <div className="h-1 w-20 bg-primary mx-auto mt-6 rounded-full" />
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {/* Step 1 */}
            <motion.div variants={fadeIn} className="relative group p-8 rounded-2xl border border-white/5 bg-card hover:bg-white/5 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-6 text-6xl font-display font-black text-white/5 pointer-events-none transition-colors group-hover:text-primary/10">1</div>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20 text-primary">
                <UserPlus className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-display uppercase tracking-wide">Register</h3>
              <p className="text-muted-foreground leading-relaxed">
                Sign up on Peergame using the referral link. Use code <span className="text-primary font-bold">1A578ADC</span> during registration.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div variants={fadeIn} className="relative group p-8 rounded-2xl border border-white/5 bg-card hover:bg-white/5 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-6 text-6xl font-display font-black text-white/5 pointer-events-none transition-colors group-hover:text-primary/10">2</div>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20 text-primary">
                <Gamepad2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-display uppercase tracking-wide">Wager</h3>
              <p className="text-muted-foreground leading-relaxed">
                Play your favorite casino games on Peergame. Every single wager counts toward your leaderboard position.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div variants={fadeIn} className="relative group p-8 rounded-2xl border border-white/5 bg-card hover:bg-white/5 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-6 text-6xl font-display font-black text-white/5 pointer-events-none transition-colors group-hover:text-primary/10">3</div>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20 text-primary">
                <Gift className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-display uppercase tracking-wide">Win Prizes</h3>
              <p className="text-muted-foreground leading-relaxed">
                Finish in the Top 10 at the end of the month. Receive your guaranteed share of the $5,000 monthly prize pool.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4 & 5. Prize Pool & Leaderboard */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-4">Current Standings</h2>
              <p className="text-muted-foreground">The top 10 players share the $5,000 prize pool.</p>
            </div>
            <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-semibold text-primary uppercase tracking-wider">Total Prize Pool</div>
                <div className="text-3xl font-display font-bold text-white">$5,000</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm overflow-hidden"
          >
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/10 text-xs font-bold text-muted-foreground uppercase tracking-widest bg-white/5">
              <div className="col-span-2 sm:col-span-2 text-center sm:text-left">Rank</div>
              <div className="col-span-4 sm:col-span-4">Player</div>
              <div className="col-span-6 sm:col-span-3 text-right">Wagered</div>
              <div className="hidden sm:block col-span-3 text-right">Prize</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-white/5">
              {players.slice(0, visibleRows).map((player) => {
                const isTop3 = player.rank <= 3;
                const isWinner = player.rank <= 10;
                
                let rankStyle = "text-muted-foreground";
                if (player.rank === 1) rankStyle = "text-[#FFD700] drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]";
                else if (player.rank === 2) rankStyle = "text-[#C0C0C0] drop-shadow-[0_0_8px_rgba(192,192,192,0.5)]";
                else if (player.rank === 3) rankStyle = "text-[#CD7F32] drop-shadow-[0_0_8px_rgba(205,127,50,0.5)]";
                else if (isWinner) rankStyle = "text-white";

                return (
                  <div 
                    key={player.rank}
                    className={`grid grid-cols-12 gap-4 p-4 sm:p-6 items-center transition-colors duration-200 hover:bg-white/[0.03] ${player.rank === 1 ? 'bg-primary/[0.02]' : ''}`}
                  >
                    <div className="col-span-2 sm:col-span-2 flex items-center justify-center sm:justify-start">
                      <span className={`text-lg md:text-2xl font-display font-bold ${rankStyle}`}>
                        #{player.rank}
                      </span>
                    </div>
                    
                    <div className="col-span-4 sm:col-span-4 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isTop3 ? 'bg-white/10' : 'bg-black/50'} border border-white/5`}>
                        <span className="text-xs font-bold text-white/50">{player.username.charAt(0)}</span>
                      </div>
                      <span className="font-mono font-medium text-white truncate">{player.username}</span>
                    </div>
                    
                    <div className="col-span-6 sm:col-span-3 text-right">
                      <span className="font-mono font-medium text-white/90">
                        {formatCurrency(player.wagerVolume)}
                      </span>
                    </div>
                    
                    <div className="hidden sm:flex col-span-3 text-right justify-end items-center">
                      {player.prize ? (
                        <span className={`font-display font-bold px-3 py-1 rounded-md ${player.rank === 1 ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-white/5 text-white/90 border border-white/10'}`}>
                          {formatCurrency(player.prize)}
                        </span>
                      ) : (
                        <span className="text-muted-foreground/50">-</span>
                      )}
                    </div>

                    {/* Mobile Prize Display */}
                    {player.prize && (
                      <div className="col-span-12 sm:hidden flex justify-between items-center pt-2 mt-2 border-t border-white/5">
                        <span className="text-xs text-muted-foreground uppercase">Prize</span>
                        <span className={`font-display font-bold text-sm px-2 py-0.5 rounded-md ${player.rank === 1 ? 'bg-primary/20 text-primary' : 'bg-white/5 text-white'}`}>
                          {formatCurrency(player.prize)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Load More */}
            {visibleRows < players.length && (
              <div className="p-6 text-center border-t border-white/10 bg-white/[0.01]">
                <Button 
                  variant="outline" 
                  className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white transition-colors uppercase tracking-wider text-xs"
                  onClick={() => setVisibleRows(prev => Math.min(prev + 20, players.length))}
                >
                  Show More <ChevronDown className="ml-2 w-4 h-4" />
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* 6. Twitch Section */}
      <section className="py-24 relative overflow-hidden border-y border-[#9147FF]/20 bg-[#9147FF]/5">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-0" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-2xl mx-auto space-y-6"
          >
            <div className="w-20 h-20 bg-[#9147FF] rounded-2xl mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(145,71,255,0.4)]">
              <Twitch className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-tight">
              Follow the Race Live
            </h2>
            
            <p className="text-lg text-white/70">
              Watch RACKS7 stream live on Twitch. Catch all the high-stakes action and leaderboard updates as they happen.
            </p>
            
            <Button 
              size="lg"
              className="mt-4 bg-[#9147FF] hover:bg-[#772CE8] text-white font-bold uppercase tracking-wider border-none h-14 px-8 shadow-[0_0_20px_rgba(145,71,255,0.3)] transition-all"
              onClick={() => window.open(TWITCH_LINK, '_blank')}
            >
              Watch on Twitch
              <ExternalLink className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="py-12 border-t border-white/5 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-display font-black tracking-tight text-white mb-6 opacity-50 hover:opacity-100 transition-opacity">
            WAGER<span className="text-primary">RACE</span>
          </div>
          
          <div className="flex justify-center gap-6 mb-10 text-sm font-semibold uppercase tracking-wider">
            <a href={CAMPAIGN_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Play on Peergame</a>
            <a href={TWITCH_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#9147FF] transition-colors">RACKS7 Twitch</a>
          </div>
          
          <div className="max-w-2xl mx-auto text-xs text-muted-foreground/50 leading-relaxed border border-white/5 p-4 rounded-lg">
            <strong>18+ Only. Play Responsibly.</strong> Gambling involves risk. By participating in this wager race, you acknowledge that you are of legal age in your jurisdiction and understand the risks associated with gambling. Please gamble responsibly and only wager what you can afford to lose.
          </div>
        </div>
      </footer>
    </div>
  );
}
