import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SoftWarning from "./SoftWarning";
import TheTrap from "./TheTrap";
import DayPage from "./DayPage";
import type { Item } from "./DayPage";
import KissDay from "./KissDay";
import ValentineFinale from "./ValentineFinale";

/* ── ROSE DAY ──────────────────────────────────────── */
const roseItems: Item[] = [
  { name: "Rose", emoji: "🌹" },
  { name: "White Lilies", emoji: "🤍" },
  { name: "Dahlias", emoji: "🌸" },
  { name: "Sunflower", emoji: "🌻" },
  { name: "Lavender", emoji: "💜" },
  { name: "Peony", emoji: "🌺" },
];
const roseMsg = `I haven't been able to give you these yet.
And that bothers me a little.

Not because it's Rose Day.
But because I want to give you flowers
on random Tuesdays.

The day we meet,
I'm bringing white lilies.

No occasion.
No drama.
Just because you deserve flowers
without needing a reason.

Until then…
this is a pending delivery. 🌸`;

/* ── PROPOSE DAY ───────────────────────────────────── */
const proposeItems: Item[] = [
  { name: "Oranges", emoji: "🍊" },
  { name: "Peaches", emoji: "🍑" },
  { name: "Apple", emoji: "🍎" },
  { name: "Watermelon", emoji: "🍉" },
  { name: "Grapes", emoji: "🍇" },
  { name: "Berries", emoji: "🫐" },
  { name: "Cherries", emoji: "🍒" },
  { name: "Plum", emoji: "🫐" },
];
const proposeMsg = `Diamonds are expensive.
But fruit?
Even more…
because you'll eat the evidence.

I don't need a ring.
I just need you choosing me

the way you choose fruit —
checking softness,
examining color,
judging sweetness.

You don't settle for average fruits.

So tell me…
will you choose me
like your favorite fruit?`;

/* ── CHOCOLATE DAY ─────────────────────────────────── */
const chocoItems: Item[] = [
  { name: "Ferrero Rocher", emoji: "🟤" },
  { name: "Crispello", emoji: "🍫" },
  { name: "Maha Munch", emoji: "🍬" },
  { name: "Roasted Almond", emoji: "🥜" },
  { name: "Fruit & Nut", emoji: "🍇" },
  { name: "Dark Chocolate", emoji: "🖤" },
  { name: "Dairy Milk", emoji: "💜" },
  { name: "Kit Kat", emoji: "🍫" },
];
const chocoMsg = `You don't eat Ferrero slowly.

You inspect it.
Rotate it.
Pretend you'll save it.

Then finish it in four bites.

I hope one day
I get to watch that in real life.

And argue because
you didn't offer me one piece.

Also…
If loving you was chocolate,

I'd still choose Ferrero.
Every single time. ✨`;

/* ── TEDDY DAY ─────────────────────────────────────── */
const teddyItems: Item[] = [
  { name: "Tea Mug", emoji: "☕" },
  { name: "Pikachu", emoji: "⚡" },
  { name: "Bulbasaur", emoji: "🌱" },
  { name: "Avocado Plush", emoji: "🥑" },
  { name: "Koala Bear", emoji: "🐨" },
  { name: "Fairy Lights", emoji: "✨" },
  { name: "Small Lamp", emoji: "🪔" },
  { name: "Snoopy", emoji: "🐕" },
];
const teddyMsg = `You don't like normal teddy bears.
You like oddly specific cute things.

Pikachu.
Bulbasaur.
Avocado plushies.
Random tea cups.

Soft.
A little weird.
Adorable.

Exactly your type.

And honestly?
That explains why you like me. 😌`;

/* ── PROMISE DAY ───────────────────────────────────── */
const promiseItems: Item[] = [
  { name: "Salad", emoji: "🥗" },
  { name: "Ramen", emoji: "🍜" },
  { name: "Pasta Fusilli", emoji: "🍝" },
  { name: "Basque Cheesecake", emoji: "🍰" },
  { name: "Malai Chaap", emoji: "🫓" },
  { name: "S'mores", emoji: "🍫" },
  { name: "McD Burger", emoji: "🍔" },
  { name: "Fries", emoji: "🍟" },
  { name: "Chawal Sabzi", emoji: "🍚" },
];
const promiseMsg = `I promise I'll learn cooking.

Yes.
Even chawal.

I know I don't eat it.

But for you?
I'll learn proportions.
Salt levels.
Steam timing.

And if I mess up…

I'll order ramen as backup.

I promise to feed you.
And let you steal from my plate.

(Which we both know you will.) 🍜`;

