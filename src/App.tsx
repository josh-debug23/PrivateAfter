import React, { useState, useEffect } from "react";
import {
  Play,
  Pause,
  MapPin,
  Calendar,
  Clock,
  Music,
  CheckCircle,
  Beer,
  Utensils,
  Sun,
  Users,
  Ticket,
  AlertCircle,
  Headphones,
} from "lucide-react";

const ElectronicPartyInvite = () => {
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // 1. AUTO-CARGA DE ESTILOS (Corrección para CodeSandbox)
  useEffect(() => {
    // Esto asegura que el diseño se vea bien aunque no tengas Tailwind instalado
    const existingScript = document.querySelector('script[src*="tailwindcss"]');
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://cdn.tailwindcss.com";
      document.head.appendChild(script);
    }
  }, []);

  // Configuración de la fecha: Domingo 14 de Diciembre a las 7:00 AM
  useEffect(() => {
    // Modificación para asegurar que el año sea futuro si Diciembre ya pasó en la fecha actual de la simulación
    const today = new Date();
    let targetYear = today.getFullYear();
    const targetDate = new Date(`${targetYear}-12-14T07:00:00`);

    // Si la fecha objetivo ya pasó, asume el próximo año
    if (targetDate < today) {
      targetYear++;
      targetDate.setFullYear(targetYear);
    }

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    setEntered(true);
    // isPlaying se mantiene en true inicialmente para la sensación de música
    // En una app real, aquí se iniciaría la reproducción de audio
    setIsPlaying(true);
  };

  const handleRSVP = () => {
    // Redirección a WhatsApp para confirmar
    // Nota: El número y mensaje son ficticios/ejemplos.
    window.open(
      "https://wa.me/573102226719?text=¡Hola! Quiero asegurar mi cupo para el Private After Pool Party 🌴 antes del 6 de Dic.",
      "_blank"
    );
  };

  const handleSpotify = () => {
    // URL de ejemplo de playlist colaborativa
    window.open(
      "https://open.spotify.com/playlist/2AOFXWPBJupPV7fJJ0FauC?si=68de71a2acf04557&pt=32ca2fb3666db230b10846729e1e7b7d",
      "_blank"
    );
  };

  const handleMap = () => {
    // URL de mapa de ejemplo para la ubicación
    window.open("https://maps.app.goo.gl/QRJaWEt14iKTEsxM7", "_blank");
  };

  if (!entered) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
        {/* Intro Screen Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-black to-black animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl animate-bounce duration-[3000ms]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-bounce duration-[5000ms]"></div>

        <div className="z-10 text-center space-y-8 backdrop-blur-sm bg-black/30 p-8 rounded-2xl border border-white/10 shadow-2xl max-w-sm w-full">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500 blur-lg opacity-50 animate-pulse"></div>
              <Music className="w-16 h-16 text-white relative z-10" />
            </div>
          </div>

          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 tracking-tighter uppercase leading-none">
            Private
            <br />
            After
            <br />
            Pool Party
          </h1>

          <div className="flex flex-col gap-2">
            <p className="text-gray-400 text-xs tracking-widest uppercase">
              Cupos Limitados
            </p>
            <p className="text-red-400 text-xs font-bold uppercase animate-pulse">
              Reservas hasta el 6 Dic
            </p>
          </div>

          <button
            onClick={handleEnter}
            className="group relative w-full px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/20 rounded-full transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 w-0 bg-gradient-to-r from-cyan-600 to-purple-600 transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
            <span className="relative flex items-center justify-center gap-2 text-white font-bold tracking-widest uppercase text-sm">
              <Play className="w-4 h-4 fill-current" />
              Ingresar
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-cyan-500 selection:text-black pb-24">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div
            className={`w-2 h-2 rounded-full ${
              isPlaying ? "bg-green-500 animate-pulse" : "bg-red-500"
            }`}
          ></div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
            KIDS Extended mix • FEZZO
          </span>
        </div>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 rounded-full hover:bg-white/10 transition"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5" />
          )}
        </button>
      </div>

      <main className="max-w-md mx-auto p-4 space-y-6">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl border border-white/10 group">
          {/* Imagen de fondo sugerida: gente en piscina ambiente chill */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576666578036-7c9eb87d5598?q=80&w=1740&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex gap-2 mb-3">
              <div className="inline-block px-3 py-1 bg-cyan-500/20 backdrop-blur-md border border-cyan-500/30 rounded-full text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
                Domingo 14 Dic
              </div>
              <div className="inline-block px-3 py-1 bg-purple-500/20 backdrop-blur-md border border-purple-500/30 rounded-full text-purple-300 text-[10px] font-bold uppercase tracking-wider">
                7AM - 8PM
              </div>
            </div>

            <h2 className="text-4xl font-black text-white mb-2 leading-none">
              PRIVATE
              <br />
              AFTER
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                POOL PARTY
              </span>
            </h2>
            <p className="text-gray-300 text-xs font-light mt-2 flex items-center gap-2">
              <Headphones size={14} /> House Music & Bajos Envolventes
            </p>
          </div>
        </div>

        {/* Countdown */}
        <div className="grid grid-cols-4 gap-2 text-center py-2">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div
              key={unit}
              className="bg-white/5 rounded-lg p-2 border border-white/5"
            >
              <div className="text-xl font-bold font-mono text-cyan-400">
                {value.toString().padStart(2, "0")}
              </div>{" "}
              {/* Añadir padding a 2 dígitos */}
              <div className="text-[10px] text-gray-500 uppercase">{unit}</div>
            </div>
          ))}
        </div>

        {/* Warning Card - Deadline */}
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-red-400 font-bold text-sm">
              ¡Atención! Fecha Límite
            </h4>
            <p className="text-xs text-red-200/70 mt-1">
              Para garantizar la logística exclusiva, solo se reciben pagos y
              reservas hasta el{" "}
              <span className="font-bold text-white">6 de Diciembre</span>.
            </p>
          </div>
        </div>

        {/* Details Cards */}
        <div className="space-y-4">
          {/* Ticket Info */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Ticket className="w-24 h-24 rotate-12" />
            </div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              Acceso Exclusivo
            </h3>
            <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-4">
              <div>
                <p className="text-gray-400 text-xs uppercase">Cover</p>
                <p className="text-3xl font-bold text-white">
                  $80.000{" "}
                  <span className="text-sm font-normal text-gray-500">COP</span>
                </p>
              </div>
              <div className="bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded font-mono border border-purple-500/30">
                Cupos Limitados
              </div>
            </div>
            <p className="text-gray-400 text-sm italic">
              "Ven a disfrutar con amigos de un buen parche con buena musica."
            </p>
          </div>

          {/* Includes */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              Tu entrada incluye:
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="bg-orange-500/20 p-2 rounded-full text-orange-400">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Morning Fuel</p>
                  <p className="text-xs text-gray-400">
                    Pequeño desayuno para iniciar.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-pink-500/20 p-2 rounded-full text-pink-400">
                  <Beer className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">
                    Open Bar Select
                  </p>
                  <p className="text-xs text-gray-400">
                    Bebidas con y sin alcohol. Jugos naturales.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-red-500/20 p-2 rounded-full text-red-400">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">BBQ Lunch</p>
                  <p className="text-xs text-gray-400">
                    Asadadito al mediodía.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-blue-500/20 p-2 rounded-full text-blue-400">
                  <div className="w-4 h-4 flex items-center justify-center font-bold text-[10px]">
                    🩳
                  </div>
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Dress Code</p>
                  <p className="text-xs text-gray-400">
                    Ropa de baño obligatoria (Listos para Piscina).
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Spotify Collaborative Section */}
          <div className="bg-green-900/20 p-6 rounded-2xl border border-green-500/20 text-center">
            <div className="flex justify-center mb-2">
              <Music className="text-green-500 w-8 h-8" />
            </div>
            <h3 className="text-green-400 font-bold text-lg mb-1">
              Que cancion te gusta?
            </h3>
            <p className="text-gray-400 text-xs mb-4">
              Agrega tus tracks favoritos a nuestra playlist colaborativa
              oficial. Queremos escuchar lo que te mueve.
            </p>
            <button
              onClick={handleSpotify}
              className="w-full py-3 bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <span className="text-sm">AGREGAR CANCIONES</span>
            </button>
          </div>

          {/* Location Teaser */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/20 p-2 rounded-full text-blue-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Secret Location</p>
                <p className="text-xs text-gray-400">
                  Cabaña Privada con Piscina
                </p>
              </div>
            </div>
            <button
              onClick={handleMap}
              className="text-[10px] bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded transition uppercase tracking-wider"
            >
              Ver Mapa
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-2 pb-8">
          <button
            onClick={handleRSVP}
            className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-purple-900/20 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            <span>CONFIRMAR CUPO</span>
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px]">
              WhatsApp
            </span>
          </button>
          <p className="text-center text-gray-500 text-[10px] mt-4 uppercase tracking-widest">
            Nos reservamos el derecho de admisión Queremos el mejor parche y
            disfrutar sin problemas
          </p>
        </div>
      </main>
    </div>
  );
};

export default ElectronicPartyInvite;
