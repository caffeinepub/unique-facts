import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import {
  ChevronRight,
  Instagram,
  Search,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Fact } from "./backend.d";
import {
  useAllFacts,
  useFactOfTheDay,
  useFactsByCategory,
  useRandomFact,
} from "./hooks/useQueries";

const CATEGORIES = ["All", "Science", "History", "Nature", "Space"];
const NAV_LINKS = ["Home", "Science", "History", "Nature", "Space", "About"];

function getImageUrl(fact: Fact): string {
  if (fact.imageUrl && fact.imageUrl.trim() !== "") return fact.imageUrl;
  return `https://picsum.photos/seed/${fact.id}/400/200`;
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-primary text-primary-foreground">
      {category}
    </span>
  );
}

function FactCard({
  fact,
  index,
  onClick,
}: { fact: Fact; index: number; onClick: () => void }) {
  return (
    <motion.article
      data-ocid={`fact.item.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={getImageUrl(fact)}
          alt={fact.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <CategoryBadge category={fact.category} />
        <h3 className="font-extrabold uppercase text-sm tracking-wide text-foreground leading-snug line-clamp-2">
          {fact.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-1">
          {fact.body}
        </p>
        <button
          type="button"
          data-ocid={`fact.button.${index + 1}`}
          onClick={onClick}
          className="flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors mt-auto"
        >
          Read More <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.article>
  );
}

function FactCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-card flex flex-col">
      <Skeleton className="h-44 w-full" />
      <div className="p-5 flex flex-col gap-3">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeNav, setActiveNav] = useState("Home");
  const [selectedFact, setSelectedFact] = useState<Fact | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const { data: allFacts, isLoading: allLoading } = useAllFacts();
  const { data: filteredFacts, isLoading: filteredLoading } =
    useFactsByCategory(activeCategory);
  const { data: factOfTheDay, isLoading: fotdLoading } = useFactOfTheDay();
  const randomFactMutation = useRandomFact();

  const displayFacts = filteredFacts ?? allFacts ?? [];
  const isLoading = activeCategory === "All" ? allLoading : filteredLoading;

  const handleDiscoverRandom = async () => {
    try {
      const fact = await randomFactMutation.mutateAsync();
      setSelectedFact(fact);
    } catch {
      toast.error("Could not fetch a random fact. Try again!");
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success("You're subscribed! Welcome to Curious Minds 🎉");
    setNewsletterEmail("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-3xl">💡</span>
            <div className="leading-tight">
              <div className="font-extrabold text-base tracking-widest text-foreground uppercase">
                Curious
              </div>
              <div className="font-extrabold text-base tracking-widest text-primary uppercase">
                Minds
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                type="button"
                data-ocid="nav.link"
                onClick={() => setActiveNav(link)}
                className={`text-sm font-semibold uppercase tracking-wide transition-colors relative pb-1 ${
                  activeNav === link
                    ? "text-foreground"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {link}
                {activeNav === link && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid="header.search_input"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-full hover:bg-muted transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-foreground" />
            </button>
            <Button
              data-ocid="header.primary_button"
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2 font-bold text-sm uppercase tracking-wide"
              onClick={() => {
                toast.info("Newsletter coming soon! Stay curious.");
              }}
            >
              Join Newsletter
            </Button>
          </div>
        </div>

        {/* Search bar slide-down */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-border overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3">
                <Search className="w-5 h-5 text-muted-foreground shrink-0" />
                <input
                  placeholder="Search facts..."
                  className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex">
              <Badge className="rounded-full bg-accent/20 text-accent-foreground border-0 text-xs font-bold uppercase tracking-widest px-3 py-1">
                ✨ 1000+ Mind-Blowing Facts
              </Badge>
            </div>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tight text-primary leading-none">
              Explore the
              <br />
              <span className="text-accent">Extra</span>ordinary
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed max-w-md">
              Dive into a universe of fascinating, surprising, and mind-bending
              facts across science, history, nature, and space. Curiosity has
              never been more rewarding.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <Button
                data-ocid="hero.primary_button"
                onClick={handleDiscoverRandom}
                disabled={randomFactMutation.isPending}
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-wide px-8 py-3 text-sm"
              >
                {randomFactMutation.isPending
                  ? "Discovering..."
                  : "Discover Random Fact"}
              </Button>
              <button
                type="button"
                data-ocid="hero.secondary_button"
                onClick={() =>
                  document
                    .getElementById("facts-grid")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
              >
                Browse All Facts →
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="w-full max-w-md aspect-[6/5] rounded-[3rem] overflow-hidden shadow-[0_24px_80px_rgba(15,60,63,0.25)]">
              <img
                src="/assets/generated/hero-space-illustration.dim_600x500.png"
                alt="Space curiosity illustration"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating stat bubbles */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-2"
            >
              <span className="text-2xl">🧠</span>
              <div>
                <div className="font-black text-sm text-foreground">1,240+</div>
                <div className="text-xs text-muted-foreground">
                  Unique Facts
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -top-4 -right-4 bg-primary rounded-2xl shadow-card px-4 py-3 flex items-center gap-2"
            >
              <span className="text-2xl">🚀</span>
              <div>
                <div className="font-black text-sm text-primary-foreground">
                  5 Topics
                </div>
                <div className="text-xs text-primary-foreground/70">
                  Categories
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Fact of the Day Banner */}
        <section className="max-w-7xl mx-auto px-6 mb-16">
          <motion.div
            data-ocid="fotd.card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-cream rounded-2xl overflow-hidden border-t-4 border-t-accent shadow-card"
          >
            <div className="flex flex-col md:flex-row">
              <div className="bg-primary w-full md:w-2 shrink-0" />
              <div className="p-8 flex-1">
                {fotdLoading ? (
                  <div
                    data-ocid="fotd.loading_state"
                    className="flex flex-col gap-3"
                  >
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-6 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                  </div>
                ) : factOfTheDay ? (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">⭐</span>
                      <span className="text-xs font-black uppercase tracking-widest text-primary">
                        Fact of the Day
                      </span>
                    </div>
                    <h2 className="font-black uppercase text-xl md:text-2xl text-foreground mb-3 tracking-tight">
                      {factOfTheDay.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      {factOfTheDay.body}
                    </p>
                    <div className="mt-4">
                      <CategoryBadge category={factOfTheDay.category} />
                    </div>
                  </div>
                ) : (
                  <div
                    data-ocid="fotd.empty_state"
                    className="text-muted-foreground text-sm"
                  >
                    No fact of the day available yet.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Category Filter */}
        <section id="facts-grid" className="max-w-7xl mx-auto px-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <h2 className="text-center text-2xl font-black uppercase tracking-widest text-primary mb-8">
              Explore by Category
            </h2>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  data-ocid="category.tab"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide border transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground border-primary shadow-card"
                      : "bg-white text-foreground border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Card Grid */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          {isLoading ? (
            <div
              data-ocid="facts.loading_state"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {["s1", "s2", "s3", "s4", "s5", "s6"].map((id) => (
                <FactCardSkeleton key={id} />
              ))}
            </div>
          ) : displayFacts.length === 0 ? (
            <div data-ocid="facts.empty_state" className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold uppercase text-lg text-foreground mb-2">
                No Facts Found
              </h3>
              <p className="text-muted-foreground">
                No facts available in this category yet.
              </p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {displayFacts.map((fact, i) => (
                  <FactCard
                    key={String(fact.id)}
                    fact={fact}
                    index={i}
                    onClick={() => setSelectedFact(fact)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        {/* Newsletter CTA */}
        <section className="bg-primary">
          <div className="max-w-7xl mx-auto px-6 py-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-widest text-primary-foreground mb-3">
                Stay Curious
              </h2>
              <p className="text-primary-foreground/70 mb-8 text-sm">
                Get mind-blowing facts delivered straight to your inbox, every
                week.
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex items-center gap-3 max-w-md mx-auto"
              >
                <input
                  data-ocid="newsletter.input"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="flex-1 px-4 py-3 rounded-full bg-white/10 text-primary-foreground placeholder:text-primary-foreground/50 border border-white/20 outline-none focus:border-accent text-sm"
                />
                <Button
                  data-ocid="newsletter.submit_button"
                  type="submit"
                  className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold uppercase tracking-wide px-6 py-3 text-sm whitespace-nowrap"
                >
                  Subscribe
                </Button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <span className="text-2xl">💡</span>
              <div className="leading-tight">
                <div className="font-extrabold text-sm tracking-widest text-foreground uppercase">
                  Curious Minds
                </div>
              </div>
            </div>

            {/* Nav */}
            <nav className="flex items-center gap-6 flex-wrap justify-center">
              {["Explore", "About", "Categories", "Contact"].map((link) => (
                <button
                  key={link}
                  type="button"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                >
                  {link}
                </button>
              ))}
            </nav>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Twitter"
                className="p-2 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Instagram"
                className="p-2 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Youtube"
                className="p-2 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Curious Minds. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>

      {/* Fact Detail Modal */}
      <Dialog
        open={!!selectedFact}
        onOpenChange={(open) => !open && setSelectedFact(null)}
      >
        <DialogContent
          data-ocid="fact.dialog"
          className="max-w-2xl rounded-2xl overflow-hidden p-0"
        >
          {selectedFact && (
            <>
              <div className="relative h-56 overflow-hidden">
                <img
                  src={getImageUrl(selectedFact)}
                  alt={selectedFact.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <CategoryBadge category={selectedFact.category} />
                </div>
              </div>
              <div className="p-8">
                <DialogHeader>
                  <DialogTitle className="font-black uppercase text-xl tracking-tight text-foreground mb-4">
                    {selectedFact.title}
                  </DialogTitle>
                </DialogHeader>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedFact.body}
                </p>
                <div className="mt-6 flex justify-end">
                  <Button
                    data-ocid="fact.close_button"
                    onClick={() => setSelectedFact(null)}
                    className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-wide px-6"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
