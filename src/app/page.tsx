"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const soundCloudProfile = "https://soundcloud.com/user-935234407";
const mixAudioUrl = "https://van-harden-player.b-cdn.net/Van%20Harden%20Techno%20Mix.mp3";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function IndependentAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        // iOS Safari does not reliably honor HTMLMediaElement.volume.
        // Route playback through Web Audio so the gain slider controls output.
        if (!audioContextRef.current) {
          const AudioContextConstructor = window.AudioContext;
          const context = new AudioContextConstructor();
          const source = context.createMediaElementSource(audio);
          const gain = context.createGain();
          gain.gain.value = volume;
          source.connect(gain);
          gain.connect(context.destination);
          audioContextRef.current = context;
          sourceNodeRef.current = source;
          gainNodeRef.current = gain;
        }
        if (audioContextRef.current.state === "suspended") {
          await audioContextRef.current.resume();
        }
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(value)) return;
    audio.currentTime = value;
    setCurrentTime(value);
  };

  const changeVolume = (value: number) => {
    const nextVolume = Math.min(1, Math.max(0, value));
    setVolume(nextVolume);
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(nextVolume, audioContextRef.current.currentTime, 0.015);
    } else if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  };

  return (
    <div className={`sound-player${isPlaying ? " is-playing" : ""}`} aria-label="DJ Van Harden independent music player">
      <audio
        ref={audioRef}
        crossOrigin="anonymous"
        src={mixAudioUrl}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      <div className="player-topline"><span>VH / AUDIO SYSTEM</span><span>01 — INDEPENDENT PLAYER</span></div>
      <div className="sound-player-brand">
        <Image src="/van-harden-player-logo.svg" alt="DJ Van Harden — Underground DNA" width={720} height={216} />
      </div>
      <div className="player-session"><span className="sound-player-kicker">THE UNDERGROUND SESSION</span><span className="player-live"><i /> {isPlaying ? "NOW PLAYING" : "READY TO PLAY"}</span></div>
      <div className="player-track">
        <div className="player-track-copy"><strong>DJ VAN HARDEN</strong><span>VAN HARDEN TECHNO MIX</span></div>
        <div className="player-equalizer" aria-hidden="true">{[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map((bar) => <i key={bar} />)}</div>
      </div>
      <div className="player-controls">
        <button className="player-play" type="button" onClick={togglePlayback} aria-label={isPlaying ? "Pause" : "Play"}>{isPlaying ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM15 5h4v14h-4z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>}</button>
        <span className="player-time">{formatTime(currentTime)}</span>
        <input className="player-progress" type="range" min="0" max={duration || 1} step="1" value={Math.min(currentTime, duration || 1)} onChange={(event) => seek(Number(event.target.value))} aria-label="Wiedergabeposition" style={{ "--progress": `${duration ? (currentTime / duration) * 100 : 0}%` } as React.CSSProperties} />
        <span className="player-time">{formatTime(duration)}</span>
        <label className="player-volume" aria-label="Lautstärke"><span>VOL</span><input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => changeVolume(Number(event.target.value))} aria-label="Lautstärke" /></label>
      </div>
      <div className="sound-player-trackline"><i style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }} /></div>
      <div className="player-bottomline"><span>{isPlaying ? "PLAYBACK ACTIVE" : "MANUAL PLAY ONLY"}</span><span>NO AUTOPLAY</span></div>
    </div>
  );
}

function EntryScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="entry-screen" aria-label="DJ Van Harden — Underground DNA">
      <Image
        className="entry-poster"
        src="/images/21655BF7-ED93-4F52-9D9F-4E468045549E.png"
        alt="DJ Van Harden — Underground DNA artwork"
        fill
        priority
        sizes="100vw"
      />
      <button className="entry-enter" type="button" onClick={onEnter} aria-label="Enter the DJ Van Harden website">
        ENTER THE WEBSITE <span aria-hidden="true">↗</span>
      </button>
    </main>
  );
}

