"use client";
import Image from "next/image";
import { useState } from "react";
const soundCloudProfile = "https://soundcloud.com/user-935234407";
export default function HomePage() {
  const [entered, setEntered] = useState(false);
  return (
    <>
      <section className={"entry-screen " + (entered ? "entry-screen--hidden" : "")} aria-label="DJ Van Harden entry">
        <div className="entry-backdrop" aria-hidden="true" />
        <div className="entry-overlay" aria-hidden="true" />
        <div className="entry-content">
          <p className="entry-kicker">INDEPENDENT ELECTRONIC MUSIC</p>
          <p className="entry-line"><span /> NO COMPROMISE. JUST THE SOUND.</p>
          <a className="entry-button" href="#website" onClick={() => setEntered(true)}>ENTER THE WEBSITE <b>↗</b></a>
          <p className="entry-subline">A DISTINCT SOUND. AN UNDERGROUND MINDSET.</p>
        </div>
        <div className="entry-footer"><span>DJ VAN HARDEN</span><i /> <span>UNDERGROUND DNA</span></div>
      </section>
      <main id="website" className={"main-site " + (entered ? "main-site--visible" : "")} aria-hidden={!entered}>
        <header className="site-header">
          <a className="brand" href="#home" aria-label="DJ Van Harden home"><Image src="/van-harden-logo.svg" alt="DJ Van Harden" width={190} height={58} priority /></a>
          <nav aria-label="Main navigation"><a href="#artist">ARTIST</a><a href="#sound">SOUND</a><a href="#booking">BOOKING</a></nav>
          <a className="header-sound" href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD <span>↗</span></a>
        </header>
        <section className="main-hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-top"><span>INDEPENDENT ELECTRONIC MUSIC</span><span>UNDERGROUND DNA / 01</span></div>
          <div className="hero-title">
            <p className="hero-overline"><i /> THE SOUND. THE ENERGY. THE UNDERGROUND.</p>
            <h1>DJ VAN<br /><em>HARDEN</em></h1>
            <div className="hero-bottomline"><span>NO COMPROMISE. JUST THE SOUND.</span><span className="hero-mark">VH<span>®</span></span></div>
          </div>
          <div className="hero-foot"><span>01 — THE ARTIST</span><a href="#artist">DISCOVER THE ARTIST <b>↓</b></a></div>
        </section>
        <section className="content-section artist-section" id="artist">
          <div className="section-head"><span>01</span><span>THE ARTIST</span><i /></div>
          <div className="section-layout"><p className="section-index">A / IDENTITY</p><div className="section-main"><p className="red-label">UNDERGROUND DNA</p><h2>BUILT FOR<br /><em>THE NIGHT.</em></h2><p className="section-copy">Independent electronic music. A distinct sound and an uncompromising underground mindset.</p></div></div>
        </section>
        <section className="content-section sound-section" id="sound">
          <div className="section-head"><span>02</span><span>THE SOUND</span><i /></div>
          <div className="section-layout"><p className="section-index">B / LISTEN</p><div className="section-main"><p className="red-label">NO DISTRACTIONS. JUST MUSIC.</p><h2>FEEL THE<br /><em>FREQUENCY.</em></h2><p className="section-copy">Discover the sound of DJ Van Harden on the official SoundCloud profile.</p><a className="outline-link" href={soundCloudProfile} target="_blank" rel="noreferrer">LISTEN ON SOUNDCLOUD <b>↗</b></a></div></div>
          <div className="sound-stripe" aria-hidden="true"><span>VH</span><i /><span>UNDERGROUND DNA</span></div>
        </section>
        <section className="content-section booking-section" id="booking">
          <div className="section-head"><span>03</span><span>BOOKING</span><i /></div>
          <div className="section-layout"><p className="section-index">C / CONTACT</p><div className="section-main"><p className="red-label">BRING THE SOUND TO YOUR FLOOR</p><h2>MAKE IT<br /><em>LOUD.</em></h2><p className="section-copy">For booking enquiries and collaboration requests, get in touch via the official artist profile.</p><a className="outline-link" href={soundCloudProfile} target="_blank" rel="noreferrer">BOOKING ENQUIRIES <b>↗</b></a></div></div>
        </section>
        <footer className="site-footer"><a href="#home" className="footer-brand">DJ VAN HARDEN</a><span>NO COMPROMISE. JUST THE SOUND.</span><a href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD ↗</a><span>© 2026 VAN HARDEN</span></footer>
      </main>
    </>
  );
}