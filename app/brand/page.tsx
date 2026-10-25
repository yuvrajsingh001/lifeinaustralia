import Image from "next/image";
import Link from "next/link";
import { BrandLogo, Mark } from "@/components/logo";
import { BRAND } from "@/lib/brand";
import { pageMetadata } from "@/lib/metadata";
import "./brand.css";

export const metadata = { ...pageMetadata({title:"Brand studio",description:"The Life in Australia visual identity, voice and reusable brand assets.",path:"/brand"}), robots:{index:false,follow:false} };

const swatches = [
  {name:"Electric blue",hex:BRAND.colors.ocean,role:"Primary / trust & navigation",light:true},
  {name:"Lemon",hex:BRAND.colors.wattle,role:"Accent / optimism & discovery"},
  {name:"White",hex:BRAND.colors.paper,role:"Background / space to breathe"},
  {name:"Midnight",hex:BRAND.colors.ink,role:"Body copy / clarity",light:true},
  {name:"Lilac",hex:BRAND.colors.seafoam,role:"Supporting panels"},
  {name:"Coral",hex:BRAND.colors.clay,role:"Promotional accent"},
];

export default function BrandPage() {
  return (
    <div className="brand-studio">
      <header className="brand-intro"><span>Identity / Version 02</span><h1>Life in Australia.<br /><em>In full colour.</em></h1><p>A community platform for studying, working and living here. Bright colours, clear type and room for useful content and promotions.</p><Link href="/brand/life-in-australia-kit.zip" download className="brand-download" prefetch={false}>Download the brand kit ↓</Link></header>
      <section className="brand-main-logo" aria-label="Primary logo"><BrandLogo /><p>Find your feet. Make a life.</p><span>A new day. An open door. A path forward.</span></section>
      <div className="brand-logo-variants"><section><span>01 / Light background</span><BrandLogo /><Link href="/brand/logo.svg" download prefetch={false}>Download SVG ↓</Link></section><section><span>02 / Dark background</span><BrandLogo inverse /><Link href="/brand/logo-reversed.svg" download prefetch={false}>Download reversed SVG ↓</Link></section><section><span>03 / The standalone mark</span><Mark className="brand-big-mark" /><Link href="/brand/mark.svg" download prefetch={false}>Download mark SVG ↓</Link></section></div>
      <section className="brand-section"><p className="brand-section-label">The palette</p><h2>Bright, bold and easy to recognise.</h2><div className="brand-swatches">{swatches.map((swatch)=><div key={swatch.name}><div className="brand-swatch" style={{background:swatch.hex,color:swatch.light?"#FFFFFF":"#152443"}}><strong>{swatch.name}</strong><span>{swatch.hex}</span></div><p>{swatch.role}</p></div>)}</div><p className="brand-small-note">Electric blue leads. Lemon highlights the useful bits. White keeps things readable. Lilac and Coral give promotions and features their own space.</p></section>
      <section className="brand-type"><div><p className="brand-section-label">Headlines / Arial Bold</p><h2>Find your feet.<br /><em>Make a life.</em></h2><p>Direct, familiar headings. No decorative italics or delicate editorial type.</p></div><div><p className="brand-section-label">Body / Arial</p><strong>Useful things, clearly explained.</strong><p>Plain language, readable body copy, concise navigation and honest labels. One familiar family, with bold headings and regular reading text.</p><span>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz / 0123456789</span></div></section>
      <section className="brand-section"><p className="brand-section-label">Brand applications</p><h2>Recognisable wherever you find it.</h2><div className="brand-applications"><div className="brand-social"><Image src="/brand/social-avatar.svg" width={240} height={240} alt="Life in Australia social avatar featuring the sunrise doorway" unoptimized /><h3>Life in Australia</h3><p>Study. Work. Live.<br />Study, work and everyday life.</p><Link href="/brand/social-avatar.png" download prefetch={false}>Download social avatar PNG ↓</Link></div><div className="brand-letter-card"><p>THE LIFE LETTER / STUDY · WORK · LIVE</p><Mark inverse /><h3>A useful read.<br /><em>Once a month.</em></h3><p>Practical reads, local discoveries and clearly labelled useful finds.</p><Link href="/newsletter">See the newsletter preview ↗</Link></div></div><div className="brand-cover"><Image src="/brand/social-cover.svg" width={1500} height={500} alt="Ocean green and wattle gold social cover with the Life in Australia wordmark" unoptimized /><Link href="/brand/social-cover.png" download prefetch={false}>Download social cover PNG ↓</Link></div></section>
      <section className="brand-voice"><div><p className="brand-section-label">How the brand sounds</p><h2>A helpful local.<br />Never a sales pitch.</h2><p>Warm, specific and practical. Say what something helps with. Show the source. Be clear when a link supports the business.</p></div><div><article><span>GUIDE</span><p>“Your first week, in the order that makes it easier.”</p></article><article><span>USEFUL FIND</span><p>“Here’s what it’s useful for, what to check, and how this link supports the site.”</p></article><article><span>MONTHLY LETTER</span><p>“A few things worth knowing, from Life in Australia.”</p></article></div></section>
      <section className="brand-section"><p className="brand-section-label">A useful brand. A sustainable business.</p><h2>Trust is the business model.</h2><div className="brand-pillars"><div><strong>01 / Help</strong><p>Free guides and official resources bring people in.</p></div><div><strong>02 / Connect</strong><p>Useful content and the monthly letter build a lasting relationship.</p></div><div><strong>03 / Recommend</strong><p>Relevant, labelled affiliate links support the work. No invented offers or claims.</p></div></div><p className="brand-small-note">Roadmap, not a claim of current scale: helpful content → monthly readership → relevant commercial partnerships. Start with a small set of defensible recommendations.</p></section>
    </div>
  );
}
