"use client";

import Image from "next/image";
import { useState } from "react";

const soundCloudProfile = "https://soundcloud.com/user-935234407";

function EntryScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="entry-screen">
      <div className="entry-grain" aria-hidden="true" />
      <header className="entry-top">
        <span className="entry-kicker">INDEPENDENT ELECTRONIC MUSIC</span>
        <span className="entry-edition">EST. UNDERGROUND</span>
      </header>
      <div className="entry-center">
        <p className="entry-pretitle"><i /> NO COMPROMISE. JUST THE SOUND.</p>
        <div className="entry-artwork">
          <Image
            src="/images/F72E4877-CFCB-48A5-98AA-37901FC07BC0.png"
            alt="DJ Van Harden — Underground DNA"
            width={1600}
            height={900}
            priority
            sizes="100vw"
          />
        </div>
        <p className="entry-tagline">A DISTINCT SOUND. AN UNDERGROUND MINDSET.</p>
        <button className="entry-button" onClick={onEnter}>
          <span>ENTER THE WEBSITE</span><b>↗</b>
        </button>
      </div>
      <footer className="entry-bottom">
        <span>DJ VAN HARDEN</span><i /><span>UNDERGROUND DNA</span>
        <span className="entry-scroll">SCROLL TO EXPLORE</span>
      </footer>
    </main>
  );
}

function MainWebsite() {
  return (
    <main className="main-site">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="DJ Van Harden home">
          <Image src="/van-harden-logo.svg" alt="DJ Van Harden" width={190} height={58} priority />
        </a>
        <nav aria-label="Main navigation">
          <a href="#artist">ARTIST</a><a href="#sound">SOUND</a><a href="#booking">BOOKING</a>
        </nav>
        <a className="header-sound" href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD <span>↗</span></a>
      </header>

      <section className="main-hero" id="home">
        <div className="main-hero-image">
          <Image src="/images/F72E4877-CFCB-48A5-98AA-37901FC07BC0.png" alt="DJ Van Harden Underground DNA artwork" fill priority sizes="(max-width: 700px) 100vw, 82vw" />
        </div>
        <div className="main-hero-shade" />
        <div className="hero-top"><span>INDEPENDENT ELECTRONIC MUSIC</span><span>UNDERGROUND DNA / 01</span></div>
        <div className="hero-copy">
          <p className="hero-overline"><i /> THE SOUND. THE ENERGY. THE UNDERGROUND.</p>
          <h1>DJ VAN<br /><em>HARDEN</em></h1>
          <div className="hero-rule"><span>NO COMPROMISE. JUST THE SOUND.</span><span>VH<span className="registered">®</span></span></div>
          <a className="hero-cta" href="#sound">EXPLORE THE SOUND <b>↓</b></a>
        </div>
        <div className="hero-foot"><span>01 — THE ARTIST</span><span>BUILT FOR THE NIGHT</span></div>
      </section>

      <section className="content-section artist-section" id="artist">
        <div className="section-head"><span>01</span><span>THE ARTIST</span><i /></div>
        <div className="section-layout">
          <p className="section-index">A / IDENTITY</p>
          <div className="section-main">
            <p className="red-label">UNDERGROUND DNA</p>
            <h2>BUILT FOR<br /><em>THE NIGHT.</em></h2>
            <p className="section-copy">Independent electronic music. A distinct sound and an uncompromising underground mindset.</p>
          </div>
          <div className="artist-art">
            <Image src="/images/F72E4877-CFCB-48A5-98AA-37901FC07BC0.png" alt="Van Harden visual identity" width={1200} height={675} sizes="(max-width: 700px) 90vw, 42vw" />
          </div>
        </div>
      </section>

      <section className="content-section sound-section" id="sound">
        <div className="section-head"><span>02</span><span>THE SOUND</span><i /></div>
        <div className="section-layout">
          <p className="section-index">B / LISTEN</p>
          <div className="section-main">
            <p className="red-label">NO DISTRACTIONS. JUST MUSIC.</p>
            <h2>FEEL THE<br /><em>FREQUENCY.</em></h2>
            <p className="section-copy">Discover the sound of DJ Van Harden on the official SoundCloud profile.</p>
            <a className="outline-link" href={soundCloudProfile} target="_blank" rel="noreferrer">LISTEN ON SOUNDCLOUD <b>↗</b></a>
          </div>
        </div>
        <div className="sound-stripe"><span>VH</span><i /><span>UNDERGROUND DNA</span><a href={soundCloudProfile} target="_blank" rel="noreferrer">OPEN PROFILE ↗</a></div>
      </section>

      <section className="content-section booking-section" id="booking">
        <div className="section-head"><span>03</span><span>BOOKING</span><i /></div>
        <div className="section-layout">
          <p className="section-index">C / CONTACT</p>
          <div className="section-main">
            <p className="red-label">BRING THE SOUND TO YOUR FLOOR</p>
            <h2>MAKE IT<br /><em>LOUD.</em></h2>
            <p className="section-copy">For booking enquiries and collaboration requests, contact the artist via the official profile.</p>
            <a className="outline-link" href={soundCloudProfile} target="_blank" rel="noreferrer">BOOKING ENQUIRIES <b>↗</b></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">DJ VAN HARDEN</a>
        <span>NO COMPROMISE. JUST THE SOUND.</span>
        <a href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD ↗</a>
        <span>© 2026 VAN HARDEN</span>
      </footer>
    </main>
  );
}

export default function HomePage() {
  const [entered, setEntered] = useState(false);
  return entered ? <MainWebsite /> : <EntryScreen onEnter={() => setEntered(true)} />;
}