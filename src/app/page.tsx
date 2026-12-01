"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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

const homeCopy = {
  en: {
    intro:"INTRO",artist:"ARTIST",sound:"SOUND",booking:"BOOKING",lang:"LANG",
    independent:"INDEPENDENT ELECTRONIC MUSIC",heroOver:"THE SOUND. THE ENERGY. THE UNDERGROUND.",
    slogan:"NO COMPROMISE. JUST THE SOUND.",explore:"EXPLORE THE SOUND",
    artistTitle:"THE ARTIST",identity:"A / IDENTITY",underground:"UNDERGROUND DNA",
    built:"BUILT FOR",night:"THE NIGHT.",artistCopy:"Independent electronic music. A distinct sound and an uncompromising underground mindset.",
    soundTitle:"THE SOUND",listen:"B / LISTEN",noDistractions:"NO DISTRACTIONS. JUST MUSIC.",
    feel:"FEEL THE",frequency:"FREQUENCY.",soundCopy:"A direct listening experience. The independent VAN HARDEN player — separate from SoundCloud.",
    bookingTitle:"BOOKING",contact:"C / CONTACT",bring:"BRING THE SOUND TO YOUR FLOOR",
    make:"MAKE IT",loud:"LOUD.",bookingCopy:"For booking enquiries and collaboration requests, contact the artist via the official profile.",
    enquiries:"BOOKING ENQUIRIES",listenCloud:"LISTEN ON SOUNDCLOUD"
  },
  de: {
    intro:"START",artist:"KÜNSTLER",sound:"SOUND",booking:"BOOKING",lang:"SPRACHE",
    independent:"UNABHÄNGIGE ELEKTRONISCHE MUSIK",heroOver:"DER SOUND. DIE ENERGIE. DER UNDERGROUND.",
    slogan:"KEINE KOMPROMISSE. NUR DER SOUND.",explore:"SOUND ENTDECKEN",
    artistTitle:"DER KÜNSTLER",identity:"A / IDENTITÄT",underground:"UNDERGROUND DNA",
    built:"GEMACHT FÜR",night:"DIE NACHT.",artistCopy:"Unabhängige elektronische Musik. Ein eigenständiger Sound und eine kompromisslose Underground-Mentalität.",
    soundTitle:"DER SOUND",listen:"B / ANHÖREN",noDistractions:"KEINE ABLENKUNG. NUR MUSIK.",
    feel:"SPÜRE DIE",frequency:"FREQUENZ.",soundCopy:"Ein direktes Hörerlebnis. Der unabhängige VAN-HARDEN-Player – getrennt von SoundCloud.",
    bookingTitle:"BOOKING",contact:"C / KONTAKT",bring:"BRING DEN SOUND AUF DEINEN FLOOR",
    make:"MACH ES",loud:"LAUT.",bookingCopy:"Für Booking-Anfragen und Kooperationen kontaktiere den Künstler über das offizielle Profil.",
    enquiries:"BOOKING-ANFRAGEN",listenCloud:"AUF SOUNDCLOUD ANHÖREN"
  }
} as const;

