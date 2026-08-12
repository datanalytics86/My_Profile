export type Lang = "es" | "en";

export const copy = {
  nav: {
    home: { es: "Inicio", en: "Home" },
    about: { es: "Sobre mí", en: "About" },
    experience: { es: "Experiencia", en: "Experience" },
    skills: { es: "Habilidades", en: "Skills" },
    projects: { es: "Proyectos", en: "Projects" },
    education: { es: "Educación", en: "Education" },
    contact: { es: "Contacto", en: "Contact" },
  },
  hero: {
    kicker: { es: "Las Condes, Santiago", en: "Las Condes, Santiago" },
    greeting: { es: "Hola, soy", en: "Hello, I’m" },
    name: "Nicolás Andrade",
    title: {
      es: "Líder de planificación y control de proyectos",
      en: "Planning Lead & Project Control",
    },
    description: {
      es: "Ingeniero Civil Químico con Magíster en Evaluación y Dirección de Proyectos. Más de 13 años liderando control de costos, cronograma y reportería ejecutiva en minería, química e ingeniería.",
      en: "Chemical Engineer with a Master’s in Project Evaluation and Management. 13+ years leading cost control, scheduling and executive reporting in mining, chemicals and engineering.",
    },
    ctaPrimary: { es: "Hablemos", en: "Let’s talk" },
    ctaSecondary: { es: "Ver experiencia", en: "See experience" },
    ctaCv: { es: "Ver CV", en: "View CV" },
    available: { es: "Abierto a liderazgo en control de proyectos", en: "Open to project-control leadership" },
    photoAlt: { es: "Retrato de Nicolás Andrade", en: "Portrait of Nicolás Andrade" },
  },
  about: {
    number: "01",
    title: { es: "Sobre mí", en: "About" },
    p1: {
      es: "Ingeniero Civil Químico (USACH) con Magíster en Evaluación y Dirección de Proyectos (UAI). Lidero control y gestión de proyectos de alto CAPEX para empresas nacionales e internacionales.",
      en: "Chemical Engineer (USACH) with a Master’s in Project Evaluation and Management (UAI). I lead control and management of high-CAPEX projects for national and international companies.",
    },
    p2: {
      es: "Experto en planificación estratégica, control de costos, contratos y reportería ejecutiva. Trabajo con FEL, PMI y Kaizen para ordenar cronogramas, presupuestos y gobernanza de cambios.",
      en: "Focused on strategic planning, cost control, contracts and executive reporting. I use FEL, PMI and Kaizen to tighten schedules, budgets and change governance.",
    },
    p3: {
      es: "Diseño soluciones analíticas en Power BI, SAP PS y Primavera P6 para que la dirección decida con datos. Formo equipos de control y dejo procesos que se sostienen sin mí.",
      en: "I build analytical solutions in Power BI, SAP PS and Primavera P6 so leadership can decide with data. I form control teams and leave processes that hold without me.",
    },
  },
  stats: [
    { value: "13+", label: { es: "años de experiencia", en: "years of experience" } },
    { prefix: "USD", value: "2.3B", label: { es: "CAPEX Santo Domingo", en: "Santo Domingo CAPEX" } },
    { prefix: "USD", value: "300M", label: { es: "portafolio OXIQUIM", en: "OXIQUIM portfolio" } },
    { value: "4", label: { es: "empresas lideradas", en: "companies led" } },
  ],
  experience: {
    number: "02",
    title: { es: "Experiencia profesional", en: "Professional experience" },
    items: [
      {
        role: { es: "Líder de planificación", en: "Planning Lead" },
        company: "Capstone Copper",
        dates: { es: "Ago 2023 — presente", en: "Aug 2023 — present" },
        project: {
          es: "Proyecto Santo Domingo — iniciativa de cobre, hierro y cobalto por USD 2.3B (factibilidad).",
          en: "Santo Domingo Project — USD 2.3B copper, iron and cobalt initiative (feasibility).",
        },
        points: [
          {
            es: "Reduje sobrecostos por modificaciones de contrato al ordenar el control de cambios y elevar el estándar de los RFQ.",
            en: "Cut contract-modification overruns by tightening change control and raising RFQ quality.",
          },
          {
            es: "Desarrollé un dashboard Power BI sobre SAP para evaluar proveedores con datos y acelerar procurement.",
            en: "Built a Power BI dashboard on SAP data for supplier evaluation and faster procurement decisions.",
          },
          {
            es: "Conecté Power BI al modelo CAPEX del proyecto para monitorear presupuesto y detectar variaciones a tiempo.",
            en: "Linked Power BI to the project CAPEX model for budget monitoring and earlier variance detection.",
          },
          {
            es: "Lideré reportería semanal y mensual a stakeholders de proyecto y corporativos: estado, cronograma, costo y forecast.",
            en: "Led weekly and monthly reporting to project and corporate stakeholders: status, schedule, cost and forecast.",
          },
        ],
        tags: ["Power BI", "SAP PS", "CAPEX", "Minería"],
      },
      {
        role: { es: "Jefe de planificación y control de gestión", en: "Head of Planning & Management Control" },
        company: "OXIQUIM S.A.",
        dates: { es: "May 2019 — Ago 2023", en: "May 2019 — Aug 2023" },
        project: {
          es: "Industria química — portafolio de proyectos por USD 300M.",
          en: "Chemical industry — USD 300M project portfolio.",
        },
        points: [
          {
            es: "Armé y lideré el equipo de control: cambios, gobernanza y visibilidad de portafolio.",
            en: "Built and led the control team: change, governance and portfolio visibility.",
          },
          {
            es: "Implementé seguimiento FEL (pipeline → FEL 1 → FEL 2), bajando cambios injustificados de alcance de 50% a 10%.",
            en: "Rolled out FEL tracking (pipeline → FEL 1 → FEL 2), cutting unjustified scope changes from 50% to 10%.",
          },
          {
            es: "Introduje Kaizen y tableros Lean de gestión visual para mejora continua.",
            en: "Introduced Kaizen and Lean visual boards for continuous improvement.",
          },
          {
            es: "Integré SAP PS y Excel en Power BI para contratos, flujo de caja y forecast del portafolio de USD 300M.",
            en: "Integrated SAP PS and Excel in Power BI for contracts, cash flow and forecast on the USD 300M portfolio.",
          },
        ],
        tags: ["Power BI", "SAP PS", "Kaizen", "FEL", "Lean"],
      },
      {
        role: { es: "Coordinador PMO", en: "PMO Coordinator" },
        company: "GHD S.A.",
        dates: { es: "Nov 2015 — May 2019", en: "Nov 2015 — May 2019" },
        project: {
          es: "Servicios de ingeniería — portafolio de USD 50M.",
          en: "Engineering services — USD 50M portfolio.",
        },
        points: [
          {
            es: "Gestioné un portafolio de USD 50M: costos, avance y cronograma alineados al negocio.",
            en: "Managed a USD 50M portfolio: cost, progress and schedule aligned to the business.",
          },
          {
            es: "Evité sobrecostos en más del 30% de los proyectos con KPIs nuevos, mitigación y reingeniería de control.",
            en: "Prevented overruns on 30%+ of projects with new KPIs, mitigation plans and control redesign.",
          },
          {
            es: "Controlé flujo de caja, ETC/EAC, WIP, EBIT y deuda.",
            en: "Controlled cash flow, ETC/EAC, WIP, EBIT and debt.",
          },
          {
            es: "Coordiné equipos en Canadá, Tailandia, Sudáfrica y Europa para facturación intercompañía y recursos.",
            en: "Coordinated teams in Canada, Thailand, South Africa and Europe for intercompany billing and resources.",
          },
        ],
        tags: ["PMO", "ETC/EAC", "KPIs", "Equipos globales"],
      },
      {
        role: { es: "Ingeniero PMO — Jefe de programación y control", en: "PMO Engineer — Head of Scheduling & Control" },
        company: "Inconsult Ltda.",
        dates: { es: "Ene 2012 — Nov 2015", en: "Jan 2012 — Nov 2015" },
        project: {
          es: "Fundición de cobre para Codelco, Anglo American Chagres y Glencore Altonorte.",
          en: "Copper smelting for Codelco, Anglo American Chagres and Glencore Altonorte.",
        },
        points: [
          {
            es: "Pasé de ingeniero de control a jefe de departamento en proyectos de fundición para grandes mineras.",
            en: "Grew from project-control engineer to department head on smelting projects for major miners.",
          },
          {
            es: "Gestioné presupuestos CAPEX de ~USD 50M: costo, plazo y riesgo.",
            en: "Managed ~USD 50M CAPEX budgets: cost, schedule and risk.",
          },
          {
            es: "Levanté la PMO de la empresa con ISO 9001 y metodología PMI.",
            en: "Stood up the company PMO with ISO 9001 and PMI methodology.",
          },
        ],
        tags: ["PMI", "ISO 9001", "Primavera P6", "Minería"],
      },
    ],
  },
  skills: {
    number: "03",
    title: { es: "Habilidades", en: "Skills" },
    items: [
      {
        name: "SAP Project System",
        pillar: { es: "ERP y control", en: "ERP & control" },
        level: 6,
        headline: { es: "WBS, presupuestos y reporting", en: "WBS, budgets and reporting" },
      },
      {
        name: "Power BI",
        pillar: { es: "Analytics", en: "Analytics" },
        level: 6,
        headline: { es: "Tableros ejecutivos conectados a SAP", en: "Executive dashboards on SAP" },
      },
      {
        name: "Excel + Power Pivot / Query",
        pillar: { es: "Planificación", en: "Planning" },
        level: 6,
        headline: { es: "Cash flow y sensibilidad", en: "Cash-flow and sensitivity" },
      },
      {
        name: "Primavera P6 y MS Project",
        pillar: { es: "Programación", en: "Scheduling" },
        level: 6,
        headline: { es: "Ruta crítica y valor ganado", en: "Critical path and EVM" },
      },
      {
        name: "Gobernanza PMO (FEL / PMI)",
        pillar: { es: "Metodología", en: "Methodology" },
        level: 6,
        headline: { es: "Procesos y control de cambios", en: "Process and change control" },
      },
      {
        name: "Cost control y forecast",
        pillar: { es: "Finanzas", en: "Finance" },
        level: 6,
        headline: { es: "CAPEX, OPEX y variaciones", en: "CAPEX, OPEX and variance" },
      },
      {
        name: "Contratos y procurement",
        pillar: { es: "Ejecución", en: "Delivery" },
        level: 6,
        headline: { es: "RFQ, compliance y claims", en: "RFQ, compliance and claims" },
      },
      {
        name: "Riesgo (@Risk / Crystal Ball)",
        pillar: { es: "Riesgo", en: "Risk" },
        level: 5,
        headline: { es: "Escenarios y mitigación", en: "Scenarios and mitigation" },
      },
      {
        name: "Liderazgo y Kaizen",
        pillar: { es: "Cultura", en: "Culture" },
        level: 6,
        headline: { es: "Equipos y adopción de procesos", en: "Teams and process adoption" },
      },
      {
        name: "Python y automatización",
        pillar: { es: "Datos", en: "Data" },
        level: 3,
        headline: { es: "Scripts y conectores básicos", en: "Scripts and basic connectors" },
      },
    ],
  },
  projects: {
    number: "04",
    title: { es: "Proyectos y resultados", en: "Projects & results" },
    items: [
      {
        year: "2024",
        impact: "USD 2.3B",
        title: {
          es: "Control integrado y tableros SAP · Santo Domingo",
          en: "Integrated control and SAP dashboards · Santo Domingo",
        },
        description: {
          es: "Lideré control de cambios y reportes corporativos, conectando SAP PS con Power BI para evaluar proveedores y CAPEX en tiempo real.",
          en: "Led change control and corporate reporting, connecting SAP PS to Power BI for live supplier and CAPEX review.",
        },
        skills: ["SAP PS", "Power BI", "Change control"],
      },
      {
        year: "2023",
        impact: "50% → 10%",
        title: {
          es: "PMO y trazabilidad de portafolio · OXIQUIM",
          en: "PMO and portfolio traceability · OXIQUIM",
        },
        description: {
          es: "Implementé FEL, forecast y gobernanza de contratos en proyectos químicos y logísticos, reduciendo cambios injustificados de 50% a 10%.",
          en: "Implemented FEL, forecast and contract governance on chemical and logistics projects, cutting unjustified changes from 50% to 10%.",
        },
        skills: ["FEL", "Forecast", "RFQ"],
      },
      {
        year: "2018",
        impact: "+30% control",
        title: {
          es: "KPIs y mitigación temprana · GHD",
          en: "KPIs and early mitigation · GHD",
        },
        description: {
          es: "Desplegué valor ganado y gestión de riesgos en un portafolio multi-país de USD 50M, evitando sobrecostos y retrasos críticos.",
          en: "Rolled out earned value and risk management across a USD 50M multi-country portfolio, avoiding overruns and critical delays.",
        },
        skills: ["EVM", "Riesgo", "Primavera P6"],
      },
    ],
  },
  education: {
    number: "05",
    title: { es: "Educación y formación", en: "Education & training" },
    degreesTitle: { es: "Formación académica", en: "Academic background" },
    certsTitle: { es: "Capacitaciones", en: "Training" },
    degrees: [
      {
        name: { es: "Magíster en Evaluación y Dirección de Proyectos", en: "Master’s in Project Evaluation and Management" },
        school: "Universidad Adolfo Ibáñez",
        year: "2023",
      },
      {
        name: { es: "Diplomado en Evaluación de Proyectos", en: "Graduate Diploma in Project Evaluation" },
        school: "Universidad Adolfo Ibáñez",
        year: "2022",
      },
      {
        name: { es: "Diplomado en Gestión de Proyectos", en: "Graduate Diploma in Project Management" },
        school: "Universidad Adolfo Ibáñez",
        year: "2015",
      },
      {
        name: { es: "Ingeniería Civil Química", en: "Chemical Engineering" },
        school: "Universidad de Santiago de Chile",
        year: "2012",
      },
    ],
    certs: [
      { name: { es: "Análisis de datos con Python", en: "Data analysis with Python" }, school: "CreceData", year: { es: "En curso", en: "In progress" } },
      { name: { es: "Power BI", en: "Power BI" }, school: "CreceData", year: "2023" },
      { name: { es: "Star Schema, Power Query y Power BI", en: "Star Schema, Power Query & Power BI" }, school: "Udemy", year: "2022" },
      { name: { es: "Primavera P6", en: "Primavera P6" }, school: "Metacontrol", year: "2017" },
      { name: { es: "Planificación y control de proyectos", en: "Project planning & control" }, school: "PUC Chile", year: "2014" },
      { name: { es: "Sistemas de gestión de calidad ISO 9001", en: "ISO 9001 Quality Management" }, school: "Bureau Veritas", year: "2013" },
    ],
  },
  contact: {
    number: "06",
    title: { es: "Contacto", en: "Contact" },
    heading: { es: "Hablemos de tu proyecto", en: "Let’s talk about your project" },
    blurb: {
      es: "Busco roles de liderazgo en control de proyectos y gestión. Si tienes un proyecto o un cupo en tu equipo, escríbeme.",
      en: "I’m looking for leadership roles in project control and management. If you have a project or a seat on your team, write me.",
    },
    email: "nandrade.socias@gmail.com",
    phone: "+56 9 8755 0637",
    phoneHref: "tel:+56987550637",
    location: { es: "Las Condes, Santiago, Chile", en: "Las Condes, Santiago, Chile" },
    linkedin: "https://linkedin.com/in/nicolas-ignacio-andrade-socias-95538128",
    linkedinLabel: "LinkedIn",
    emailLabel: { es: "Correo", en: "Email" },
    phoneLabel: { es: "Teléfono", en: "Phone" },
    locationLabel: { es: "Ubicación", en: "Location" },
    formName: { es: "Nombre", en: "Name" },
    formEmail: { es: "Email", en: "Email" },
    formSubject: { es: "Asunto", en: "Subject" },
    formMessage: { es: "Mensaje", en: "Message" },
    formSend: { es: "Abrir en el correo", en: "Open in email" },
    formHint: {
      es: "Se abre tu cliente de correo con el mensaje listo. No se envía desde esta página.",
      en: "Opens your email client with the message ready. Nothing is sent from this page.",
    },
    copied: { es: "Copiado", en: "Copied" },
    copyEmail: { es: "Copiar email", en: "Copy email" },
  },
  footer: {
    note: {
      es: "Perfil profesional · Control de proyectos",
      en: "Professional profile · Project control",
    },
  },
  cv: {
    title: { es: "Currículum", en: "Resume" },
    print: { es: "Imprimir / guardar PDF", en: "Print / save PDF" },
    back: { es: "Volver al perfil", en: "Back to profile" },
    languages: { es: "Español · English", en: "Spanish · English" },
  },
} as const;

export const navItems = [
  { href: "#sobre-mi", label: copy.nav.about },
  { href: "#experiencia", label: copy.nav.experience },
  { href: "#habilidades", label: copy.nav.skills },
  { href: "#proyectos", label: copy.nav.projects },
  { href: "#educacion", label: copy.nav.education },
  { href: "#contacto", label: copy.nav.contact },
] as const;
