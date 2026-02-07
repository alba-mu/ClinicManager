/**
 * @file AboutUs.tsx
 * @description About page with project mission, values, and technology stack.
 */

/**
 * Renders the About page content for the application.
 *
 * @returns {JSX.Element} The About page layout.
 */
export default function AboutUs() {
  /**
   * Feature values displayed as cards on the page.
   *
   * @returns {Array<{ title: string; desc: string; icon: string }>} Value metadata.
   */
  const values = [
    { title: "Innovació", desc: "Fem servir tecnologies com FastAPI i React per oferir rapidesa.", icon: "bi-cpu" },
    { title: "Cura", desc: "El benestar del pacient és el centre del nostre desenvolupament.", icon: "bi-heart-pulse" },
    { title: "Seguretat", desc: "Protecció de dades clíniques amb els més alts estàndards.", icon: "bi-shield-lock" }
  ];

  return (
    <div className="about-container pb-5">
      <section className="about-header py-3 mb-5 rounded m-3" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Sobre Clinic Manager</h1>
          <p className="lead opacity-75 mb-0">La convergència entre tecnologia moderna i cura mèdica.</p>
        </div>
      </section>

      <div className="container">
        <div className="row align-items-center mb-4">
          <div className="col-lg-8">
            <h2 className="fw-bold mb-4" style={{ color: 'var(--primary)' }}>La nostra missió</h2>
            <p className="text-secondary fs-5">
              Clinic Manager va néixer com un projecte acadèmic dissenyat per simplificar la gestió
              de centres mèdics. La nostra plataforma permet als professionals centrar-se en allò
              que realment importa: <strong>la salut dels seus pacients</strong>.
            </p>
            <p className="text-secondary">
              Desenvolupat amb una arquitectura robusta de <strong>FastAPI</strong> al backend
              i l'agilitat de <strong>React + Vite</strong> al frontend.
            </p>
          </div>
          <div className="col-lg-4">
            <div className="p-4 rounded-4 shadow-sm bg-white border">
              <h4 className="fw-bold mb-3">Stack tecnològic</h4>
              <code className="d-block mb-2 text-dark">Backend: FastAPI (Python)</code>
              <code className="d-block mb-2 text-dark">Frontend: React + TypeScript</code>
              <code className="d-block mb-2 text-dark">Estils: Bootstrap + CSS personalitzat</code>
              <code className="d-block text-dark">Base de dades: PostgreSQL</code>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-4">
          {values.map((v, i) => (
            <div className="col-md-4" key={i}>
              <div className="card h-100 border-0 shadow-sm p-4 text-center value-card">
                <div className="icon-circle mb-3 mx-auto">
                  <i className={`bi ${v.icon} fs-2`} style={{ color: 'var(--accent)' }}></i>
                </div>
                <h4 className="fw-bold">{v.title}</h4>
                <p className="text-secondary mb-0">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center py-4 rounded-4" style={{ backgroundColor: 'var(--mint-cream)' }}>
          <h3 className="fw-bold mb-2">Vols saber-ne més?</h3>
          <p className="text-secondary">Desenvolupat per Alba Muñoz com a part de l'assignatura Desenvolupament d'Aplicacions Web en entorn Client</p>
        </div>
      </div>
    </div>
  );
}