function MainWebsite({ onReturn }: { onReturn: () => void }) {
  const [language,setLanguage]=useState<"en"|"de">("en");
  const t=homeCopy[language];
  useEffect(()=>{
    const saved=window.localStorage.getItem("vh-site-language");
    if(saved==="de"||saved==="en") setLanguage(saved);
    const sync=()=>{const value=window.localStorage.getItem("vh-site-language");if(value==="de"||value==="en")setLanguage(value);};
    window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[]);
  const changeLanguage=(value:"en"|"de")=>{
    setLanguage(value);
    window.localStorage.setItem("vh-site-language",value);
    document.documentElement.lang=value;
  };
  const bookingHref="/booking?lang="+language;
  return (
    <main className="main-site">
      <header className="site-header">
        <div className="header-brand-group">
          <button className="brand brand-return" type="button" onClick={onReturn} aria-label="Back to intro">
            <Image src="/van-harden-logo.svg" alt="DJ Van Harden" width={190} height={58} priority />
          </button>
          <a className="header-sound" href={soundCloudProfile} target="_blank" rel="noreferrer" aria-label="Open DJ Van Harden on SoundCloud">
            <span className="soundcloud-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>SOUNDCLOUD</span><svg className="header-sound-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" /></svg>
          </a>
        </div>
        <nav aria-label="Main navigation">
          <button type="button" className="intro-nav" onClick={onReturn}>{t.intro}</button><a href="#artist">{t.artist}</a><a href="#sound">{t.sound}</a><a href={bookingHref}>{t.booking}</a>
          <label className="site-language-control" aria-label="Website language"><span>{t.lang}</span><select value={language} onChange={event=>changeLanguage(event.target.value as "en"|"de")}><option value="en">EN</option><option value="de">DE</option></select></label>
        </nav>
      </header>
      <section className="main-hero" id="home">
        <div className="main-hero-image"><Image src="/images/21655BF7-ED93-4F52-9D9F-4E468045549E.png" alt="DJ Van Harden Underground DNA portrait artwork" fill priority sizes="100vw" /></div>
        <div className="main-hero-shade" />
        <div className="hero-top"><span>{t.independent}</span><span>UNDERGROUND DNA / 01</span></div>
        <div className="hero-copy"><p className="hero-overline"><i /> {t.heroOver}</p><h1>DJ VAN<br /><em>HARDEN</em></h1><div className="hero-rule"><span>{t.slogan}</span><span>VH<span className="registered">®</span></span></div><a className="hero-cta" href="#sound">{t.explore} <b>↓</b></a></div>
        <div className="hero-foot"><span>01 — {t.artistTitle}</span><span>BUILT FOR THE NIGHT</span></div>
      </section>
      <section className="content-section artist-section" id="artist">
        <div className="section-head"><span>01</span><span>{t.artistTitle}</span><i /></div>
        <div className="section-layout"><p className="section-index">{t.identity}</p><div className="section-main"><p className="red-label">{t.underground}</p><h2>{t.built}<br /><em>{t.night}</em></h2><p className="section-copy">{t.artistCopy}</p></div></div>
      </section>
      <section className="content-section sound-section" id="sound">
        <div className="section-head"><span>02</span><span>{t.soundTitle}</span><i /></div>
        <div className="section-layout"><p className="section-index">{t.listen}</p><div className="section-main"><p className="red-label">{t.noDistractions}</p><h2>{t.feel}<br /><em>{t.frequency}</em></h2><p className="section-copy">{t.soundCopy}</p>
          <div className="sound-experience"><div className="sound-atmosphere" aria-hidden="true"><span className="laser laser-one" /><span className="laser laser-two" /><span className="club-beam beam-one" /><span className="club-beam beam-two" /><span className="atmosphere-grid" /></div><IndependentAudioPlayer /><p className="sound-player-note">{t.slogan}</p></div>
          <a className="soundcloud-cta" href={soundCloudProfile} target="_blank" rel="noreferrer"><span className="soundcloud-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>{t.listenCloud}</span><b aria-hidden="true">↗</b></a>
        </div></div>
      </section>
      <section className="content-section booking-section" id="booking">
        <div className="section-head"><span>03</span><span>{t.bookingTitle}</span><i /></div>
        <div className="section-layout"><p className="section-index">{t.contact}</p><div className="section-main"><p className="red-label">{t.bring}</p><h2>{t.make}<br /><em>{t.loud}</em></h2><p className="section-copy">{t.bookingCopy}</p><a className="outline-link" href={bookingHref}>{t.enquiries} <b>↗</b></a></div></div>
      </section>
      <footer className="site-footer"><a href="#home" className="footer-brand">DJ VAN HARDEN</a><span>{t.slogan}</span><a href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD ↗</a><span>© 2026 VAN HARDEN</span></footer>
    </main>
  );
}
export default function HomePage() {
  const [entered, setEntered] = useState(false);
  return entered ? <MainWebsite onReturn={() => setEntered(false)} /> : <EntryScreen onEnter={() => setEntered(true)} />;
}