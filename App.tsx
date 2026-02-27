
import React, { useEffect, useState } from 'react';

// Components
const ActionButton: React.FC<{ 
  icon: string; 
  label: string; 
  href: string; 
  colorClass?: string 
}> = ({ icon, label, href, colorClass = "text-white" }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="glass flex flex-col items-center justify-center p-4 rounded-2xl active-scale transition-all duration-300 hover:bg-white/20 group"
  >
    <i className={`${icon} text-2xl mb-2 group-hover:scale-110 transition-transform ${colorClass}`}></i>
    <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">{label}</span>
  </a>
);

const App: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSaveContact = () => {
    // Basic simulation of vCard generation/download
    const vcard = "BEGIN:VCARD\nVERSION:3.0\nFN:Alessandra Gold\nORG:Elite Brow Studio\nTITLE:Designer de Sobrancelhas de Alto Padrão\nTEL;TYPE=CELL:5511999999999\nEMAIL:contato@alessandrabrows.com.br\nURL:https://alessandrabrows.com.br\nEND:VCARD";
    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Alessandra_Gold.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'} animate-fade-in`}>
      <div className="glass rounded-[40px] p-8 shadow-2xl overflow-hidden relative">
        
        {/* Top Header / Profile */}
        <div className="flex flex-col items-center mb-8 animate-slide-up">
          <div className="relative mb-4">
            <div className="w-28 h-28 rounded-full border-2 border-gold p-1 shadow-lg shadow-gold/20">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop" 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute bottom-1 right-1 bg-gold w-6 h-6 rounded-full border-2 border-premiumBlack flex items-center justify-center">
              <i className="fas fa-check text-[10px] text-black"></i>
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Alessandra Gold</h1>
          <h2 className="text-gold text-sm font-semibold uppercase tracking-[0.2em] mb-4">Designer de Sobrancelhas</h2>
          <p className="text-center text-white/70 text-sm font-light leading-relaxed max-w-[250px]">
            Realçando a beleza do seu olhar com técnica e exclusividade.
          </p>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6 animate-slide-up delay-100">
          <ActionButton 
            icon="fab fa-whatsapp" 
            label="WhatsApp" 
            href="https://wa.me/5511999999999" 
            colorClass="text-green-400"
          />
          <ActionButton 
            icon="fas fa-location-dot" 
            label="Localização" 
            href="https://goo.gl/maps/placeholder" 
            colorClass="text-red-400"
          />
          <ActionButton 
            icon="fas fa-envelope" 
            label="E-mail" 
            href="mailto:contato@alessandrabrows.com" 
          />
          <ActionButton 
            icon="fas fa-globe" 
            label="Portfólio" 
            href="https://alessandrabrows.com" 
          />
        </div>

        {/* Highlight Button */}
        <button 
          onClick={handleSaveContact}
          className="w-full bg-gold hover:bg-[#c2a032] text-black font-bold py-4 rounded-2xl mb-8 transition-all duration-300 active-scale flex items-center justify-center gap-3 shadow-xl shadow-gold/10 animate-slide-up delay-200"
        >
          <i className="fas fa-user-plus"></i>
          <span className="tracking-widest uppercase text-sm">Salvar na Agenda</span>
        </button>

        {/* Featured Service Card - Promoção da Semana - UPDATED PHOTO & PROPORTIONS */}
        <div className="glass bg-white/5 border border-white/10 rounded-3xl p-5 mb-10 animate-slide-up delay-300">
          <div className="flex items-center gap-2 mb-4">
             <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
             <h3 className="text-gold text-[10px] font-bold uppercase tracking-[0.2em]">Promoção da Semana</h3>
          </div>
          
          <div className="flex gap-4 items-center">
            <div className="w-24 h-24 flex-shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full rounded-2xl object-cover border border-white/20 shadow-lg"
                alt="Designer com pinças"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=500&auto=format&fit=crop";
                }}
              />
            </div>
            <div className="flex flex-col flex-1">
              <h4 className="text-white font-semibold text-sm mb-1 leading-tight">Design + Henna Premium</h4>
              <p className="text-white/50 text-[10px] mb-3 leading-relaxed">Pinceladas precisas para um olhar marcante e natural.</p>
              <button className="w-fit text-gold text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                Agendar Agora <i className="fas fa-arrow-right text-[8px]"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center animate-slide-up delay-400">
          <div className="flex gap-8 mb-6">
            <a href="#" className="text-white/40 hover:text-gold transition-all duration-300 text-xl hover:scale-125"><i className="fab fa-instagram"></i></a>
            <a href="#" className="text-white/40 hover:text-gold transition-all duration-300 text-xl hover:scale-125"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className="text-white/40 hover:text-gold transition-all duration-300 text-xl hover:scale-125"><i className="fab fa-facebook-f"></i></a>
          </div>
          <span className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-light">
            © 2024 Alessandra Gold Studio
          </span>
        </div>

      </div>
    </div>
  );
};

export default App;