function MainWebsite({ onReturn }: { onReturn: () => void }) {
  return (
    <main className="main-site">
      <header className="site-header">
        <div className="header-brand-group">
          <button className="brand brand-return" type="button" onClick={onReturn} aria-label="Zurück zur Startseite">
            <Image src="/van-harden-logo.svg" alt="DJ Van Harden" width={190} height={58} priority />
          </button>
          <a className="header-sound" href={soundCloudProfile} target="_blank" rel="noreferrer" aria-label="DJ Van Harden auf SoundCloud öffnen">
            <span className="soundcloud-mark" aria-hidden="true"><i /><i /><i /><i /></span>
            <span>SOUNDCLOUD</span><svg className="header-sound-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" /></svg>
          </a>
        </div>
        <nav aria-label="Main navigation">
          <button type="button" className="intro-nav" onClick={onReturn}>INTRO</button><a href="#artist">ARTIST</a><a href="#sound">SOUND</a><a href="/booking">BOOKING</a>
          <label className="site-language-control" aria-label="Website language"><span>LANG</span><select defaultValue="en" onChange={(event) => { localStorage.setItem("vh-site-language", event.target.value); document.documentElement.lang = event.target.value; window.dispatchEvent(new CustomEvent("vh-language-change", { detail: event.target.value })); }}><option value="en">EN</option><option value="de">DE</option><option value="af">AF</option><option value="tr">TR</option><option value="fr">FR</option><option value="es">ES</option><option value="it">IT</option><option value="pt">PT</option><option value="nl">NL</option><option value="ar">AR</option></select></label>
        </nav>
      </header>

      <section className="main-hero" id="home">
        <div className="main-hero-image">
          <Image src="/images/21655BF7-ED93-4F52-9D9F-4E468045549E.png" alt="DJ Van Harden Underground DNA portrait artwork" fill priority sizes="100vw" />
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
        </div>
      </section>

      <section className="content-section sound-section" id="sound">
        <div className="section-head"><span>02</span><span>THE SOUND</span><i /></div>
        <div className="section-layout">
          <p className="section-index">B / LISTEN</p>
          <div className="section-main">
            <p className="red-label">NO DISTRACTIONS. JUST MUSIC.</p>
            <h2>FEEL THE<br /><em>FREQUENCY.</em></h2>
            <p className="section-copy">A direct listening experience. The independent VAN HARDEN player — separate from SoundCloud.</p>
            <div className="sound-experience">
              <div className="sound-atmosphere" aria-hidden="true"><span className="laser laser-one" /><span className="laser laser-two" /><span className="club-beam beam-one" /><span className="club-beam beam-two" /><span className="atmosphere-grid" /></div>
              <IndependentAudioPlayer />
              <p className="sound-player-note">NO COMPROMISE. JUST THE SOUND.</p>
            </div>
            <a className="soundcloud-cta" href={soundCloudProfile} target="_blank" rel="noreferrer"><span className="soundcloud-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>LISTEN ON SOUNDCLOUD</span><b aria-hidden="true">↗</b></a>
          </div>
        </div>
      </section>

      <section className="content-section booking-section" id="booking">
        <div className="section-head"><span>03</span><span>BOOKING</span><i /></div>
        <div className="section-layout">
          <p className="section-index">C / CONTACT</p>
          <div className="section-main">
            <p className="red-label">BRING THE SOUND TO YOUR FLOOR</p>
            <h2>MAKE IT<br /><em>LOUD.</em></h2>
            <p className="section-copy">For booking enquiries and collaboration requests, contact the artist via the official profile.</p>
            <a className="outline-link" href="/booking">BOOKING ENQUIRIES <b>↗</b></a>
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
  return entered ? <MainWebsite onReturn={() => setEntered(false)} /> : <EntryScreen onEnter={() => setEntered(true)} />;
}