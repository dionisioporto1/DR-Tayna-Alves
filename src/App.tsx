/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Instagram, MapPin, Phone, Star, MessageCircle, Send, CheckCircle2, Menu, X, Sparkles, Smile, Droplets, Heart } from 'lucide-react';

const reviews = [
  {
    name: "Juliana Souza",
    text: "Fiz o procedimento de PRF há cerca de 3 meses e esperei para ver o resultado… simplesmente amei! 😍 O efeito ficou incrível! Super indico a Dra. Tayna — excelente profissional. Com certeza farei novamente!",
    stars: 5,
    date: "4 meses atrás"
  },
  {
    name: "Thais Alves",
    text: "Excelente profissional. Super humana, atenciosa, preocupada em como estamos nos sentindo durante o procedimento, caprichosa… Recomendo de olhos fechados.",
    stars: 5,
    date: "um ano atrás"
  },
  {
    name: "Paula C F Costa",
    text: "Realizei botox e preenchimento labial, fiquei muito satisfeita com os resultados, e a profissional é excelente, atenciosa e muito cuidadosa, super indico o trabalho dela.",
    stars: 5,
    date: "8 meses atrás"
  },
  {
    name: "Tami Murakami",
    text: "Amei o atendimento da Dra Tayná Alves, ela super profissional e muita querida! Me avaliou e orientou com bom senso as minhas necessidades! Amei meu preenchimento labial 👄🩷 aumentou minha confiança e autoestima ✨🙌",
    stars: 5,
    date: "11 meses atrás"
  }
];

