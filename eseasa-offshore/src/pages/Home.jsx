import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      {/* Hero con imagen de plataforma */}
      <section className="hero-platform">
        <div className="hero-platform-overlay"></div>
        <div className="hero-platform-content">
          <h1>Soluciones Offshore de Clase Mundial</h1>
          <p>Ingeniería, logística y operación marítima con los más altos estándares</p>
          <button className="hero-button">Conoce Más</button>
        </div>
      </section>

      {/* Sección de tarjetas apiladas */}
      <section ref={containerRef} className="stacked-cards-section">
        <div className="stacked-cards-container">
          <StackedCard
            index={0}
            title="🛢️ Capacidad de Producción"
            description="Operamos plataformas con capacidad de hasta 50,000 barriles diarios, cumpliendo con los más altos estándares de la industria petrolera internacional."
            image="/plataform.jpg"
            scrollYProgress={scrollYProgress}
          />
          <StackedCard
            index={1}
            title="⚡ Tecnología de Punta"
            description="Sistemas automatizados de última generación con control remoto, sensores IoT y análisis de datos en tiempo real para máxima eficiencia operativa."
            image="/plataform.jpg"
            scrollYProgress={scrollYProgress}
          />
          <StackedCard
            index={2}
            title="✅ Certificaciones Internacionales"
            description="Certificados ISO 9001, ISO 14001, OHSAS 18001 y cumplimiento total con regulaciones SEMARNAT y API (American Petroleum Institute)."
            image="/plataform.jpg"
            scrollYProgress={scrollYProgress}
          />
          <StackedCard
            index={3}
            title="🌊 Aguas Profundas"
            description="Experiencia comprobada en operaciones hasta 3,000 metros de profundidad con tecnología de perforación submarina y ROVs especializados."
            image="/plataform.jpg"
            scrollYProgress={scrollYProgress}
          />
          <StackedCard
            index={4}
            title="🔒 Seguridad Total"
            description="Zero accidentes en los últimos 5 años. Protocolos de seguridad certificados, entrenamiento continuo y equipos de respuesta rápida 24/7."
            image="/plataform.jpg"
            scrollYProgress={scrollYProgress}
          />
        </div>
      </section>

      {/* Resto del contenido */}
      <div className="container">
        <h2>¿Por qué elegir ESEASA?</h2>
        <div className="services-grid">
          <motion.div
            className="service-card"
            initial={{ x: -200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>🛢️ Experiencia</h3>
            <p>Más de 25 años en la industria offshore con proyectos exitosos en el Golfo de México.</p>
          </motion.div>

          <motion.div
            className="service-card"
            initial={{ x: 200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>🔧 Tecnología</h3>
            <p>Equipamiento de última generación y procesos innovadores certificados internacionalmente.</p>
          </motion.div>

          <motion.div
            className="service-card"
            initial={{ y: 200, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>✅ Seguridad</h3>
            <p>Cumplimiento estricto de normas internacionales de seguridad y medio ambiente.</p>
          </motion.div>
        </div>
      </div>
    </>
  );
}

// Componente individual de tarjeta apilada (MÁS SUAVE)
function StackedCard({ index, title, description, image, scrollYProgress }) {
  const cardRef = useRef(null);

  // Rangos más amplios y suaves para cada tarjeta
  const start = index * 0.18; // Antes era 0.2, ahora más espaciado
  const end = start + 0.25; // Transiciones más largas

  // Transformaciones más graduales
  const scale = useTransform(
    scrollYProgress, 
    [start - 0.05, start, end], 
    [0.88, 0.92, 1] // Cambios más sutiles
  );
  
  const opacity = useTransform(
    scrollYProgress, 
    [start - 0.15, start - 0.05, start], 
    [0, 0.5, 1] // Aparición más gradual
  );
  
  const y = useTransform(
    scrollYProgress, 
    [start, end], 
    [80, 0] // Movimiento vertical más suave
  );

  // Rotación sutil para más realismo
  const rotateX = useTransform(
    scrollYProgress,
    [start, end],
    [5, 0]
  );

  return (
    <motion.div
      ref={cardRef}
      className="stacked-card"
      style={{
        scale,
        opacity,
        y,
        rotateX,
        zIndex: index,
      }}
    >
      <div className="stacked-card-image">
        <img src={image} alt={title} />
        <div className="stacked-card-overlay"></div>
      </div>
      <div className="stacked-card-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </motion.div>
  );
}