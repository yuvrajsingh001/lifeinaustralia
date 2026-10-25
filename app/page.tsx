import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { NewsletterPanel } from "@/components/newsletter-panel";
import { Mark } from "@/components/logo";
import { PromotionCards } from "@/components/promotion-cards";
import { HomeDesignReview } from "@/components/home-design-review";
import "./home.css";
import "./home-identity.css";

const pathways = [
  { title: "Study in Australia", question: "Here to study?", description: "Arrival, accommodation and campus life.", href: "/topics/study", image: "photo-1541339907198-e08756dedf3f", alt: "Graduates celebrating together outdoors" },
  { title: "Work in Australia", question: "Ready to work?", description: "Your rights, finding work and getting paid.", href: "/topics/jobs", image: "photo-1497366811353-6870744d04b2", alt: "A bright shared office and working space" },
  { title: "Everyday life", question: "Getting settled?", description: "A home, a routine and weekends worth exploring.", href: "/everyday", image: "photo-1501569420805-e4dd535ec970", alt: "A wall covered in colourful street art in Melbourne" },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <HomeDesignReview />
      <section className="home-hero" aria-labelledby="welcome-title">
        <div className="home-heroCopy">
          <p className="home-kicker">Study. Work. Live.</p>
          <h1 id="welcome-title">Get more out of<br /><em>life in Australia.</em></h1>
          <p className="home-intro">The guides, resources and everyday finds that make settling in a little easier.</p>
          <Link href="#explore" className="home-primaryLink">Explore life here <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="home-photoWrap">
          <Image src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=85" alt="Sydney Opera House and the harbour on a sunny day" fill unoptimized preload sizes="(min-width: 800px) 48vw, 100vw" className="home-photo" />
          <span className="home-location">Sydney Harbour / NSW</span>
        </div>
      </section>

      <section id="explore" className="home-explore" aria-labelledby="explore-title">
        <div className="home-sectionHeading"><p className="home-kicker">Find your starting point</p><h2 id="explore-title">What brings you here?</h2></div>
        <div className="home-pathways">
          {pathways.map((pathway) => (
            <Link key={pathway.href} href={pathway.href} className="home-pathway">
              <div className="home-pathwayImage"><Image src={`https://images.unsplash.com/${pathway.image}?auto=format&fit=crop&w=700&q=80`} alt={pathway.alt} fill unoptimized sizes="(min-width: 800px) 30vw, 100vw" className="home-photo" /></div>
              <div className="home-pathwayCopy"><p>{pathway.question}</p><h3>{pathway.title} <ArrowUpRight size={21} strokeWidth={1.5} aria-hidden="true" /></h3><span>{pathway.description}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section id="promotions" className="home-promotions" aria-labelledby="promotions-title"><div className="home-sectionHeading"><p className="home-kicker">Food, work & everyday extras</p><h2 id="promotions-title">Worth a look.</h2><p className="home-promotionIntro">Unsponsored examples of the kinds of services we’ll feature.</p></div><PromotionCards /><Link href="/offers" className="home-textLink mt-6">Explore all offers <ArrowRight size={18} aria-hidden="true" /></Link></section>

      <section className="home-arrival" aria-labelledby="arrival-title">
        <div className="home-arrivalNumber" aria-hidden="true"><Mark className="home-arrivalMark" /><strong>G’day.</strong><span>Let’s get the basics sorted.</span></div>
        <div className="home-arrivalCopy"><p className="home-kicker">Your first few weeks</p><h2 id="arrival-title">A good place to begin.</h2><p>Health cover, a bank account, a tax file number. Know what to sort out first, and where to do it.</p><Link href="/topics/arriving" className="home-textLink">The arrival guide <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </section>

      <section className="home-resources" aria-labelledby="resources-title">
        <div><p className="home-kicker">Useful information, in one place</p><h2 id="resources-title">Less searching.<br />More living.</h2><p>Go straight to the official information on the things that matter.</p><Link href="/resources" className="home-textLink">Browse all resources <ArrowRight size={17} aria-hidden="true" /></Link></div>
        <nav aria-label="Popular resources" className="home-resourceLinks">
          <Link href="/topics/visas">Visas & work rights <ArrowUpRight size={20} aria-hidden="true" /></Link>
          <Link href="/topics/tax-super">Tax & super <ArrowUpRight size={20} aria-hidden="true" /></Link>
          <Link href="/topics/health">Health & insurance <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </nav>
      </section>
      <NewsletterPanel />
      <div className="home-editorial"><p>For international students, new arrivals and everyone finding their feet.</p><Link href="/about">About us <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
    </div>
  );
}