/* ── HUG DAY ───────────────────────────────────────── */
const hugItems: Item[] = [
  { name: "Aesthetic Café", emoji: "☕" },
  { name: "Museum", emoji: "🏛️" },
  { name: "Park", emoji: "🌳" },
  { name: "Amusement Park", emoji: "🎡" },
  { name: "Puppy Café", emoji: "🐶" },
  { name: "Mountains", emoji: "⛰️" },
  { name: "Trekking", emoji: "🥾" },
  { name: "Home Date", emoji: "🏠" },
];
const hugMsg = `You won't hug me in public.
But you'll hug puppies.

So here's the deal.

I'll stand next to you.

When you feel overwhelmed,
anxious,
tired,
quiet —

I'll be your invisible hug.

No crowd.
No attention.
Just calm. 🤍`;

/* ── MAIN EXPERIENCE ───────────────────────────────── */
const ValentineExperience = () => {
  const [page, setPage] = useState(0);
  const [musicStarted, setMusicStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/blue-yung-kai.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  // Start music on first user interaction
  useEffect(() => {
    if (musicStarted) return;
    const startMusic = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
        setMusicStarted(true);
      }
    };
    document.addEventListener("click", startMusic, { once: true });
    return () => document.removeEventListener("click", startMusic);
  }, [musicStarted]);

  const next = () => setPage((p) => p + 1);
  const back = () => setPage((p) => Math.max(0, p - 1));

  const renderPage = () => {
    switch (page) {
      case 0:
        return <SoftWarning key="w" onNext={next} />;
      case 1:
        return <TheTrap key="t" onNext={next} onBack={back} />;
      case 2:
        return (
          <DayPage
            key="rose"
            pageBg="page-rose"
            title="🌹 Rose Day"
            subtitle="But Make It Personal"
            items={roseItems}
            specialItem="White Lilies"
            message={roseMsg}
            nextLabel="Next memory →"
            onNext={next}
            onBack={back}
            rainingEmojis={["🌹", "🌸", "🌺", "🌻", "💐", "🤍"]}
          />
        );
      case 3:
        return (
          <DayPage
            key="propose"
            pageBg="page-propose"
            title="🍊 Propose Day"
            subtitle="Fruit Philosophy"
            items={proposeItems}
            anyItemTriggers
            message={proposeMsg}
            nextLabel="Continue tasting 🍃"
            onNext={next}
            onBack={back}
            rainingEmojis={["🍊", "🍑", "🍎", "🍉", "🍇", "🍒"]}
          />
        );
      case 4:
        return (
          <DayPage
            key="choco"
            pageBg="page-chocolate"
            title="🍫 Chocolate Day"
            subtitle="The Ferrero Truth"
            items={chocoItems}
            specialItem="Ferrero Rocher"
            message={chocoMsg}
            nextLabel="Unwrap more 🍬"
            onNext={next}
            onBack={back}
            rainingEmojis={["🍫", "🍬", "🤎", "✨", "🥜"]}
          />
        );
      case 5:
        return (
          <DayPage
            key="teddy"
            pageBg="page-teddy"
            title="🧸 Teddy Day"
            subtitle="But It's Her Type"
            items={teddyItems}
            anyItemTriggers
            message={teddyMsg}
            nextLabel="Keep going 🌱"
            onNext={next}
            onBack={back}
            rainingEmojis={["⚡", "🌱", "🥑", "🐨", "☕", "✨"]}
          />
        );
      case 6:
        return (
          <DayPage
            key="promise"
            pageBg="page-promise"
            title="🍜 Promise Day"
            subtitle="The Chawal Arc"
            items={promiseItems}
            specialItem="Chawal Sabzi"
            message={promiseMsg}
            nextLabel="Next chapter 🍚"
            onNext={next}
            onBack={back}
            rainingEmojis={["🍜", "🍝", "🍔", "🍟", "🍰", "🍚"]}
          />
        );
      case 7:
        return (
          <DayPage
            key="hug"
            pageBg="page-hug"
            title="🤍 Hug Day"
            subtitle="Introvert-Safe Edition"
            items={hugItems}
            specialItem="Puppy Café"
            message={hugMsg}
            nextLabel="Almost there 🌿"
            onNext={next}
            onBack={back}
            rainingEmojis={["🐶", "☕", "🌳", "⛰️", "🏠", "🤍"]}
          />
        );
      case 8:
        return <KissDay key="kiss" onNext={next} onBack={back} />;
      case 9:
        return <ValentineFinale key="vday" onBack={back} />;
      default:
        return <SoftWarning key="w" onNext={next} />;
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  };

  return (
    <>
      {/* Music toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full flex items-center justify-center item-card !p-0 !gap-0 text-lg"
        title="Toggle music"
      >
        🎵
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="min-h-screen"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default ValentineExperience;
