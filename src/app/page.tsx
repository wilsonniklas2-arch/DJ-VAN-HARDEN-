"use client";
import Image from "next/image";
import { useState } from "react";
const soundCloudProfile = "https://soundcloud.com/user-935234407";
const heroArtwork = "/images/F72E4877-CFCB-48A5-98AA-37901FC07BC0.png";
export default function HomePage() {
  const [entered, setEntered] = useState(false);
  return (
    <>
      <section className={`entry-screen ${entered ? "entry-screen--left" : ""}`} aria-label="DJ Van Harden entry">
        <div className="entry-backdrop" />
        <div className="entry-shade" />
        <div className="entry-content">
          <p className="entry-kicker">INDEPENDENT ELECTRONIC MUSIC</p>
          <p className="entry-line"><i /> NO COMPROMISE. JUST THE SOUND.</p>
          <button className="entry-button" onClick={() => setEntered(true)}>ENTER THE WEBSITE <span>↗</span></button>
          <p className="entry-subline">A DISTINCT SOUND. AN UNDERGROUND MINDSET.</p>
        </div>
        <span className="entry-index">DJ VAN HARDEN <b>·</b> UNDERGROUND DNA</span>
      </section>
      <main className={`main-site ${entered ? "main-site--visible" : ""}`} aria-hidden={!entered}>
        <header className="site-header">
          <a className="brand" href="#home" aria-label="DJ Van Harden home"><Image src="/van-harden-logo.svg" alt="DJ Van Harden" width={220} height={66} priority /></a>
          <nav aria-label="Main navigation"><a href="#sound">SOUND</a><a href="#artist">ARTIST</a><a href="#booking">BOOKING</a></nav>
          <a className="header-cta" href={soundCloudProfile} target="_blank" rel="noreferrer">ENTER THE SOUND <span>↗</span></a>
        </header>
        <section className="hero" id="home">
          <div className="hero-atmosphere" aria-hidden="true" />
          <div className="hero-topline"><span>INDEPENDENT ELECTRONIC MUSIC</span><span>EST. — UNDERGROUND DNA</span></div>
          <div className="hero-center">
            <p className="eyebrow"><i /> NO COMPROMISE. JUST THE SOUND.</p>
            <div className="hero-artwork-wrap"><Image className="hero-artwork" src={heroArtwork} alt="DJ VAN HARDEN — Underground DNA." width={1671} height={941} priority sizes="(max-width: 700px) 100vw, 92vw" /></div>
            <p className="hero-description">A DISTINCT SOUND. AN UNDERGROUND MINDSET.</p>
            <a className="listen-button" href={soundCloudProfile} target="_blank" rel="noreferrer"><span className="play">▶</span> LISTEN ON SOUNDCLOUD <span className="arrow">↗</span></a>
          </div>
          <div className="hero-footer"><span>01 / THE ARTIST</span><span className="scroll-cue">SCROLL TO EXPLORE ↓</span><span>GERMANY · WORLDWIDE</span></div>
        </section>
        <section className="artist-section" id="artist">
          <div className="section-meta"><span>01</span><span>THE ARTIST</span><span>————————</span></div>
          <div className="artist-copy"><p className="micro-label">BUILT ON THE UNDERGROUND</p><h2>BEYOND<br /><em>THE</em> ORDINARY.</h2><p className="body-copy">The artist story is being prepared. This space will feature the official biography, musical influences and confirmed career highlights — without invented details.</p></div>
          <div className="artist-stamp" aria-hidden="true"><span>VH</span><b>UNDERGROUND<br />DNA</b></div>
        </section>
        <section className="sound-section" id="sound">
          <div className="section-meta"><span>02</span><span>THE SOUND</span><span>————————</span></div>
          <div className="sound-content"><div><p className="micro-label">TURN IT UP</p><h2>FEEL THE<br /><em>FREQUENCY.</em></h2></div><a className="text-link" href={soundCloudProfile} target="_blank" rel="noreferrer">EXPLORE THE SOUND <span>↗</span></a></div>
          <div className="waveform" aria-hidden="true">{Array.from({length:72},(_,i)=><i key={i} style={{height:(12+((i*17+Math.sin(i)*19)%55))+"px"}} />)}</div>
          <p className="sound-note">OFFICIAL SOUNDCLOUD PROFILE <span>↗</span></p>
        </section>
        <section className="booking-section" id="booking">
          <div className="section-meta"><span>03</span><span>BOOKINGS</span><span>————————</span></div>
          <div className="booking-content"><p className="micro-label">TAKE IT TO THE FLOOR</p><h2>LET’S MAKE<br /><em>IT LOUD.</em></h2><p>Booking information and direct contact details will be published here once confirmed.</p><span className="status-line"><i /> BOOKING DETAILS — COMING SOON</span></div>
        </section>
        <footer className="site-footer"><a href="#home">DJ VAN HARDEN</a><span>UNDERGROUND DNA</span><span>© {new Date().getFullYear()}</span><a href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD ↗</a></footer>
      </main>
    </>
  );
}