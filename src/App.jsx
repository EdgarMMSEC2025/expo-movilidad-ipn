import React, { useState, useEffect, useRef } from 'react';
import Sponsors from './Sponsors';
import { 
  Menu, X, Zap, BatteryCharging, 
  Car, Calendar, MapPin, Mail, Phone, 
  ArrowRight, Leaf, ShieldCheck, Users
} from 'lucide-react';

const THEME = {
  primary: '#6A0032',
  secondary: '#16A34A',
  dark: '#0F172A',
  bg: '#F8FAFC',
  text: '#1E293B'
};

const STATS = [
  { id: 1, value: '+11', label: 'Marcas Invitadas', icon: Car },
  { id: 2, value: '+30', label: 'Vehículos Exhibidos', icon: Zap },
  { id: 3, value: '+1k', label: 'Asistentes Esperados', icon: Users },
  { id: 4, value: '30k', label: 'tCO₂ Evitadas al año', icon: Leaf },
];

const BRANDS = [
  "Renault", "BYD", "Audi", "Changan", "VW", "GWM", "Ford", "Mazda", "Hyundai", "Kia", "Toyota", "GAC", "Lexus", "MINI"
];

const VEHICLES = [
  // Renault
  { id: 1, name: 'Megane E-Tech 100% Eléctrico', brand: 'Renault', type: 'BEV', range: '450 km (WLTP)', chargeTime: '30 min (15-80%)', image: 'https://cdn.group.renault.com/ren/mx/mex/vehiculos-electricos/megane-e-tech/Megane%20E-Tech_Exterior_01.jpg.ximg.large.webp/d4cbc2fadf.webp' },
  { id: 12, name: 'Koleos E-Tech Full Hybrid', brand: 'Renault', type: 'HEV', range: '1,000+ km combinados', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.37.35.jpeg' },
  { id: 13, name: 'Arkana E-Tech Hybrid', brand: 'Renault', type: 'HEV', range: '21.5 km/l en ciudad', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.38.39.jpeg' },
  
  // BYD
  { id: 21, name: 'BYD King DM-i', brand: 'BYD', type: 'PHEV', range: '1,150 km combinados', chargeTime: 'Híbrido Enchufable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.15.00.jpeg' },
  { id: 22, name: 'BYD Dolphin Mini', brand: 'BYD', type: 'BEV', range: '380 km (NEDC)', chargeTime: '30 min (30-80%)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.15.22.jpeg' },
  { id: 23, name: 'BYD Yuan Pro', brand: 'BYD', type: 'BEV', range: '380 km (WLTP)', chargeTime: '30 min (30-80%)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.15.50.jpeg' },
  
  // Audi
  { id: 3, name: 'Audi Q6 e-tron', brand: 'Audi', type: 'BEV', range: '625 km (WLTP)', chargeTime: '21 min (10-80%)', image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800' },
  
  // Changan
  { id: 4, name: 'Deepal S05', brand: 'Changan', type: 'REEV', range: '1,129 km total (158 km EV)', chargeTime: '30 min (30-80%)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.36.17.jpeg' },
  { id: 15, name: 'Eado Plus iDD', brand: 'Changan', type: 'PHEV', range: '1,000 km combinados', chargeTime: 'Híbrido Enchufable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.37.24.jpeg' },
  
  // Volkswagen
  { id: 51, name: 'Jetta Mild-Hybrid', brand: 'VW', type: 'MHEV', range: 'Alta Eficiencia', chargeTime: 'Combustión / Eficiente', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.20.40.jpeg' },
  { id: 52, name: 'Tiguan 2026', brand: 'VW', type: 'MHEV', range: 'Alta Eficiencia', chargeTime: 'Combustión / Eficiente', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.22.35.jpeg' },
  
  // GWM
  { id: 61, name: 'GWM Ora 03 (Ora 5)', brand: 'GWM', type: 'BEV', range: '500 km (NEDC)', chargeTime: '40 min (30-80%)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.46.58.jpeg' },
  { id: 62, name: 'Haval H6 HEV', brand: 'GWM', type: 'HEV', range: '19.2 km/l combinado', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.49.17.jpeg' },
  
  // Ford (ACTUALIZADOS)
  { id: 71, name: 'Territory Híbrida 2027', brand: 'Ford', type: 'HEV', range: 'Alta Eficiencia', chargeTime: 'Autorrecargable', image: 'https://www.ford.mx/content/ford/mx/es_mx/home/suv/territory-hibrida/2027/jcr:content/par/imagegalleryfullscre/image0/image.imgs.full.high.jpg/1781720148518.jpg' },
  { id: 72, name: 'Edge Híbrida 2026', brand: 'Ford', type: 'HEV', range: 'Alta Eficiencia', chargeTime: 'Autorrecargable', image: 'https://www.ford.mx/content/ford/mx/es_mx/home/suv/edge/2026/jcr:content/par/imagegalleryfullscre/image0/image.imgs.full.high.jpg/1762295795329.jpg' },
  { id: 73, name: 'Maverick Híbrida 2026', brand: 'Ford', type: 'HEV', range: 'Alta Eficiencia', chargeTime: 'Autorrecargable', image: 'https://www.ford.mx/content/dam/Ford/website-assets/latam/mx/nameplate/maverick-hev/2026/overview/features/expanded-feature/desk/ford-maverick-hibrida-2026-pickup-motor-capacidad-autonomia-eficiencia.jpg' },
  { id: 74, name: 'Mustang Mach-E', brand: 'Ford', type: 'BEV', range: '402 km', chargeTime: '45 min (80%)', image: 'https://www.fordmylsa.mx/Assets/ModelosNuevos/Img/Modelos/MUSTANG-MACH-E/26/galeriared/big/mustang-mach-e-galeria-01.jpg' },
  
  // Mazda
  { id: 81, name: 'CX-90 PHEV', brand: 'Mazda', type: 'PHEV', range: '42 km modo 100% EV', chargeTime: '2.5 hrs (Nivel 2)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.17.01.jpeg' },
  { id: 82, name: 'Mazda2 MHEV', brand: 'Mazda', type: 'MHEV', range: '20.5 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.17.50.jpeg' },
  
  // Hyundai
  { id: 91, name: 'Elantra HEV', brand: 'Hyundai', type: 'HEV', range: '28.5 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.44.19.jpeg' },
  { id: 92, name: 'Tucson HEV', brand: 'Hyundai', type: 'HEV', range: '20.4 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.45.01.jpeg' },
  
  // Kia
  { id: 101, name: 'Sportage HEV', brand: 'Kia', type: 'HEV', range: '24.5 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.42.55.jpeg' },
  { id: 102, name: 'Kia EV3', brand: 'Kia', type: 'BEV', range: '605 km (WLTP)', chargeTime: '31 min (10-80%)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.42.24.jpeg' },
  
  // Toyota
  { id: 131, name: 'Yaris Sedán HEV', brand: 'Toyota', type: 'HEV', range: '32.3 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.56.39.jpeg' },
  { id: 132, name: 'Prius HEV', brand: 'Toyota', type: 'HEV', range: '30.1 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.58.04.jpeg' },
  { id: 133, name: 'RAV4 PHEV', brand: 'Toyota', type: 'PHEV', range: '75 km modo EV (950 km total)', chargeTime: '2.5 hrs (240V)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.58.54.jpeg' },
  
  // GAC
  { id: 141, name: 'HYPTEC HT Ultra', brand: 'GAC', type: 'BEV', range: '600+ km', chargeTime: '15 min (ultra-carga)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.55.13.jpeg' },
  { id: 142, name: 'AION UT Standard', brand: 'GAC', type: 'BEV', range: '420 km (NEDC)', chargeTime: '30 min (30-80%)', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.54.19.jpeg' },
  { id: 143, name: 'GS7 PHEV', brand: 'GAC', type: 'PHEV', range: '1,000 km combinados', chargeTime: 'Híbrido Enchufable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 20.53.14.jpeg' },
  
  // Lexus
  { id: 161, name: 'NX Hybrid', brand: 'Lexus', type: 'HEV', range: '20.8 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.44.14.jpeg' },
  { id: 162, name: 'RX Hybrid Electric', brand: 'Lexus', type: 'HEV', range: '17.5 km/l', chargeTime: 'Autorrecargable', image: '/FOTOS_AUTOS/WhatsApp Image 2026-08-18 at 21.45.25.jpeg' },

  // MINI
  { id: 171, name: 'MINI Cooper All-Electric', brand: 'MINI', type: 'BEV', range: '402 km (WLTP)', chargeTime: '28 min (10-80%)', image: 'https://www.mini.com.mx/content/dam/MINI/common/Range/new-generation/cooper/all-electric/bodytype-hub/mini-J01-stage-wide.avif.asset.1744139929568.avif' },
  { id: 172, name: 'MINI Countryman All-Electric', brand: 'MINI', type: 'BEV', range: '462 km (WLTP)', chargeTime: '30 min (10-80%)', image: 'https://www.mini.com.mx/content/dam/MINI/common/Range/new-generation/countryman/bev/bodytype-hub/mini-U25-BEV-stage-wide.avif.asset.1749017837824.avif' },
];





const useScrollReveal = (options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(currentRef); 
      }
    }, options);

    observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [options]);

  return [ref, isVisible];
};

const Reveal = ({ children, className = "", delay = 0, type = 'fade-up' }) => {
  const [ref, isVisible] = useScrollReveal();
  
  let baseClass = "transition-all duration-1000 ease-out will-change-transform";
  let hiddenClass = "";
  let visibleClass = "";

  switch(type) {
    case 'fade-up':
      hiddenClass = "opacity-0 translate-y-12";
      visibleClass = "opacity-100 translate-y-0";
      break;
    case 'fade-left':
      hiddenClass = "opacity-0 -translate-x-12";
      visibleClass = "opacity-100 translate-x-0";
      break;
    case 'fade-right':
      hiddenClass = "opacity-0 translate-x-12";
      visibleClass = "opacity-100 translate-x-0";
      break;
    case 'fade-in':
    default:
      hiddenClass = "opacity-0 scale-95";
      visibleClass = "opacity-100 scale-100";
  }

  return (
    <div 
      ref={ref} 
      className={`${baseClass} ${isVisible ? visibleClass : hiddenClass} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed";
  const variants = {
    primary: `bg-[#6A0032] text-white hover:bg-[#8B0042] shadow-lg shadow-[#6A0032]/30 focus:ring-[#6A0032]`,
    secondary: `bg-[#16A34A] text-white hover:bg-[#15803d] shadow-lg shadow-[#16A34A]/30 focus:ring-[#16A34A]`,
    outline: `border-2 border-[#6A0032] text-[#6A0032] hover:bg-[#6A0032] hover:text-white focus:ring-[#6A0032]`,
    glass: `bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20`
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionHeading = ({ title, subtitle, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
    <Reveal type="fade-up">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">{title}</h2>
      {subtitle && <p className="text-lg text-slate-600 max-w-2xl mx-auto">{subtitle}</p>}
      <div className={`h-1.5 w-20 bg-[#6A0032] rounded-full mt-6 ${centered ? 'mx-auto' : ''}`}></div>
    </Reveal>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Acerca de', href: '#about' },
    { name: 'Programa', href: '#program' },
    { name: 'Vehículos', href: '#vehicles' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-white/80 backdrop-blur-md py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
  <div className="flex items-center justify-between w-full lg:w-auto gap-8">

  <a href="#home" className="flex items-center">

    <img

      src="/FOTOS_AUTOS/Escudo_ipn2.png"

      alt="Logo IPN"

      className="h-12 sm:h-16 w-auto object-contain mix-blend-multiply"

    />

  </a>

  <a href="#home" className="flex items-center">

    <img

      src="/FOTOS_AUTOS/imgagenexp.png"

      alt="Nuevo Logo Proyecto"

      className="h-12 sm:h-16 w-auto object-contain mix-blend-multiply"

    />

  </a>

 

  <a href="#home" className="flex items-center">

    <img

      src="/FOTOS_AUTOS/Escudo_esiqie.png"

      alt="Escudo ESIQIE"

      className="h-12 sm:h-16 w-auto object-contain mix-blend-multiply"

    />

  </a>

</div> 



          <div className="hidden lg:flex items-center space-x-8 ml-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-[#6A0032] transition-colors"
              >
                {link.name}
              </a>
            ))}
                     
          </div>

          <div className="lg:hidden flex items-center ml-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-800"
              aria-label="Menú principal"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-[#6A0032]"
              >
                {link.name}
              </a>
            ))}
            <a href="#register" onClick={() => setIsOpen(false)} className="block mt-4">
              <Button variant="primary" className="w-full">
                Registrarme Ahora
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const CountdownTimer = () => {
  const calculateTimeLeft = () => {
              {/* Fecha objetivo: 28 de agosto de 2026, 10:00 AM */}
    const difference = +new Date("2026-12-17T18:30:00") - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        Días: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Minutos: Math.floor((difference / 1000 / 60) % 60),
        Segundos: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  const timerComponents = [];
  Object.keys(timeLeft).forEach((interval) => {
    timerComponents.push(
      <div key={interval} className="flex flex-col items-center p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 min-w-[80px]">
        <span className="text-3xl font-extrabold text-white">{timeLeft[interval]}</span>
        <span className="text-xs uppercase tracking-wider text-slate-300 mt-1">{interval}</span>
      </div>
    );
  });

  return (
    <div className="flex gap-4 justify-center mt-8 mb-10">
      {timerComponents.length ? timerComponents : <span className="text-2xl font-bold text-[#16A34A]">¡El evento ha comenzado!</span>}
    </div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#0F172A]">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=2000" 
          alt="Vehículo eléctrico moderno cargando" 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/90 via-[#0F172A]/70 to-[#F8FAFC]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal type="fade-up" delay={100}>
              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-blue-600 shadow-[0_0_25px_rgba(37,99,235,0.8)] border border-blue-400 text-white text-sm font-bold mb-6 transition-transform hover:scale-105">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
                  Zacatenco, IPN • 17 de Diciembre 2026
                 </div>
          </Reveal>
        
        <Reveal type="fade-up" delay={300}>
  
             <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4 leading-tight">
               PROYECTO <br className="hidden md:block"/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#16A34A] to-emerald-300">     {/* Aqui modifque titulo */} 
             MOVIBILIDAD SUSTENTABLE IPN        
             </span>
             </h1>
         </Reveal>

        <Reveal type="fade-up" delay={400}>
          <CountdownTimer />
        </Reveal>

        <Reveal type="fade-up" delay={500}>
          <p className="mt-2 text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            Descubre el futuro de la movilidad eléctrica, híbrida y sustentable en el Instituto Politécnico Nacional.
          </p>
        </Reveal>

        <Reveal type="fade-in" delay={700}>
           <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#inversores">
      <Button variant="secondary" className="w-full sm:w-auto text-lg px-8 py-4">
        Convertirse en Patrocinador <ArrowRight className="ml-2" size={20} />
      </Button>     {/* Aqui modifique lo de patrocinador */}
       </a>
        <a href="#propuesta">
        <Button variant="glass" className="w-full sm:w-auto text-lg px-8 py-4">
        Conocer el Proyecto
        </Button>
       </a>
      </div>
      </Reveal>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#F8FAFC] to-white relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-[#16A34A]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[500px] h-[500px] bg-[#6A0032]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LADO IZQUIERDO: Collage de imágenes (Bento Grid) */}
          <Reveal type="fade-right">
            <div className="grid grid-cols-2 gap-4 relative">
              {/* Tarjeta flotante "Cero Emisiones" */}
              <div className="absolute -left-6 -top-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-[#16A34A] to-emerald-400 p-2 rounded-xl text-white shadow-lg shadow-emerald-200">
                    <Leaf size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider leading-none">Status</p>
                    <p className="text-sm font-extrabold text-slate-800">100% Off-Grid</p>
                  </div>
                </div>
              </div>

              {/* Imagen Principal (Alta) */}
              <div className="col-span-1 row-span-2 rounded-3xl overflow-hidden shadow-2xl shadow-[#16A34A]/20 border-4 border-white transform transition-transform hover:scale-[1.02] duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1660236822651-4263beb35fa8?q=80&w=800&auto=format&fit=crop" 
                  alt="Panel Solar Carport" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Imagen Secundaria 1 (Arriba derecha) */}
              <div className="col-span-1 rounded-3xl overflow-hidden shadow-xl border-4 border-white transform transition-transform hover:scale-[1.03] duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=600&auto=format&fit=crop" 
                  alt="Vehículo Eléctrico Cargando" 
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Imagen Secundaria 2 (Abajo derecha) */}
              <div className="col-span-1 rounded-3xl overflow-hidden shadow-xl border-4 border-white transform transition-transform hover:scale-[1.03] duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=600&auto=format&fit=crop" 
                  alt="Baterías de almacenamiento" 
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* LADO DERECHO: Textos y características */}
          <Reveal type="fade-up" delay={200}>
            <div className="lg:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6A0032]/10 text-[#6A0032] text-sm font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#6A0032] animate-pulse"></span>
                Piloto Institucional ESIQIE
              </div>
              
              <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
                Electrolinera Autónoma <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#16A34A] to-[#047857]">Carport</span>
              </h3>
              
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Más que infraestructura, un <strong className="text-[#6A0032]">laboratorio vivo</strong>. Este proyecto transforma el estacionamiento de la ESIQIE en un ecosistema circular de electromovilidad. Es una estación de carga 100% aislada de la red eléctrica que integra tecnología física, digital y gestión institucional para impulsar la soberanía energética del IPN.
              </p>
              
              <div className="space-y-5">
                {[
                  { title: 'Generación Fotovoltaica', desc: '35.2 kWp mediante estructura Carport.', icon: <Zap size={20} />, color: 'text-amber-500', bg: 'bg-amber-100' },
                  { title: 'Almacenamiento Second-Life', desc: '190 kWh reutilizando baterías de EV.', icon: <BatteryCharging size={20} />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
                  { title: 'Carga Inteligente', desc: '4 módulos AC Nivel 2 gestionados por OCPP.', icon: <Car size={20} />, color: 'text-blue-600', bg: 'bg-blue-100' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className={`${item.bg} ${item.color} p-3 rounded-xl shadow-sm shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-base">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Las estadísticas inferiores (se mantienen igual, pero con márgenes ajustados) */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <Reveal key={stat.id} type="fade-up" delay={i * 100}>
              <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 text-center hover:-translate-y-2 transition-transform duration-300 group">
                <div className="inline-flex p-4 rounded-2xl bg-slate-50 text-[#6A0032] mb-5 group-hover:bg-gradient-to-br group-hover:from-[#6A0032] group-hover:to-[#8B0042] group-hover:text-white transition-all shadow-sm">
                  <stat.icon size={32} />
                </div>
                <h4 className="text-4xl font-black text-slate-900 mb-2">{stat.value}</h4>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

const Fleet = () => {
  const [selectedType, setSelectedType] = useState(null);      {/* Cambismo el selectedBrand */}

  const TYPES = [
    { id: 'BEV', label: '100% Eléctricos (BEV)' },
    { id: 'HEV', label: 'Híbridos (HEV)' },
    { id: 'PHEV', label: 'Híbridos Enchufables (PHEV)' },
    { id: 'MHEV', label: 'Mild-Hybrid (MHEV)' },
    { id: 'REEV', label: 'Rango Extendido (REEV)' }
  ];          {/* Mapeamos vehiculos */}
  
  
  const filteredVehicles = selectedType 
    ? VEHICLES.filter(v => v.type === selectedType)
    : VEHICLES;

  return (
    <section id="vehicles" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">     {/* Revisar este */}
        <SectionHeading 
          title="El Ecosistema Eléctrico" 
          subtitle="Conoce de cerca los vehículos que están redefiniendo la forma en que nos movemos. Desde compactos urbanos hasta SUVs de alto rendimiento."
        />

        <Reveal type="fade-in" delay={200}>
        <div className="mb-16">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">
            Filtrar por Tecnología
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4">
            {TYPES.map((type, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedType(type.id === selectedType ? null : type.id)}
                className={`text-base font-bold px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  type.id === selectedType 
                    ? 'bg-[#6A0032] text-white shadow-md scale-105' 
                    : 'text-slate-600 hover:text-[#6A0032] bg-slate-100 hover:bg-slate-200 border border-transparent'
                }`}
              >
                {type.label}
              </button>
              ))}
              {selectedType && (
                <button 
                  onClick={() => setSelectedType(null)}
                  className="text-sm text-slate-500 hover:text-slate-800 underline ml-2 font-medium"
                >
                  Ver todos
                </button>
              )}              {/* Hasta aqui llega lo de tipos de vehiculos */}
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle, i) => (
            <Reveal key={vehicle.id} type="fade-up" delay={(i % 3) * 100}>
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                <div className="relative h-60 overflow-hidden bg-slate-900 flex items-center justify-center p-4">
                  <img 
                    src={vehicle.image} 
                    alt={`Vehículo ${vehicle.name} de ${vehicle.brand}`} 
                    className="w-full h-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-[2.5]"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60";
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full shadow-sm text-slate-800 z-10">
                    {vehicle.type}
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col bg-white">
                  <p className="text-sm font-bold tracking-wider text-[#6A0032] mb-1 uppercase">{vehicle.brand}</p>
                  <h3 className="text-2xl font-bold text-slate-900 mb-5">{vehicle.name}</h3>
                  
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-500 uppercase flex items-center gap-1"><Zap size={14} className="text-[#16A34A]"/> Autonomía</span>
                      <span className="font-bold text-slate-800 text-sm md:text-base">{vehicle.range}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-xs font-semibold text-slate-500 uppercase flex items-center justify-end gap-1"><BatteryCharging size={14} className="text-[#16A34A]"/> Carga (80%)</span>
                      <span className="font-bold text-slate-800 text-sm md:text-base">{vehicle.chargeTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
          {filteredVehicles.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500">
              <Car size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg">Próximamente se revelarán los modelos para esta marca.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Program = () => {
  const temas = [
    "Ventajas de cada tecnología (Híbridos, Híbridos Conectables y Eléctricos)",
    "Comparativa de marcas y modelos disponibles",
    "Métodos de compra y financiamiento",
    "Seguros para autos electrificados",
    "Resultados reales de ahorro de un auto híbrido conectable",
  ];

  return (
    <section id="program" className="py-24 bg-[#0F172A] text-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Reveal type="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16A34A]/20 text-[#4ade80] text-xs font-bold uppercase tracking-widest mb-3">
              Comunidad Académica ESIQIE-IPN
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
              Plática Informativa
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              ¿Estás pensando en cambiar tu auto de gasolina por uno nuevo? Te interesa esta reunión sobre Autos Híbridos, Híbridos Conectables y Eléctricos.
            </p>
            <div className="h-1.5 w-20 bg-[#16A34A] rounded-full mt-6 mx-auto"></div>
          </Reveal>
        </div>

        <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-[2rem] p-8 md:p-12 shadow-2xl">
          <Reveal type="fade-up">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#16A34A]/20 rounded-xl text-[#4ade80]">
                  <Calendar size={28} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Fecha y Hora</p>
                  <p className="text-lg font-extrabold text-white">Jueves 17 de diciembre • 18:30 hrs</p>
                </div>
              </div>
              <span className="px-4 py-2 rounded-xl bg-[#5B5FC7]/20 border border-[#5B5FC7]/50 text-[#a5a8ff] text-sm font-bold">
                Modalidad en línea • Microsoft Teams
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-6">Temas a tratar:</h3>
            <ul className="space-y-4 mb-10">
              {temas.map((tema, index) => (
                <li key={index} className="flex items-start gap-3 bg-slate-900/50 p-4 rounded-xl border border-slate-700/60">
                  <span className="w-6 h-6 rounded-full bg-[#16A34A] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-slate-200 text-base">{tema}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white font-bold transition-all shadow-lg"
              >
                <span>Ir al Registro</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="https://teams.microsoft.com/meet/2404782088817980?p=BUOv9sif5Dw3zvfwBV"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#5B5FC7] hover:bg-[#464775] text-white font-bold transition-all shadow-lg"
              >
                <span>Entrar a Microsoft Teams</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Registration = () => {
  return (
    <section id="register" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100">

          {/* Columna Izquierda: Formulario de Forms */}
          <div className="w-full lg:w-3/5 p-4 md:p-8 relative min-h-[600px] flex flex-col">
            <Reveal type="fade-right" className="w-full h-full flex-grow flex flex-col">
              <div className="px-4 pt-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                  Registro y Acceso
                </h2>
                <a
                  href="https://forms.cloud.microsoft/r/VGSFrZHVgc"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-bold text-[#6A0032] hover:underline shrink-0"
                >
                  Abrir formulario en nueva pestaña →
                </a>
              </div>
              <div className="flex-grow w-full rounded-xl overflow-hidden border border-slate-200">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://forms.cloud.microsoft/r/VGSFrZHVgc?embed=true"
                  frameBorder="0"
                  marginWidth="0"
                  marginHeight="0"
                  style={{ border: "none", minHeight: "550px", maxHeight: "100vh" }}
                  allowFullScreen
                  title="Formulario de Registro Plática Informativa"
                ></iframe>
              </div>
            </Reveal>
          </div>

          {/* Columna Derecha: Detalles de la Plática y Acceso a Teams */}
          <div className="w-full lg:w-2/5 bg-[#6A0032] text-white p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="relative z-10 flex flex-col h-full">
              <h3 className="text-3xl font-bold mb-6">Detalles de la Reunión</h3>

              <div className="space-y-6 flex-grow">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl shrink-0 backdrop-blur-sm"><Calendar size={24} /></div>
                  <div>
                    <h4 className="font-bold text-base mb-1">Fecha y Hora</h4>
                    <p className="text-slate-200 text-sm">Jueves 17 de diciembre, 2026<br />18:30 hrs (Hora CDMX)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl shrink-0 backdrop-blur-sm"><Users size={24} /></div>
                  <div>
                    <h4 className="font-bold text-base mb-1">Dirigido a</h4>
                    <p className="text-slate-200 text-sm">Comunidad académica de ESIQIE-IPN</p>
                  </div>
                </div>

                {/* Bloque de acceso a Microsoft Teams */}
                <div className="bg-black/25 border border-white/15 rounded-2xl p-5 space-y-3">
                  <h4 className="font-bold text-base flex items-center gap-2">
                    💻 Acceso por Microsoft Teams
                  </h4>
                  <div className="text-sm text-slate-200 space-y-1">
                    <p><span className="font-semibold text-white">ID de reunión:</span> 240 478 208 881 798 0</p>
                    <p><span className="font-semibold text-white">Código de acceso:</span> 9DZ69DC7</p>
                  </div>
                  <a
                    href="https://teams.microsoft.com/meet/2404782088817980?p=BUOv9sif5Dw3zvfwBV"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#5B5FC7] hover:bg-[#464775] text-white font-bold text-sm transition-all shadow-lg"
                  >
                    Unirme a la reunión de Teams
                  </a>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl shrink-0 backdrop-blur-sm"><Mail size={24} /></div>
                  <div>
                    <h4 className="font-bold text-base mb-1">Contacto Organizador</h4>
                    <p className="text-slate-200 text-sm">emaldonadom@ipn.mx<br />WhatsApp: 55 3287 3697</p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 bg-[#8B0042] rounded-2xl p-4 shadow-inner">
                <h4 className="font-bold mb-1 flex items-center gap-2 text-sm">
                  <ShieldCheck size={20} className="text-[#16A34A]" /> Registro Previo
                </h4>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Completa el formulario para confirmar tu asistencia y recibir información de seguimiento del proyecto.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const Evidence = () => {
  return (
    <section id="evidencia" className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#6A0032]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#16A34A]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-[#16A34A] uppercase mb-3">Galería Oficial</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            La Experiencia <span className="text-[#6A0032]">Expo Movilidad IPN</span>
          </h3>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto">
            Un espacio de integración, innovación y transferencia de conocimiento. Así se vivió nuestro evento con la presencia de marcas líderes y la participación de la comunidad politécnica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[250px] gap-4 mb-20">
          
          <Reveal type="fade-right" delay={100} className="md:col-span-1 md:row-span-2 rounded-3xl overflow-hidden relative group border border-slate-700 shadow-2xl">
            <video src="/FOTOS_AUTOS/WhatsApp Video 2026-10-26 at 11.10.16 PM.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"></video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white font-bold">Ford F-150 Platinum</p>
            </div>
          </Reveal>

          <Reveal type="fade-down" delay={200} className="md:col-span-2 md:row-span-1 rounded-3xl overflow-hidden relative group border border-slate-700 shadow-2xl">
            <img src="/FOTOS_AUTOS/WhatsApp Image 2026-10-26 at 11.10.47 PM.jpeg" alt="Mascota IPN y GWM" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white font-bold">La mascota oficial con GWM Vallejo</p>
            </div>
          </Reveal>

          <Reveal type="fade-left" delay={300} className="md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden relative group border border-slate-700 shadow-2xl">
            <video src="/FOTOS_AUTOS/WhatsApp Video 2026-10-26 at 11.09.59 PM.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"></video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white font-bold">Exhibición de marcas</p>
            </div>
          </Reveal>

          <Reveal type="fade-up" delay={400} className="md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden relative group border border-slate-700 shadow-2xl">
            <img src="/FOTOS_AUTOS/WhatsApp Image 2026-10-26 at 11.10.37 PM.jpeg" alt="Mascota IPN y Changan" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </Reveal>

          <Reveal type="fade-up" delay={500} className="md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden relative group border border-slate-700 shadow-2xl">
            <img src="/FOTOS_AUTOS/WhatsApp Image 2026-10-26 at 11.10.19 PM.jpeg" alt="GWM Verde" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </Reveal>

          <Reveal type="fade-left" delay={600} className="md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden relative group border border-slate-700 shadow-2xl">
            <video src="/FOTOS_AUTOS/WhatsApp Video 2026-10-26 at 11.10.09 PM.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"></video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white font-bold">Ford Territory</p>
            </div>
          </Reveal>

        </div>

        {/* SECCIÓN DE REDES SOCIALES */}
        <div className="text-center pt-8 border-t border-slate-800">
          <Reveal type="fade-up">
            <h4 className="text-xl font-bold text-white mb-6">Síguenos en nuestras redes oficiales</h4>
            <div className="flex justify-center gap-6">
                <a href="https://www.facebook.com/share/1G484KtU8h/" target="_blank" rel="noreferrer" className="p-4 bg-slate-800/80 backdrop-blur-md rounded-full text-slate-300 hover:text-white hover:bg-[#1877F2] transition-all duration-300 hover:scale-110 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                      </a>
                    <a href="https://www.instagram.com/eco_circular_esiqie?srtk=ZGtmdWJtd3puaWN5" target="_blank" rel="noreferrer" className="p-4 bg-slate-800/80 backdrop-blur-md rounded-full text-slate-300 hover:text-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] transition-all duration-300 hover:scale-110 shadow-lg">
                       <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        </a>
                     <a href="https://www.youtube.com/@podclasstream2760" target="_blank" rel="noreferrer" className="p-4 bg-slate-800/80 backdrop-blur-md rounded-full text-slate-300 hover:text-white hover:bg-[#FF0000] transition-all duration-300 hover:scale-110 shadow-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                     </a>
               </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};



const Footer = () => (
  <footer className="bg-[#0F172A] pt-24 pb-12 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
        
        <div className="col-span-1 lg:col-span-5">
          <a href="#home" className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6A0032] to-[#8B0042] flex items-center justify-center text-white">
              <Zap size={24} />
            </div>
            <span className="font-bold text-2xl text-white tracking-tight">
              Expo<span className="text-[#16A34A]">Sustentable</span>
            </span>
          </a>
          <p className="text-slate-400 text-base mb-8 leading-relaxed pr-4 max-w-md">
            Impulsando la transición tecnológica hacia un futuro más limpio y eficiente, uniendo a la academia, la industria automotriz y la sociedad.
          </p>
        </div>

        <div className="col-span-1 lg:col-span-3 lg:ml-auto">
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Explorar</h4>
          <ul className="space-y-4">
            {['Inicio', 'Acerca de', 'Programa', 'Vehículos', 'Registro'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-slate-400 hover:text-[#16A34A] transition-colors text-base font-medium">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-1 lg:col-span-4">
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Sede del Evento</h4>
          <ul className="space-y-5 text-base text-slate-400">
            <li className="flex items-start gap-4">
              <MapPin size={20} className="text-[#6A0032] shrink-0 mt-1" />
              <span>Edificio 7 y Laboratorios Pesados de Metalurgia de la ESIQIE, CDMX</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={20} className="text-[#6A0032] shrink-0" />
              <span>+52 (55) 3287 3697</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={20} className="text-[#6A0032] shrink-0" />
              <span>emaldonadom@ipn.mx</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Expo Movilidad Sustentable IPN. Todos los derechos reservados.
        </p>
        <div className="flex gap-6 text-sm font-medium text-slate-500">
          <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Términos Legales</a>
          <a href="#" className="hover:text-white transition-colors">Código de Conducta</a>
        </div>
      </div>
    </div>
  </footer>
);

const CeremoniaPaneles = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-[#6A0032] via-[#4a0023] to-[#0F172A] text-white border-y border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/15 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#16A34A]/20 text-[#4ade80] rounded-xl shrink-0">
              <Car size={32} />
            </div>
            <div>
              <span className="inline-block px-3 py-1 mb-2 text-xs font-bold uppercase tracking-wider bg-[#16A34A] text-white rounded-full">
                Próximo Evento • En Línea
              </span>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                Plática Informativa: Autos Híbridos y Eléctricos
              </h3>
              <p className="mt-2 text-slate-200 max-w-2xl text-sm md:text-base">
                ¿Estás pensando en cambiar tu auto de gasolina por uno nuevo? Dirigido a la comunidad académica de ESIQIE-IPN. Conoce ventajas, comparativas, financiamiento, seguros y ahorros reales.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0 w-full lg:w-auto">
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-200 bg-black/30 px-4 py-2.5 rounded-xl border border-white/10">
              <Calendar className="text-[#4ade80]" size={18} />
              <span>Jueves 17 de Diciembre • 18:30 hrs</span>
            </div>
            <div className="flex flex-wrap gap-2 w-full lg:w-auto justify-center lg:justify-end">
              <a
                href="#register"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#6A0032] font-bold text-sm hover:bg-slate-100 transition-all shadow-md"
              >
                <span>Registrarme</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="https://teams.microsoft.com/meet/2404782088817980?p=BUOv9sif5Dw3zvfwBV"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B5FC7] hover:bg-[#464775] text-white font-bold text-sm transition-all shadow-md"
              >
                <span>Unirme por Teams</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PropuestaCarrusel = () => {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      badge: "Generación Solar",
      title: "50 Módulos Fotovoltaicos Longi de 610W",
      desc: "Potencia total instalada de 30.5 kW montados sobre estructura de estacionamiento a 10°, generando aproximadamente 47,375 kWh de energía limpia al año.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1200"
    },
    {
      badge: "Almacenamiento e Inversores",
      title: "Respaldo de 96.4 kWh con Victron + PylonTech",
      desc: "Integración de 6 baterías PylonTech Fidus Plus (16,076 Wh c/u) y 6 inversores Victron Quattro 48/10000 para operar con estabilidad y respaldo energético.",
      image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&q=80&w=1200"
    },
    {
      badge: "Infraestructura de Carga",
      title: "4 Estaciones de Carga de 11 kW (220V)",
      desc: "Cargadores dedicados con estructura metálica e instalación eléctrica completa para abastecer vehículos eléctricos de la comunidad politécnica.",
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);
  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);

  return (
    <section id="propuesta" className="py-24 bg-[#0F172A] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PRESENTACIÓN EN CONTENIDO DE PROPUESTA (ARRIBA DEL CARRUSEL) */}
        <div className="bg-slate-900/90 border border-slate-700/70 rounded-3xl p-6 md:p-10 shadow-2xl mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#16A34A]/20 rounded-xl text-[#4ade80]">
                <Leaf size={24} />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#4ade80] block">
                  Propuesta Técnica · Vita Energy
                </span>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                  Presentación: Electrolinera IPN
                </h3>
              </div>
            </div>
            <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider bg-[#6A0032] text-white rounded-full">
              Sistema Fotovoltaico + Carga EV
            </span>
          </div>

          <p className="text-slate-300 leading-relaxed mb-8 text-sm md:text-base">
            La propuesta contempla el diseño e instalación de una electrolinera sustentable en el IPN impulsada por energía solar, integrando generación fotovoltaica de alta eficiencia, respaldo en baterías y 4 estaciones de carga para vehículos eléctricos.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700/80">
              <Zap className="text-[#4ade80] mb-2" size={20} />
              <p className="text-2xl font-extrabold text-white">30.5 kW</p>
              <p className="text-xs text-slate-400 mt-1">Potencia total (50 paneles)</p>
            </div>
            <div className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700/80">
              <Leaf className="text-[#4ade80] mb-2" size={20} />
              <p className="text-2xl font-extrabold text-white">47,375 kWh</p>
              <p className="text-xs text-slate-400 mt-1">Generación solar anual</p>
            </div>
            <div className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700/80">
              <BatteryCharging className="text-[#4ade80] mb-2" size={20} />
              <p className="text-2xl font-extrabold text-white">96.4 kWh</p>
              <p className="text-xs text-slate-400 mt-1">6 baterías PylonTech</p>
            </div>
            <div className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700/80">
              <Car className="text-[#4ade80] mb-2" size={20} />
              <p className="text-2xl font-extrabold text-white">4 Cargadores</p>
              <p className="text-xs text-slate-400 mt-1">De 11 kW a 220V</p>
            </div>
          </div>
        </div>

        {/* CARRUSEL INTERACTIVO */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900">
          <div className="relative h-[420px] md:h-[480px] w-full">
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-12">
              <span className="inline-block w-fit px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-[#16A34A] text-white rounded-full">
                {slides[current].badge}
              </span>
              <h4 className="text-2xl md:text-4xl font-extrabold text-white mb-2">
                {slides[current].title}
              </h4>
              <p className="text-slate-200 max-w-2xl text-sm md:text-base">
                {slides[current].desc}
              </p>
            </div>
          </div>

          {/* Botón Anterior */}
          <button
            onClick={prevSlide}
            aria-label="Anterior"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-[#6A0032] text-white backdrop-blur-md transition-all border border-white/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>

          {/* Botón Siguiente */}
          <button
            onClick={nextSlide}
            aria-label="Siguiente"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-[#6A0032] text-white backdrop-blur-md transition-all border border-white/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>

          {/* Indicadores (puntitos) */}
          <div className="absolute bottom-4 right-8 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                aria-label={`Ir a diapositiva ${index + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  current === index ? 'w-8 bg-[#16A34A]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};


export default function App() {
  useEffect(() => {
    document.title = "Expo Movilidad Sustentable IPN 2026 | El futuro es eléctrico";
    document.documentElement.lang = 'es';
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = "Evento oficial del Instituto Politécnico Nacional. Descubre vehículos eléctricos, híbridos, infraestructura de carga y energías renovables. Regístrate gratis.";

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Expo Movilidad Sustentable IPN 2026",
      "startDate": "2026-08-28T10:00-06:00",
      "endDate": "2026-08-29T17:00-06:00",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "eventStatus": "https://schema.org/EventScheduled",
      "location": {
        "@type": "Place",
        "name": "ESIME Zacatenco IPN",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Av. Luis Enrique Erro S/N",
          "addressLocality": "Ciudad de México",
          "postalCode": "07738",
          "addressCountry": "MX"
        }
      },
      "image": [
        "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200"
      ],
      "description": "Exhibición y ciclo de conferencias sobre vehículos eléctricos, infraestructura de carga y tecnologías sostenibles en el Instituto Politécnico Nacional.",
      "offers": {
        "@type": "Offer",
        "url": "https://expo-sustentable.ipn.mx/#register",
        "price": "0",
        "priceCurrency": "MXN",
        "availability": "https://schema.org/InStock"
      },
      "organizer": {
        "@type": "Organization",
        "name": "Instituto Politécnico Nacional",
        "url": "https://www.ipn.mx"
      }
    });
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script);
    }
  }, []);

  return (
    <div className="font-sans text-slate-900 bg-[#F8FAFC] antialiased selection:bg-[#6A0032] selection:text-white scroll-smooth flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <CeremoniaPaneles />
        <About />
        <PropuestaCarrusel />
        <Fleet />
        <Program />
        <Registration />
        <Evidence/>
             {/* borramos aqui <FAQs />   <-- Así queda oculta la sección de preguntas */}
        <Sponsors/>
      </main>
      <Footer />
    </div>
  );
}
