"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* Dos cortes del mismo video: el ancho para la computadora y el vertical para
   el telefono. Se elige en el navegador, asi nadie descarga el que no va a ver. */
const ANCHO = { mp4: "/vivo-desktop.mp4", jpg: "/vivo-desktop.jpg" };
const ALTO = { mp4: "/vivo-celular.mp4", jpg: "/vivo-celular.jpg" };
const CONSULTA = "(max-width: 700px)";

export default function Plataforma() {
  const video = useRef<HTMLVideoElement>(null);
  const [fuente, setFuente] = useState<typeof ANCHO | null>(null);
  const [sonando, setSonando] = useState(false);

  /* Que corte toca, y que cambie si giran el telefono o estiran la ventana. */
  useEffect(() => {
    const mq = window.matchMedia(CONSULTA);
    const elegir = () => setFuente(mq.matches ? ALTO : ANCHO);
    elegir();
    mq.addEventListener("change", elegir);
    return () => mq.removeEventListener("change", elegir);
  }, []);

  /* Arranca solo y sin sonido, que es lo unico que permiten los navegadores.
     A quien pidio menos movimiento en su sistema se le dejan los controles. */
  useEffect(() => {
    const v = video.current;
    if (!v || !fuente) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      return;
    }
    v.play().catch(() => {
      v.controls = true;
    });
  }, [fuente]);

  const conSonido = useCallback(() => {
    const v = video.current;
    if (!v) return;
    v.muted = false;
    v.loop = false;
    v.controls = true;
    v.currentTime = 0;
    v.play().catch(() => {});
    setSonando(true);
  }, []);

  return (
    <section
      id="plataforma"
      style={{
        background: "transparent",
        padding: "clamp(90px, 12vw, 150px) 0",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px, 4vw, 40px)" }}>
        {/* --- encabezado --- */}
        <div style={{ maxWidth: "860px", marginBottom: "clamp(38px, 5vw, 60px)" }}>
          <div
            style={{
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#c8b89a",
              fontWeight: 600,
              marginBottom: "26px",
            }}
          >
            Reporte Vivo — plataforma propia
          </div>

          <h2
            style={{
              fontSize: "clamp(34px, 5.6vw, 72px)",
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: "#f0ede8",
              margin: 0,
            }}
          >
            No te mando un PDF
            <br />
            cada mes.{" "}
            <span style={{ color: "#c8b89a" }}>Te doy una plataforma.</span>
          </h2>
        </div>

        {/* --- el video --- */}
        <div className="vivo-video">
          <video
            ref={video}
            src={fuente?.mp4}
            poster={fuente?.jpg}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Video de presentación de Reporte Vivo"
          />
          {!sonando && (
            <button type="button" onClick={conSonido}>
              Ver con sonido
            </button>
          )}
        </div>

        {/* --- cierre --- */}
        <div
          style={{
            marginTop: "clamp(44px, 6vw, 70px)",
            paddingTop: "34px",
            borderTop: "1px solid rgba(255,255,255,0.13)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "28px",
            flexWrap: "wrap",
          }}
        >
          <p
            style={{
              fontSize: "clamp(16px, 1.8vw, 21px)",
              lineHeight: 1.5,
              color: "#f0ede8",
              fontWeight: 500,
              maxWidth: "560px",
              margin: 0,
            }}
          >
            Tu cuenta es tuya. Nadie más que tú ve los números de tu negocio.
          </p>

          <a
            href="#contacto"
            style={{
              background: "#c8b89a",
              color: "#0a0a0a",
              textDecoration: "none",
              padding: "15px 30px",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "14px",
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
            }}
          >
            Quiero verla por dentro
          </a>
        </div>
      </div>

      <style>{`
        .vivo-video{
          position:relative;
          max-width:1200px;
          margin:0 auto;
          aspect-ratio:16/9;
          border-radius:18px;
          overflow:hidden;
          background:#02040F;
          border:1px solid rgba(255,255,255,0.1);
          box-shadow:0 40px 90px rgba(0,0,0,0.45);
        }
        .vivo-video video{
          width:100%; height:100%; object-fit:cover; display:block;
        }
        .vivo-video button{
          position:absolute; left:50%; bottom:24px; transform:translateX(-50%);
          min-height:48px; padding:0 28px; border:0; border-radius:999px;
          background:#c8b89a; color:#0a0a0a;
          font-family:inherit; font-size:15px; font-weight:700; letter-spacing:0.01em;
          cursor:pointer;
          box-shadow:0 10px 26px rgba(0,0,0,0.45);
        }
        .vivo-video button:hover{background:#d8cbb3}
        .vivo-video button:focus-visible{outline:3px solid #c8b89a; outline-offset:3px}
        @media (max-width:700px){
          .vivo-video{
            aspect-ratio:9/16;
            max-width:420px;
            border-radius:22px;
            box-shadow:0 26px 60px rgba(0,0,0,0.5);
          }
          .vivo-video button{bottom:18px; font-size:14px; padding:0 22px}
        }
      `}</style>
    </section>
  );
}
