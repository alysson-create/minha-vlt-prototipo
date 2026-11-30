"use client";

import { useState } from "react";
import {
  Bell, Headset, UserRound, Home, Store, Grid3X3, CreditCard,
  CircleHelp, ChevronRight, Check, Wifi, ShieldCheck, PlayCircle,
  Music2, Menu, X, ArrowRight, Sparkles
} from "lucide-react";

const subscriptions = [
  { name: "Cliente Exemplo Da Silva", address: "São José, 58 - Centro, Ouro Preto", status: "Ativado", products: ["Watch TV", "Megabem", "McAfee", "Internet Fwa"] },
  { name: "Cliente Exemplo Da Silva", address: "Bom Jesus, 192 - Barro Preto, Mariana", status: "Ativado", products: ["Internet Fibra", "WiFi Total"] },
];

const accessories = [
  { name: "Watch Tv", kind: "watch", active: true },
  { name: "Megabem", kind: "mega", active: false },
  { name: "McAfee", kind: "mcafee", active: false },
  { name: "Skeelo", kind: "skeelo", active: false },
  { name: "Deezer", kind: "deezer", active: false },
];

const navItems = [
  { label: "Início", icon: Home },
  { label: "Loja", icon: Store },
  { label: "Assinaturas", icon: Grid3X3 },
  { label: "Faturas", icon: CreditCard },
  { label: "Ajuda", icon: Headset },
];

export default function HomePage() {
  const [activeNav, setActiveNav] = useState("Início");
  const [slide, setSlide] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const current = subscriptions[slide];

  return (
    <main className="app-shell">
      <div className="status-bar"><span>16:41 ◐</span><span className="status-right">▮▮▮ 5G <b>100</b></span></div>
      <header className="blue-header">
        <div className="header-actions">
          <button className="icon-button notification-button" aria-label="Notificações" onClick={() => setShowNotifications(!showNotifications)}>
            <Bell size={27} fill="white" strokeWidth={1.8}/><i />
          </button>
          <button className="support-orb" aria-label="Atendimento" onClick={() => setActiveNav("Ajuda")}><Headset size={34}/></button>
          <div className="greeting"><span>Boa tarde, <strong>Cliente</strong></span><small>Acesse seu perfil</small></div>
          <button className="profile-orb" aria-label="Perfil" onClick={() => setShowProfile(!showProfile)}><UserRound size={35}/></button>
        </div>
      </header>

      {showNotifications && <div className="floating-panel"><button className="panel-close" onClick={() => setShowNotifications(false)}><X size={17}/></button><strong>Notificações</strong><p>Você está em dia com suas notificações.</p></div>}
      {showProfile && <div className="floating-panel profile-panel"><button className="panel-close" onClick={() => setShowProfile(false)}><X size={17}/></button><strong>Meu perfil</strong><p>Cliente Exemplo Da Silva</p><small>Gerencie seus dados cadastrais.</small></div>}

      <section className="subscription-card">
        <div className="subscription-copy">
          <h1>{current.name}</h1>
          <ul>{current.products.map((product) => <li key={product}>{product}</li>)}</ul>
          <p className="active-status">{current.status}</p>
          <p className="address">{current.address}</p>
        </div>
        <div className="customer-art" aria-hidden="true">
          <div className="art-halo"></div>
          <div className="art-plant">✦</div>
          <div className="person"><div className="hair"></div><div className="face"></div><div className="body"></div><div className="laptop"><span>•</span></div></div>
          <div className="art-floor"></div>
        </div>
      </section>
      <div className="slide-dots" aria-label="Selecionar assinatura">
        {subscriptions.map((item, index) => <button key={item.address} className={slide === index ? "dot selected" : "dot"} aria-label={`Assinatura ${index + 1}`} onClick={() => setSlide(index)} />)}
      </div>

      <section className="promo-banner">
        <div className="promo-glow"></div>
        <div className="promo-content">
          <span className="promo-kicker">VANTAGENS PARA VOCÊ</span>
          <h2>CLIENTE VLT<br/>ECONOMIZA MAIS!</h2>
          <p>Mais benefícios para aproveitar<br/>o melhor da sua conexão.</p>
          <button onClick={() => setShowBanner(true)}>Saber mais <ArrowRight size={17}/></button>
        </div>
        <div className="family-art" aria-hidden="true"><div className="plant-shape"></div><div className="sofa"></div><div className="family-person one"></div><div className="family-person two"></div><div className="family-child"></div></div>
        <span className="wifi-deco"><Wifi size={39}/></span>
      </section>

      <section className="accessories-section">
        <div className="section-heading"><h2>Meus acessórios</h2><button onClick={() => setActiveNav("Assinaturas")}>Ver todos <ChevronRight size={16}/></button></div>
        <div className="accessory-track">
          {accessories.map((item) => <button className="accessory-card" key={item.name} onClick={() => setActiveNav("Assinaturas")}>
            {item.active && <span className="check-bubble"><Check size={17}/></span>}
            <div className={`brand-mark ${item.kind}`}>
              {item.kind === "watch" && <><span className="watch-crown">⌁</span><strong>WATCH</strong><sup>™</sup></>}
              {item.kind === "mega" && <strong>MEGA<br/><b>BEM</b></strong>}
              {item.kind === "mcafee" && <><ShieldCheck size={29}/><strong>McAfee</strong></>}
              {item.kind === "skeelo" && <><Sparkles size={27}/><strong>skeelo</strong></>}
              {item.kind === "deezer" && <><Music2 size={27}/><strong>deezer</strong></>}
            </div>
            <span className="accessory-name">{item.name}</span>
          </button>)}
        </div>
      </section>

      {activeNav !== "Início" && <div className="section-toast"><span>{activeNav}</span><p>Esta área será construída na próxima etapa do protótipo.</p><button onClick={() => setActiveNav("Início")}>Voltar ao início</button></div>}

      <nav className="bottom-nav">
        {navItems.map(({label, icon: Icon}) => <button key={label} className={activeNav === label ? "nav-item active" : "nav-item"} onClick={() => setActiveNav(label)}>
          <Icon size={27} strokeWidth={activeNav === label ? 2.4 : 2}/><span>{label}</span>
        </button>)}
      </nav>
      {showBanner && <div className="modal-backdrop" onClick={() => setShowBanner(false)}><div className="info-modal" onClick={(e) => e.stopPropagation()}><button className="panel-close" onClick={() => setShowBanner(false)}><X size={18}/></button><Sparkles size={28}/><h3>Vantagens VLT</h3><p>Esta área será ligada à tela de ofertas quando você enviar a próxima referência.</p><button className="modal-action" onClick={() => setShowBanner(false)}>Entendi</button></div></div>}
    </main>
  );
}