const services = [
  {
    title: "Odontologia Clínica",
    description: "Tratamentos preventivos e restauradores para manter sua saúde bucal em dia.",
    icon: <Smile className="w-8 h-8 text-[#8B735B]" />
  },
  {
    title: "Botox",
    description: "Aplicação de toxina botulínica para suavizar linhas de expressão e tratamentos terapêuticos.",
    icon: <Sparkles className="w-8 h-8 text-[#8B735B]" />
  },
  {
    title: "Harmonização Facial",
    description: "Procedimentos estéticos para realçar sua beleza natural e equilíbrio facial.",
    icon: <Heart className="w-8 h-8 text-[#8B735B]" />
  },
  {
    title: "Preenchimento Labial",
    description: "Volume e contorno para lábios mais definidos e harmônicos.",
    icon: <Droplets className="w-8 h-8 text-[#8B735B]" />
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', phone: '', service: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormState({ name: '', phone: '', service: '' });
  };

  const whatsappLink = "https://wa.me/5541998040023";
  const instagramLink = "https://www.instagram.com/dra.thaynaa/";

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-[#E6D5C3]">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-xl border-b border-[#F0E6DB]/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between h-24 items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-serif italic tracking-widest text-[#8B735B]">Dra. Tayná Alves</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-12 items-center">
              <a href="#inicio" className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-[#8B735B] transition-colors">Início</a>
              <a href="#servicos" className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-[#8B735B] transition-colors">Serviços</a>
              <a href="#avaliacoes" className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-[#8B735B] transition-colors">Avaliações</a>
              <a href="#contato" className="bg-[#1A1A1A] text-white px-8 py-3 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#8B735B] transition-all shadow-lg">Agendar</a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-[#8B735B]">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
            <div 
              className="md:hidden bg-white border-b border-[#F0E6DB] absolute w-full"
            >
              <div className="px-6 pt-4 pb-10 space-y-6">
                <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="block text-xs uppercase tracking-[0.2em] font-medium">Início</a>
                <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="block text-xs uppercase tracking-[0.2em] font-medium">Serviços</a>
                <a href="#avaliacoes" onClick={() => setIsMenuOpen(false)} className="block text-xs uppercase tracking-[0.2em] font-medium">Avaliações</a>
                <a href="#contato" onClick={() => setIsMenuOpen(false)} className="block bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-center text-xs uppercase tracking-[0.2em] font-bold">Agendar</a>
              </div>
            </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 px-6 overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-[50vw] h-full bg-[#FAF7F4] -z-10 hidden lg:block" />
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>

            <span className="text-[11px] uppercase tracking-[0.4em] text-[#8B735B] font-bold mb-6 block">Curitiba • PR</span>
            <h1 className="text-6xl lg:text-8xl font-serif leading-[1.1] mb-8">
              Sua melhor <br />
              <span className="italic text-[#8B735B] font-light">versão</span> começa aqui.
            </h1>
            <p className="text-xl text-[#555] mb-12 max-w-lg leading-relaxed font-light">
              Especialista em Odontologia e Harmonização Facial, unindo ciência e arte para resultados naturais e sofisticados.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a 
                href="#contato" 
                className="bg-[#1A1A1A] text-white px-10 py-5 rounded-full text-center text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#8B735B] transition-all shadow-2xl flex items-center justify-center gap-3"
              >
                Agendar Avaliação
              </a>
              <a 
                href={instagramLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="border border-[#1A1A1A]/10 text-[#1A1A1A] px-10 py-5 rounded-full text-center text-xs uppercase tracking-[0.2em] font-bold hover:bg-white transition-all flex items-center justify-center gap-3"
              >
                <Instagram size={18} /> Instagram
              </a>
            </div>
          </div>
          
          <div>

            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] relative">
              <img 
                src="/dra-tayna.png" 
                alt="Dra. Tayná Alves" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/dentist/800/1000";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Stats */}
            <div>

              <div className="flex items-center gap-5">
                <div className="bg-[#FAF7F4] p-4 rounded-2xl">
                  <Star className="text-[#8B735B]" fill="#8B735B" size={28} />
                </div>
                <div>
                  <p className="text-3xl font-serif">4.9</p>
                  <p className="text-[10px] text-[#999] uppercase tracking-[0.2em] font-bold">Google Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-32 lg:py-48 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-20 items-start">
            <div className="lg:sticky lg:top-40">
              <span className="text-[11px] uppercase tracking-[0.4em] text-[#8B735B] font-bold mb-6 block">Excelência</span>
              <h2 className="text-5xl font-serif mb-8 leading-tight">Nossas <br /><span className="italic font-light">Especialidades</span></h2>
              <p className="text-[#666] leading-relaxed font-light mb-10">
                Cada procedimento é planejado meticulosamente para respeitar a anatomia e os desejos de cada paciente, garantindo harmonia e segurança.
              </p>
              <div className="h-px w-20 bg-[#8B735B]/30" />
            </div>
            
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-10">
              {services.map((service, index) => (
                <div 
                  className="group p-10 rounded-[2.5rem] bg-[#FAF7F4] hover:bg-[#8B735B] transition-all duration-500"
                >
                  <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    {service.icon}
                  </div>
                  <h4 className="text-2xl font-serif mb-6 group-hover:text-white transition-colors">{service.title}</h4>
                  <p className="text-[#666] text-sm leading-relaxed font-light group-hover:text-white/80 transition-colors">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avaliacoes" className="py-32 bg-[#1A1A1A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.4em] text-[#8B735B] font-bold mb-6 block">Depoimentos</span>
              <h3 className="text-5xl font-serif">A confiança de <br /><span className="italic font-light text-[#8B735B]">nossos pacientes</span></h3>
            </div>
            <div className="flex items-center gap-3 text-[#8B735B]">
              {[...Array(5)].map((_, i) => <Star key={i} fill="#8B735B" size={24} />)}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {reviews.map((review, index) => (
              <div 
                className="bg-white/5 p-12 rounded-[3rem] border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-500"
              >
                <p className="text-xl font-serif italic mb-10 leading-relaxed text-white/90">"{review.text}"</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-8">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-bold">{review.name}</span>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section id="contato" className="py-32 lg:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#FAF7F4] rounded-[4rem] overflow-hidden grid lg:grid-cols-2 shadow-sm border border-[#F0E6DB]/50">
            <div className="p-12 lg:p-24 flex flex-col justify-center">
              <span className="text-[11px] uppercase tracking-[0.4em] text-[#8B735B] font-bold mb-8 block">Contato</span>
              <h3 className="text-5xl font-serif mb-10 leading-tight">Inicie sua <br /><span className="italic font-light">transformação</span>.</h3>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <MapPin className="text-[#8B735B] mt-1" size={24} />
                  <div>
                    <p className="text-[11px] uppercase tracking-widest font-bold mb-2">Localização</p>
                    <p className="text-[#666] font-light">Av. Mal. Mascarenhas de Moraes, 2251<br />Atuba, Curitiba - PR</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <Phone className="text-[#8B735B] mt-1" size={24} />
                  <div>
                    <p className="text-[11px] uppercase tracking-widest font-bold mb-2">WhatsApp</p>
                    <p className="text-[#666] font-light">(41) 99804-0023</p>
                  </div>
                </div>

                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-10 py-5 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#8B735B] transition-all shadow-xl"
                >
                  <MessageCircle size={18} /> Falar no WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-white p-12 lg:p-24 border-l border-[#F0E6DB]/50">
              {isSubmitted ? (
                <div 
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="bg-[#FDF5ED] text-[#8B735B] w-24 h-24 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 size={40} />
                  </div>
                  <h4 className="text-3xl font-serif mb-4">Solicitação Enviada</h4>
                  <p className="text-[#666] font-light">Entraremos em contato em breve para agendar seu horário.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid gap-8">
                    <div className="relative">
                      <input 
                        required
                        type="text" 
                        className="w-full bg-transparent border-b border-[#F0E6DB] py-4 focus:outline-none focus:border-[#8B735B] transition-all peer placeholder-transparent"
                        placeholder="Nome"
                        id="name"
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                      />
                      <label htmlFor="name" className="absolute left-0 -top-3.5 text-[10px] uppercase tracking-widest text-[#999] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-[10px]">Nome Completo</label>
                    </div>
                    
                    <div className="relative">
                      <input 
                        required
                        type="tel" 
                        className="w-full bg-transparent border-b border-[#F0E6DB] py-4 focus:outline-none focus:border-[#8B735B] transition-all peer placeholder-transparent"
                        placeholder="WhatsApp"
                        id="phone"
                        value={formState.phone}
                        onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      />
                      <label htmlFor="phone" className="absolute left-0 -top-3.5 text-[10px] uppercase tracking-widest text-[#999] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-[10px]">WhatsApp</label>
                    </div>

                    <div className="relative">
                      <select 
                        required
                        className="w-full bg-transparent border-b border-[#F0E6DB] py-4 focus:outline-none focus:border-[#8B735B] transition-all appearance-none text-[#555]"
                        value={formState.service}
                        onChange={(e) => setFormState({...formState, service: e.target.value})}
                      >
                        <option value="">Selecione o Procedimento</option>
                        <option value="dentista">Odontologia Geral</option>
                        <option value="botox">Botox</option>
                        <option value="harmonizacao">Harmonização Facial</option>
                        <option value="outro">Outros</option>
                      </select>
                    </div>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-[#8B735B] text-white py-6 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#1A1A1A] transition-all flex items-center justify-center gap-3 mt-10 shadow-lg"
                  >
                    <Send size={16} /> Enviar Mensagem
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-white border-t border-[#F0E6DB]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 items-center">
            <div className="text-center md:text-left">
              <span className="text-2xl font-serif italic text-[#8B735B]">Dra. Tayná Alves</span>
              <p className="text-[10px] text-[#999] mt-4 uppercase tracking-[0.2em] font-bold">© 2024 • Curitiba - PR</p>
            </div>
            
            <div className="flex justify-center gap-10">
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="text-[#1A1A1A] hover:text-[#8B735B] transition-all hover:-translate-y-1">
                <Instagram size={24} />
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-[#1A1A1A] hover:text-[#8B735B] transition-all hover:-translate-y-1">
                <MessageCircle size={24} />
              </a>
            </div>

            <div className="text-center md:text-right">
              <p className="text-[10px] text-[#999] uppercase tracking-[0.2em] font-bold">CRO/PR: 30023</p>
              <p className="text-[10px] text-[#999] mt-2 uppercase tracking-[0.2em] font-light">Desenvolvido com excelência</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
