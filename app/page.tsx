"use client";

import { useState } from "react";
import { Menu, X, MapPin, Phone, Mail, Clock, Coffee, ChevronDown } from "lucide-react";

const menuItems = {
  cafes: [
    { name: "Bica", desc: "Espresso tradicional português", price: "0,90€" },
    { name: "Galão", desc: "Café com leite espumado", price: "1,40€" },
    { name: "Mazagran", desc: "Café frio com limão", price: "1,60€" },
    { name: "Carioca", desc: "Café suave e aromático", price: "0,80€" },
  ],
  petiscos: [
    { name: "Tosta Mista", desc: "Pão artesanal, fiambre e queijo", price: "3,50€" },
    { name: "Pastel de Nata", desc: "Receita tradicional, assado na hora", price: "1,20€" },
    { name: "Bifanas", desc: "Carne de porco temperada, pão crocante", price: "4,50€" },
    { name: "Queijo da Serra", desc: "Acompanhado de mel e nozes", price: "7,00€" },
  ],
  bebidas: [
    { name: "Sumo de Laranja", desc: "Natural, espremido na hora", price: "2,50€" },
    { name: "Água das Pedras", desc: "Com ou sem gás", price: "1,20€" },
    { name: "Cerveja Sagres", desc: "Imperial ou garrafa", price: "1,80€" },
    { name: "Vinho da Casa", desc: "Branco ou tinto, região do Tejo", price: "2,00€" },
  ],
};

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"cafes" | "petiscos" | "bebidas">("cafes");

  return (
    <div className="min-h-screen font-sans bg-[#FEF3C7] text-[#78350F]">

      {/* Navbar */}
      <nav className="fixed top-4 left-4 right-4 z-50 bg-[#92400E]/95 backdrop-blur-sm rounded-2xl shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="font-display text-lg font-bold text-[#FEF3C7] tracking-widest uppercase">
            Café Lisboa
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-[#FEF3C7]/90 text-sm font-medium tracking-wide">
            <a href="#menu" className="hover:text-[#FEF3C7] transition-colors duration-200 cursor-pointer">Menu</a>
            <a href="#sobre" className="hover:text-[#FEF3C7] transition-colors duration-200 cursor-pointer">Sobre Nós</a>
            <a href="#contacto" className="hover:text-[#FEF3C7] transition-colors duration-200 cursor-pointer">Contacto</a>
            <a href="#contacto" className="bg-[#FEF3C7] text-[#78350F] px-5 py-2 rounded-full text-sm font-semibold hover:bg-amber-100 transition-colors duration-200 cursor-pointer">
              Reservar
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#FEF3C7] cursor-pointer p-1"
            onClick={() => setNavOpen(!navOpen)}
            aria-label={navOpen ? "Fechar menu" : "Abrir menu"}
          >
            {navOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {navOpen && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-4 text-[#FEF3C7]/90 text-sm font-medium">
            <a href="#menu" onClick={() => setNavOpen(false)} className="cursor-pointer hover:text-[#FEF3C7] transition-colors duration-200">Menu</a>
            <a href="#sobre" onClick={() => setNavOpen(false)} className="cursor-pointer hover:text-[#FEF3C7] transition-colors duration-200">Sobre Nós</a>
            <a href="#contacto" onClick={() => setNavOpen(false)} className="cursor-pointer hover:text-[#FEF3C7] transition-colors duration-200">Contacto</a>
            <a href="#contacto" onClick={() => setNavOpen(false)} className="bg-[#FEF3C7] text-[#78350F] px-5 py-2 rounded-full text-sm font-semibold text-center cursor-pointer hover:bg-amber-100 transition-colors duration-200">
              Reservar Mesa
            </a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#92400E] via-[#78350F] to-[#451a03]" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FEF3C7' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-[#FEF3C7]/40" />
            <Coffee size={20} className="text-[#FEF3C7]/70" />
            <div className="h-px w-16 bg-[#FEF3C7]/40" />
          </div>

          <p className="text-[#FEF3C7]/70 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Chiado · Lisboa · Desde 1924
          </p>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-[#FEF3C7] leading-tight mb-6">
            Café Lisboa
          </h1>

          <p className="text-[#FEF3C7]/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Um lugar onde o tempo abranda, o café é perfeito e cada visita se torna memória.
            No coração do Chiado, desde há cem anos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="bg-[#FEF3C7] text-[#78350F] px-8 py-4 rounded-full font-semibold text-base hover:bg-amber-100 transition-colors duration-200 cursor-pointer"
            >
              Ver Menu
            </a>
            <a
              href="#contacto"
              className="border-2 border-[#FEF3C7]/50 text-[#FEF3C7] px-8 py-4 rounded-full font-semibold text-base hover:border-[#FEF3C7] hover:bg-[#FEF3C7]/10 transition-all duration-200 cursor-pointer"
            >
              Reservar Mesa
            </a>
          </div>

          <a href="#menu" className="mt-16 flex flex-col items-center gap-2 text-[#FEF3C7]/50 text-xs tracking-widest uppercase cursor-pointer hover:text-[#FEF3C7]/80 transition-colors duration-200">
            <span>Explorar</span>
            <ChevronDown size={16} className="animate-bounce" />
          </a>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#B45309] text-sm tracking-[0.3em] uppercase font-medium mb-3">O que servimos</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#78350F] mb-4">A Nossa Carta</h2>
            <p className="text-[#92400E]/70 max-w-xl mx-auto leading-relaxed">
              Ingredientes frescos, receitas tradicionais e o melhor café de Lisboa — servido com o calor de sempre.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {(["cafes", "petiscos", "bebidas"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full text-sm font-semibold capitalize tracking-wide transition-all duration-200 cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#92400E] text-[#FEF3C7] shadow-md"
                    : "bg-[#92400E]/10 text-[#92400E] hover:bg-[#92400E]/20"
                }`}
              >
                {tab === "cafes" ? "Cafés" : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Menu grid */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {menuItems[activeTab].map((item) => (
              <div
                key={item.name}
                className="bg-white/60 border border-[#92400E]/10 rounded-2xl p-6 flex justify-between items-start gap-4 hover:bg-white/80 transition-colors duration-200"
              >
                <div>
                  <h3 className="font-display text-lg text-[#78350F] mb-1">{item.name}</h3>
                  <p className="text-[#92400E]/70 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <span className="text-[#B45309] font-bold text-base whitespace-nowrap">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-[#92400E]/15" />
      </div>

      {/* Sobre Nós */}
      <section id="sobre" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[#B45309] text-sm tracking-[0.3em] uppercase font-medium mb-3">A nossa história</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#78350F] mb-6 leading-tight">
              Cem Anos<br />de Lisboa
            </h2>
            <p className="text-[#92400E]/80 leading-relaxed mb-5">
              Fundado em 1924 por Manuel Ferreira, o Café Lisboa nasceu como ponto de encontro de escritores, artistas e intelectuais que faziam do Chiado o seu palco. A tradição mantém-se — as paredes guardam conversas que moldaram uma cidade.
            </p>
            <p className="text-[#92400E]/80 leading-relaxed mb-8">
              Hoje, com três gerações de família à frente, continuamos a servir o mesmo café que fez Lisboa parar, nas mesmas chávenas que viram um século passar. Bem-vindo a casa.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: "Anos de história", value: "100+" },
                { label: "Receitas originais", value: "47" },
                { label: "Chávenas por dia", value: "500+" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl text-[#92400E] mb-1">{stat.value}</p>
                  <p className="text-[#92400E]/60 text-xs leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#92400E] to-[#451a03] rounded-3xl p-10 text-center shadow-2xl">
              <Coffee size={48} className="text-[#FEF3C7]/80 mx-auto mb-6" />
              <blockquote className="font-display text-xl text-[#FEF3C7] leading-relaxed italic mb-6">
                &ldquo;O melhor café é aquele que se bebe devagar, sem pressa — e em boa companhia.&rdquo;
              </blockquote>
              <p className="text-[#FEF3C7]/60 text-sm">— Manuel Ferreira, 1924</p>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#FEF3C7] border border-[#92400E]/20 rounded-2xl p-4 shadow-lg">
              <div className="flex items-center gap-2 text-[#78350F]">
                <Clock size={16} className="text-[#B45309]" />
                <span className="text-sm font-semibold">Aberto todos os dias</span>
              </div>
              <p className="text-[#92400E]/70 text-xs mt-1">07h30 – 22h00</p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-[#92400E]/15" />
      </div>

      {/* Contacto */}
      <section id="contacto" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#B45309] text-sm tracking-[0.3em] uppercase font-medium mb-3">Venha visitar-nos</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#78350F] mb-4">Onde Estamos</h2>
            <p className="text-[#92400E]/70 max-w-xl mx-auto leading-relaxed">
              No coração do Chiado, a dois passos do Largo do Camões. Venha de metro ou a pé — vale sempre a pena.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: <MapPin size={22} />,
                title: "Morada",
                lines: ["Rua Garrett, 42", "1200-205 Lisboa"],
              },
              {
                icon: <Phone size={22} />,
                title: "Telefone",
                lines: ["+351 21 342 1924", "Reservas e informações"],
              },
              {
                icon: <Mail size={22} />,
                title: "Email",
                lines: ["geral@cafelisboa.pt", "Respondemos em 24h"],
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white/60 border border-[#92400E]/10 rounded-2xl p-8 text-center hover:bg-white/80 transition-colors duration-200"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#92400E]/10 rounded-full mb-4 text-[#92400E]">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg text-[#78350F] mb-3">{item.title}</h3>
                {item.lines.map((line, i) => (
                  <p key={i} className={`${i === 0 ? "text-[#78350F] font-medium" : "text-[#92400E]/60 text-sm"} leading-relaxed`}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Hours */}
          <div className="bg-[#92400E] rounded-3xl p-8 md:p-12 text-center">
            <Clock size={32} className="text-[#FEF3C7]/70 mx-auto mb-4" />
            <h3 className="font-display text-2xl text-[#FEF3C7] mb-6">Horário de Funcionamento</h3>
            <div className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              {[
                { dias: "Segunda – Sexta", horas: "07h30 – 22h00" },
                { dias: "Sábado", horas: "08h00 – 23h00" },
                { dias: "Domingo", horas: "09h00 – 20h00" },
              ].map((h) => (
                <div key={h.dias}>
                  <p className="text-[#FEF3C7]/60 text-xs tracking-wide uppercase mb-1">{h.dias}</p>
                  <p className="text-[#FEF3C7] font-semibold text-lg">{h.horas}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#451a03] text-[#FEF3C7]/60 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="font-display text-[#FEF3C7]/80 tracking-widest uppercase text-base">Café Lisboa</p>
          <p>© 1924 – {new Date().getFullYear()} Café Lisboa. Todos os direitos reservados.</p>
          <p>Feito com amor em Lisboa</p>
        </div>
      </footer>
    </div>
  );
}
