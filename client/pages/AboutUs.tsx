export default function AboutUs() {
  const values = [
    { title: "Innovación", desc: "Usamos tecnologías como FastAPI y React para ofrecer rapidez.", icon: "bi-cpu" },
    { title: "Cuidado", desc: "El bienestar del paciente es el centro de nuestro desarrollo.", icon: "bi-heart-pulse" },
    { title: "Seguridad", desc: "Protección de datos clínicos con los más altos estándares.", icon: "bi-shield-lock" }
  ];

  return (
    <div className="about-container pb-5">
      {/* Encabezado Principal */}
      <section className="about-header py-5 mb-5" style={{ backgroundColor: 'var(--blue-slate)', color: 'white' }}>
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Sobre Clinic Manager</h1>
          <p className="lead opacity-75">La convergencia entre tecnología moderna y cuidado médico.</p>
        </div>
      </section>

      <div className="container">
        {/* Sección Misión */}
        <div className="row align-items-center mb-5">
          <div className="col-lg-6">
            <h2 className="fw-bold mb-4" style={{ color: 'var(--primary)' }}>Nuestra Misión</h2>
            <p className="text-secondary fs-5">
              Clinic Manager nació como un proyecto académico diseñado para simplificar la gestión 
              de centros médicos. Nuestra plataforma permite a los profesionales centrarse en lo 
              que realmente importa: <strong>la salud de sus pacientes</strong>.
            </p>
            <p className="text-secondary">
              Desarrollado con una arquitectura robusta de <strong>FastAPI</strong> en el backend 
              y la agilidad de <strong>React + Vite</strong> en el frontend.
            </p>
          </div>
          <div className="col-lg-6">
             <div className="p-4 rounded-4 shadow-sm bg-white border">
                <h4 className="fw-bold mb-3">Stack Tecnológico</h4>
                <code className="d-block mb-2 text-dark">Backend: FastAPI (Python)</code>
                <code className="d-block mb-2 text-dark">Frontend: React + TypeScript</code>
                <code className="d-block mb-2 text-dark">Estilos: Bootstrap + Custom CSS</code>
                <code className="d-block text-dark">Database: PostgreSQL / SQLite</code>
             </div>
          </div>
        </div>

        {/* Sección Valores (Cards) */}
        <div className="row g-4 mb-5">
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

        {/* Footer de la página About */}
        <div className="text-center py-4 rounded-4" style={{ backgroundColor: 'var(--mint-cream)' }}>
           <h3 className="fw-bold mb-2">¿Quieres saber más?</h3>
           <p className="text-secondary">Desarrollado por Alba Muñoz como parte de la asignatura Desarrollo de Aplicaciones Web en entorno Cliente</p>
        </div>
      </div>
    </div>
  );
}