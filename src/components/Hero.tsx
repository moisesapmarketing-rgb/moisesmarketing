"use client";

import { useEffect, useState } from "react";

/* Pon esto en false si prefieres la portada solo con el video, sin la franja de cifras. */
const MOSTRAR_CIFRAS = false;

export default function Hero() {
  /* null mientras no sabemos el ancho: así descargamos un solo video, no los dos */
  const [esMovil, setEsMovil] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const aplicar = () => setEsMovil(mq.matches);
    aplicar();
    mq.addEventListener("change", aplicar);
    return () => mq.removeEventListener("change", aplicar);
  }, []);

  const fuente = esMovil ? "/portada-celular.mp4" : "/portada-escritorio.mp4";
  const cartel = esMovil ? "/portada-celular.jpg" : "/portada-escritorio.jpg";

  return (
    <section
      id="inicio"
      className="hero-portada"
      style={{
        background: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Cartel: se pinta al instante, mientras el video carga */}
      <div
        aria-hidden
        className="hero-cartel"
        style={{
          position: "absolute",
          inset: 0,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* El video es la portada: a pantalla completa y sin velos encima */}
      {esMovil !== null && (
        <video
          key={fuente}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={cartel}
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        >
          <source src={fuente} type="video/mp4" />
        </video>
      )}

      {/* Sombra corta arriba, solo para que el menú se siga leyendo sobre las partes claras */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "160px",
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/*
        El titular sigue existiendo para Google y para quien navega con lector
        de pantalla, aunque ahora quien lo cuenta en pantalla es el video.
      */}
      <h1
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: 0,
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          clipPath: "inset(50%)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        Moises Mejias — Consultor Comercial y Marketing. No solo redes. No solo
        ventas. Todo el ciclo: estrategia comercial, marketing digital e
        inteligencia artificial.
      </h1>

      {MOSTRAR_CIFRAS && (
        <div
          style={{
            position: "relative",
            width: "100%",
            padding: "0 40px 40px",
            background:
              "linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.82) 55%)",
          }}
        >
          <div
            className="hero-cifras"
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              paddingTop: "72px",
              display: "flex",
              gap: "48px",
              flexWrap: "wrap",
              animation: "fadeUp 0.7s ease 0.5s both",
            }}
          >
            {[
              { value: "50+", label: "Marcas escaladas" },
              { value: "360°", label: "Ciclo comercial" },
              { value: "IA", label: "En cada proceso" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  style={{
                    fontSize: "clamp(30px, 3.4vw, 46px)",
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    color: "#f0ede8",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </p>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#b4b4b4",
                    letterSpacing: "0.08em",
                    marginTop: "8px",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Indicador de scroll */}
      <div
        className="hero-scroll"
        style={{
          position: "absolute",
          bottom: "40px",
          right: "40px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          animation: "fadeUp 0.6s ease 1.1s both",
        }}
      >
        <span
          style={{
            fontSize: "9px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(240,237,232,0.55)",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "56px",
            background: "rgba(255,255,255,0.18)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "50%",
              background: "#c8b89a",
              animation: "scrollLine 2.2s ease-in-out 1.4s infinite",
            }}
          />
        </div>
      </div>

      <style>{`
        /* Altura asegurada: vh siempre, svh donde el navegador lo entienda
           (evita el salto por la barra del navegador en el móvil). */
        .hero-portada { min-height: 100vh; }
        @supports (min-height: 100svh) {
          .hero-portada { min-height: 100svh; }
        }
        .hero-cartel { background-image: url("/portada-escritorio.jpg"); }
        @media (max-width: 768px) {
          .hero-cartel { background-image: url("/portada-celular.jpg"); }
          .hero-cifras { gap: 28px; padding-top: 56px; }
          .hero-scroll { display: none; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollLine {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-cifras, .hero-scroll { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
