import { BookText, CodeSquare, HomeIcon, UserRound, Instagram, Rss, MessageCircle, Crop, Pencil, Computer, Book, Rocket, Speech } from "lucide-react";

export const socialNetworks = [
  {
    id: 1,
    logo: <Instagram size={30} strokeWidth={1} />,
    src: "https://www.instagram.com/maxrode7",
  },
  {
    id: 2,
    logo: <MessageCircle size={30} strokeWidth={1} />,
    src: "https://wa.me/573192580258",
  },
];


export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    {
        id: 3,
        title: "Book",
        icon: <BookText size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",
    },
    {
        id: 5,
        title: "Home",
        icon: <Speech size={25} color="#fff" strokeWidth={1} />,
        link: "/collaborations",
    },
];

export const dataAboutPage = [
  {
    id: 1,
    title: "Diseño Web & Desarrollo Frontend",
    subtitle: "React · Next.js · Node.js · TypeScript en Udemy con Juan de la Torre",
    description:
      "Desarrollo de interfaces modernas y estructuras digitales enfocadas en claridad, experiencia de usuario y escalabilidad. Formación práctica en React, Next.js, Node.js, NestJS y TypeScript aplicada a proyectos reales.",
    date: "2024 - 2025",
  },
  {
    id: 2,
    title: "Desarrollo Web Completo",
    subtitle: "HTML · CSS · JavaScript · PHP · SQL en Udemy con Juan de la Torre",
    description:
      "Formación integral en desarrollo web incluyendo HTML5, CSS3, JavaScript, AJAX, PHP y bases de datos SQL. Enfoque en construcción de sitios funcionales y comprensión completa del flujo web.",
    date: "2025",
  },
  {
    id: 3,
    title: "UX Research & Diseño Web",
    subtitle: "En Domestika con Javier Usobiaga y Patricia Reiners",
    description:
      "Formación en investigación UX y fundamentos de desarrollo web con HTML y CSS. Enfoque en análisis de usuario, usabilidad y diseño centrado en la experiencia.",
    date: "2023",
  },
  {
    id: 4,
    title: "Marketing y Publicidad",
    subtitle: "Universidad de Manizales · Universidad Católica de Manizales",
    description:
      "Estudios en mercadeo nacional e internacional y publicidad, con enfoque en comunicación estratégica, branding, comportamiento del consumidor y construcción de mensajes persuasivos.",
    date: "2014 - 2018",
  },
];

export const dataCounter = [
    {
        id: 0,
        endCounter: 5,
        text: "Años de experiencia",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 1,
        endCounter: 10,
        text: "Clientes satisfechos",
        lineRight: true,
        lineRightMobile: false,
    },
    {
        id: 2,
        endCounter: 15,
        text: "Proyectos finalizados",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 3,
        endCounter: 10,
        text: "Años de formación en marketing y digital",
        lineRight: false,
        lineRightMobile: false,
    },
];

export const serviceData = [
    {
        icon: <Crop />,
        title: "Marketing Digital",
        description: "Estrategia de contenido, posicionamiento de marca, organización de redes sociales y análisis de comunicación, para crear presencia digital sólida. 💰 Desde COP $600.000 / mes",
    },
    {
        icon: <Pencil />,
        title: "Publicidad & Contenido Visual",
        description: "Diseño de flyers, piezas gráficas, vallas publicitarias y contenido para redes sociales, enfocado en campañas efectivas y mensaje claro. 💰 Desde COP $150.000 por pieza / Paquetes desde COP $600.000 / mes",
    },
    {
        icon: <Computer />,
        title: "Diseño y Desarrollo Web",
        description: "Diseño web WordPress / React, UX/UI, web institucional y optimización visual. Desarrollo de sitios a medida adaptados a tus necesidades. 💰 Desde COP $900.000",
    },
    {
        icon: <Book />,
        title: "Edición de Video",
        description: "Edición de videos cortos (Reels, TikTok, Shorts) y publicitarios, con estilo limpio, moderno y enfoque en mensaje y atención. 💰 Desde COP $180.000 por video / Paquetes desde COP $700.000",
    },
    {
        icon: <Rocket />,
        title: "E-commerce & Dropshipping",
        description: "Estructuración de tiendas digitales orientadas a validación y crecimiento: diseño de tienda online, branding básico, UX y estructura de conversión. 💰 Desde COP $1.200.000",
    },
    {
        icon: <Crop />,
        title: "Marca Personal",
        description: "Construcción de identidad digital para profesionales y creadores: definición de identidad, mensaje y tono, diseño visual y estrategia de contenido. 💰 Desde COP $700.000 / mes",
    },
];

export const dataPortfolio = [
    {
        id: 1,
        title: "Web Pro",
        image: "/image-1.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 2,
        title: "Desarrollo Web Ágil",
        image: "/image-2.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 3,
        title: "Estrategias Web",
        image: "/image-3.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 4,
        title: "Ideas Creativas",
        image: "/image-4.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 5,
        title: "Webs Impactantes",
        image: "/image-5.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 6,
        title: "Web Dinámica",
        image: "/image-6.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 7,
        title: "Dark Web ",
        image: "/image-7.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 8,
        title: "E-commerce web",
        image: "/image-8.jpg",
        urlGithub: "#!",
        urlDemo: "#!",
    }
];

export const dataCollaborations = [
      {
    id: 1,
    name: "Bulk Training",
    role: "Asistente de Marketing",
    description:
      "Apoyo en tareas de marketing y gestión básica de contenidos. Participación en procesos operativos y apoyo estratégico.",
    imageUrl: "/bulk-training.png",
  },
  {
    id: 2,
    name: "Alessia",
    role: "Freelancer · Junior Full Stack",
    description:
      "Colaboración como desarrollador junior, apoyando tareas de desarrollo web, mantenimiento y frontend dentro del equipo.",
    imageUrl: "/alessia.png",
  },
  {
    id: 3,
    name: "Softredes",
    role: "Colaborador en Domótica y Seguridad",
    description:
      "Participación en proyectos de soluciones tecnológicas en domótica y seguridad. Apoyo en indagaciones técnicas y procesos comerciales.",
    imageUrl: "/softredes.webp",
  },
  {
    id: 4,
    name: "Strong Soft Tech",
    role: "Frontend Developer",
    description:
      "Colaboración remota en diseño UI y desarrollo frontend para dos proyectos: una plataforma tipo hipermercado y un sitio corporativo de equipos de construcción.",
    imageUrl: "/strongsoft.png",
  },
];