"use client";

const capacidades = [
  {
    titulo: "Tus campañas",
    texto:
      "Cuáles te traen clientes baratos y cuáles te están costando de más, ordenadas de la mejor a la peor.",
  },
  {
    titulo: "Clientes",
    texto:
      "El recorrido completo: de la persona que vio el anuncio a la que escribió, y de ahí a la que compró.",
  },
  {
    titulo: "Costeos",
    texto:
      "Tus gastos fijos repartidos por hora y el costo real de cada servicio, con el precio mínimo al que no pierdes plata.",
  },
  {
    titulo: "Rentabilidad",
    texto:
      "Qué servicio deja margen y cuál te lo come, cruzado con lo que inviertes en publicidad.",
  },
  {
    titulo: "Calendario",
    texto:
      "Qué publicar cada día del mes y por qué esa pieza y no otra, apoyando a la campaña que ya rinde.",
  },
  {
    titulo: "Influencers",
    texto:
      "Si una cuenta encaja de verdad con tu público, medido antes de pagarle un solo sol.",
  },
  {
    titulo: "Diseño",
    texto:
      "Armas la pieza gráfica eligiendo, no escribiendo. Sin saber diseñar y sin esperar a nadie.",
  },
  {
    titulo: "Qué hacer",
    texto:
      "Las decisiones concretas de esta semana, de los próximos quince días y de los próximos tres meses.",
  },
];

export default function Plataforma() {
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
        <div style={{ maxWidth: "860px", marginBottom: "clamp(44px, 6vw, 68px)" }}>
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

          <p
            style={{
              fontSize: "clamp(15px, 1.5vw, 19px)",
              lineHeight: 1.65,
              color: "#9fb0cc",
              maxWidth: "620px",
              marginTop: "26px",
            }}
          >
            Entras con tu usuario cuando quieras, desde la computadora o el celular, y
            ves en qué se fue tu inversión, qué campaña trae clientes y cuánto te cuesta
            de verdad cada servicio. Se actualiza sola todos los días.
          </p>
        </div>

        {/* --- la plataforma --- */}
        <div className="vivo-marco">
          {/* barra de ventana, para que se lea como un programa */}
          <div aria-hidden className="vivo-barra">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <span
                key={c}
                style={{ width: "10px", height: "10px", borderRadius: "50%", background: c, opacity: 0.85 }}
              />
            ))}
            <span
              style={{
                marginLeft: "12px",
                fontSize: "11.5px",
                color: "#7d8ba6",
                letterSpacing: "0.02em",
              }}
            >
              panel.moisesmejias.com
            </span>
          </div>

          {/* en el telefono se enseña la version de telefono, que ahi si se lee */}
          <picture>
            <source media="(max-width: 700px)" srcSet="/plataforma-vivo-celular.jpg" />
            <img
              className="vivo-pantalla"
              src="/plataforma-vivo.jpg"
              alt="Pantalla de Reporte Vivo con el resumen de la inversión publicitaria del mes"
              width={1500}
              height={940}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>

        {/* --- lo que hay dentro --- */}
        <div className="plataforma-rejilla">
          {capacidades.map((c) => (
            <div
              key={c.titulo}
              style={{
                paddingTop: "20px",
                borderTop: "1px solid rgba(255,255,255,0.13)",
              }}
            >
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#f0ede8",
                  margin: "0 0 9px",
                }}
              >
                {c.titulo}
              </h3>
              <p style={{ fontSize: "14px", lineHeight: 1.6, color: "#8fa0bc", margin: 0 }}>
                {c.texto}
              </p>
            </div>
          ))}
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
        .vivo-marco{
          border-radius:16px; overflow:hidden; background:#0a1428;
          border:1px solid rgba(255,255,255,0.1);
          box-shadow:0 40px 90px rgba(0,0,0,0.45);
          margin-bottom:clamp(44px, 6vw, 72px);
        }
        .vivo-barra{
          display:flex; align-items:center; gap:7px;
          padding:11px 15px; border-bottom:1px solid rgba(255,255,255,0.08);
        }
        .vivo-pantalla{width:100%; height:auto; display:block}
        @media (max-width:700px){
          /* con la captura de telefono, la barra de ventana ya no pinta nada */
          .vivo-barra{display:none}
          .vivo-marco{
            max-width:300px; margin-left:auto; margin-right:auto;
            border-radius:22px; box-shadow:0 26px 60px rgba(0,0,0,0.5);
          }
        }
        .plataforma-rejilla{
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:30px 34px;
        }
        @media (max-width:1100px){
          .plataforma-rejilla{grid-template-columns:repeat(2,1fr)}
        }
        @media (max-width:620px){
          .plataforma-rejilla{grid-template-columns:1fr;gap:22px}
        }
      `}</style>
    </section>
  );
}
