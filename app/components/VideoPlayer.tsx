"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string;
  titulo: string;
  className?: string;
};

function formatar(segundos: number) {
  if (!Number.isFinite(segundos) || segundos < 0) return "0:00";
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function VideoPlayer({ src, poster, titulo, className = "" }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const caixaRef = useRef<HTMLDivElement>(null);
  const esconderRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [tocando, setTocando] = useState(false);
  const [iniciado, setIniciado] = useState(false);
  const [mudo, setMudo] = useState(false);
  const [tempo, setTempo] = useState(0);
  const [duracao, setDuracao] = useState(0);
  const [carregado, setCarregado] = useState(0);
  const [carregando, setCarregando] = useState(false);
  const [telaCheia, setTelaCheia] = useState(false);
  const [controlesVisiveis, setControlesVisiveis] = useState(true);

  const mostrarControles = useCallback(() => {
    setControlesVisiveis(true);
    if (esconderRef.current) clearTimeout(esconderRef.current);
    esconderRef.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) setControlesVisiveis(false);
    }, 2500);
  }, []);

  const alternarPlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      void v.play();
    } else {
      v.pause();
    }
  }, []);

  const alternarMudo = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMudo(v.muted);
  }, []);

  const pular = useCallback((delta: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(v.currentTime + delta, 0), v.duration || 0);
  }, []);

  const alternarTelaCheia = useCallback(() => {
    const caixa = caixaRef.current;
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!caixa || !v) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (caixa.requestFullscreen) {
      void caixa.requestFullscreen();
    } else if (v.webkitEnterFullscreen) {
      v.webkitEnterFullscreen(); // iPhone
    }
  }, []);

  // O vídeo pode carregar os metadados antes da hidratação do React; lê o estado atual ao montar.
  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 1 && Number.isFinite(v.duration)) setDuracao(v.duration);
  }, []);

  useEffect(() => {
    const aoMudar =() => setTelaCheia(document.fullscreenElement === caixaRef.current);
    document.addEventListener("fullscreenchange", aoMudar);
    return () => {
      document.removeEventListener("fullscreenchange", aoMudar);
      if (esconderRef.current) clearTimeout(esconderRef.current);
    };
  }, []);

  function aoTeclar(e: React.KeyboardEvent) {
    if ((e.target as HTMLElement).tagName === "INPUT" && e.key.startsWith("Arrow")) return;
    switch (e.key) {
      case " ":
      case "k":
        e.preventDefault();
        alternarPlay();
        break;
      case "ArrowRight":
        e.preventDefault();
        pular(5);
        break;
      case "ArrowLeft":
        e.preventDefault();
        pular(-5);
        break;
      case "m":
        alternarMudo();
        break;
      case "f":
        alternarTelaCheia();
        break;
      default:
        return;
    }
    mostrarControles();
  }

  const progresso = duracao ? (tempo / duracao) * 100 : 0;
  const buffer = duracao ? (carregado / duracao) * 100 : 0;
  const controlesAparentes = !tocando || controlesVisiveis;

  return (
    <div
      ref={caixaRef}
      role="region"
      aria-label={`Player de vídeo: ${titulo}`}
      tabIndex={0}
      onKeyDown={aoTeclar}
      onMouseMove={mostrarControles}
      onTouchStart={mostrarControles}
      className={`group relative overflow-hidden bg-navy-deep outline-none focus-visible:ring-2 focus-visible:ring-gold ${
        telaCheia ? "flex items-center justify-center" : ""
      } ${className} ${tocando && !controlesVisiveis ? "cursor-none" : ""}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        className={telaCheia ? "h-full w-auto max-w-full" : "h-full w-full object-cover"}
        onClick={alternarPlay}
        onPlay={() => {
          setTocando(true);
          setIniciado(true);
          mostrarControles();
        }}
        onPause={() => {
          setTocando(false);
          setControlesVisiveis(true);
        }}
        onEnded={() => {
          setTocando(false);
          setControlesVisiveis(true);
        }}
        onLoadedMetadata={(e) => setDuracao(e.currentTarget.duration)}
        onDurationChange={(e) => setDuracao(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTempo(e.currentTarget.currentTime)}
        onProgress={(e) => {
          const b = e.currentTarget.buffered;
          if (b.length) setCarregado(b.end(b.length - 1));
        }}
        onWaiting={() => setCarregando(true)}
        onPlaying={() => setCarregando(false)}
        onCanPlay={() => setCarregando(false)}
        onVolumeChange={(e) => setMudo(e.currentTarget.muted)}
      >
        Seu navegador não reproduz vídeos.
      </video>

      {/* Véu + botão central antes de começar / quando pausado */}
      {!tocando && (
        <button
          type="button"
          onClick={() => {
            // O botão central some ao tocar; o foco passa para o player para os atalhos de teclado funcionarem.
            caixaRef.current?.focus({ preventScroll: true });
            alternarPlay();
          }}
          aria-label={iniciado ?"Continuar vídeo" : `Assistir: ${titulo}`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent transition-opacity"
        >
          <span className="relative flex size-20 items-center justify-center rounded-full bg-gold text-navy-deep shadow-[0_10px_40px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-110">
            {!iniciado && (
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-gold/40 motion-reduce:hidden" />
            )}
            <IconePlay className="relative ml-1 size-8" />
          </span>
          {!iniciado && (
            <span className="tracking-campanha text-xs font-bold uppercase text-white drop-shadow">
              Assista{duracao > 0 && ` · ${formatar(duracao)}`}
            </span>
          )}
        </button>
      )}

      {carregando && tocando && (
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="size-12 animate-spin rounded-full border-2 border-white/25 border-t-gold" />
        </div>
      )}

      {/* Barra de controles */}
      {iniciado && (
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 transition-opacity duration-300 ${
            controlesAparentes ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="relative h-5">
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/25">
              <div className="absolute inset-y-0 left-0 bg-white/35" style={{ width: `${buffer}%` }} />
              <div className="absolute inset-y-0 left-0 bg-gold" style={{ width: `${progresso}%` }} />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow ring-2 ring-white/80"
              style={{ left: `${progresso}%` }}
            />
            <input
              type="range"
              min={0}
              max={duracao || 0}
              step={0.1}
              value={tempo}
              onChange={(e) => {
                const v = videoRef.current;
                if (v) v.currentTime = Number(e.target.value);
                setTempo(Number(e.target.value));
              }}
              aria-label="Posição do vídeo"
              aria-valuetext={`${formatar(tempo)} de ${formatar(duracao)}`}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>

          <div className="mt-1 flex items-center gap-1 text-white">
            <BotaoControle onClick={alternarPlay} rotulo={tocando ? "Pausar" : "Reproduzir"}>
              {tocando ? <IconePausa /> : <IconePlay />}
            </BotaoControle>
            <BotaoControle onClick={alternarMudo} rotulo={mudo ? "Ativar som" : "Silenciar"}>
              {mudo ? <IconeMudo /> : <IconeSom />}
            </BotaoControle>
            <span className="ml-1 text-xs tabular-nums text-white/85">
              {formatar(tempo)} <span className="text-white/45">/ {formatar(duracao)}</span>
            </span>
            <span className="flex-1" />
            <BotaoControle onClick={alternarTelaCheia} rotulo={telaCheia ? "Sair da tela cheia" : "Tela cheia"}>
              {telaCheia ? <IconeSairTelaCheia /> : <IconeTelaCheia />}
            </BotaoControle>
          </div>
        </div>
      )}
    </div>
  );
}

function BotaoControle({
  onClick,
  rotulo,
  children,
}: {
  onClick: () => void;
  rotulo: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={rotulo}
      title={rotulo}
      className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/15 hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"
    >
      {children}
    </button>
  );
}

const svg = { viewBox: "0 0 24 24", "aria-hidden": true } as const;

function IconePlay({ className = "size-5" }: { className?: string }) {
  return (
    <svg {...svg} className={`${className} fill-current`}>
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
    </svg>
  );
}
function IconePausa() {
  return (
    <svg {...svg} className="size-5 fill-current">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}
function IconeSom() {
  return (
    <svg {...svg} className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}
function IconeMudo() {
  return (
    <svg {...svg} className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="m16 9 6 6M22 9l-6 6" />
    </svg>
  );
}
function IconeTelaCheia() {
  return (
    <svg {...svg} className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}
function IconeSairTelaCheia() {
  return (
    <svg {...svg} className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
      <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    </svg>
  );
}
