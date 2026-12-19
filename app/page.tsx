import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Bot, Receipt, CheckCircle, Smartphone, ShieldCheck, PiggyBank } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PLAY_STORE_URL, SITE_NAME, SITE_URL, playStoreLink, sharedOpenGraph } from "@/lib/site"

const SUPPORT_EMAIL = "ourpot.inquery@gmail.com"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, url: "/" },
}

// Tells search engines this page is the app's home. No aggregateRating until
// the app has real Play ratings.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": "MobileApplication",
      name: SITE_NAME,
      operatingSystem: "ANDROID",
      applicationCategory: "FinanceApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
      installUrl: PLAY_STORE_URL,
      url: SITE_URL,
      image: `${SITE_URL}/our-pot-icon.png`,
      description:
        "A shared expense tracker for couples: keep your shared money in one pot and see who put in, who paid and what's left. The AI assistant drafts entries you approve.",
    },
  ],
}

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      {/* Hero Section */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/our-pot-icon.png" alt="Our Pot logo" width={40} height={40} className="rounded-lg" />
            <span className="text-2xl font-bold">Our Pot</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </Link>
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Button size="sm" asChild>
              <Link href={playStoreLink("nav")} target="_blank">Get the App</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="py-20 md:py-32 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Now live on Google Play
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
                A shared expense tracker
                <br />
                <span className="text-primary">for the two of you</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-6 text-pretty max-w-2xl mx-auto">
                Keep your shared money in one pot and see what each of you put in, who paid and what&apos;s left.
                Your AI assistant drafts the entries, and nothing goes into your ledger until you approve it.
              </p>

              <p className="text-base text-muted-foreground mb-10 text-pretty max-w-2xl mx-auto">
                Works just as well for a household or flatmates who keep a kitty. Available now on Android.
                Download it free from Google Play.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-lg px-8" asChild>
                  <Link href={playStoreLink("hero")} target="_blank">
                    Get it on Google Play
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" disabled>
                  iOS Coming Soon
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">AI that assists, never overrides</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Your intelligent expense tracking assistant that respects your authority
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <Card className="p-8 border-2 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <PiggyBank className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">One Shared Pot</h3>
                <p className="text-muted-foreground">
                  See what each of you put in, what was spent, who paid out of pocket and what&apos;s left in the pot.
                </p>
              </Card>

              <Card className="p-8 border-2 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Bot className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Proposals</h3>
                <p className="text-muted-foreground">
                  Write what you spent the way you&apos;d text it. Your AI assistant drafts the entry with the amount, a category
                  and who paid.
                </p>
              </Card>

              <Card className="p-8 border-2 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">You Approve</h3>
                <p className="text-muted-foreground">
                  Nothing touches your ledger without your approval. For each AI proposal: approve it, ask the assistant
                  to change it, or discard it.
                </p>
              </Card>

              <Card className="p-8 border-2 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Bank Link, No Sign-up</h3>
                <p className="text-muted-foreground">
                  No need to connect a bank or create an account. Open the app and start a pot.
                </p>
              </Card>

              <Card className="p-8 border-2 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Smartphone className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Ledger Kept on Your Phone</h3>
                <p className="text-muted-foreground">
                  Your ledger is kept on your phone, not on our servers. When you use the AI assistant, what you type and
                  the pot details it needs are sent to our server and OpenAI to draft the entry. Our server doesn&apos;t
                  store them or write them to logs. OpenAI is asked not to store them and handles them under its{" "}
                  <Link
                    href="https://developers.openai.com/api/docs/guides/your-data"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-foreground transition-colors"
                  >
                    API data policy
                  </Link>
                  .
                </p>
              </Card>

              <Card className="p-8 border-2 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Receipt className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Smart Categories</h3>
                <p className="text-muted-foreground">
                  AI suggests categories based on context. You always have final say on how things are organized.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 md:py-32 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">How it works</h2>
              <p className="text-xl text-muted-foreground text-pretty">The propose and approve workflow</p>
            </div>

            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-2">Tell Your Assistant</h3>
                <p className="text-muted-foreground">
                  Describe your expenses naturally: &quot;Coffee $4.50, groceries $82 at Woolworths&quot;
                </p>
              </div>

              <div className="text-center group">
                <div className="h-16 w-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-secondary/30 transition-all duration-300">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-2">Review Proposals</h3>
                <p className="text-muted-foreground">
                  AI drafts expense entries with smart categorization. Ask for changes in your own words.
                </p>
              </div>

              <div className="text-center group">
                <div className="h-16 w-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/30 transition-all duration-300">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-2">Approve to Record</h3>
                <p className="text-muted-foreground">
                  One tap to approve. Your expenses are recorded only when you say so.
                </p>
              </div>
            </div>

            <p className="max-w-2xl mx-auto mt-12 text-center text-muted-foreground text-pretty">
              Good to know: one phone keeps the pot. The other person doesn&apos;t need the app; you record what
              they put in and what they paid. There is no sync between phones yet.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section id="download" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto p-12 text-center bg-primary text-primary-foreground border-0 shadow-2xl shadow-primary/20 hover:shadow-primary/30 transition-shadow duration-300">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                Ready to let AI handle the tedious stuff?
              </h2>
              <p className="text-xl mb-8 text-primary-foreground/90 text-pretty">
                Track your shared expenses with an assistant that respects your control
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                  <Link href={playStoreLink("footer")} target="_blank">
                    Get it on Google Play
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" disabled>
                  iOS Coming Soon
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/our-pot-icon.png" alt="Our Pot logo" width={32} height={32} className="rounded-lg" />
                <span className="text-xl font-bold">Our Pot</span>
              </div>
              <p className="text-sm text-muted-foreground">A shared expense tracker for couples, households and flatmates</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#how-it-works" className="hover:text-foreground transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="#download" className="hover:text-foreground transition-colors">
                    Download
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-foreground transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>
              Support:{" "}
              <Link href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-foreground transition-colors">
                {SUPPORT_EMAIL}
              </Link>
            </p>
            <p className="mt-2">&copy; 2026 Kivov Digital. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
