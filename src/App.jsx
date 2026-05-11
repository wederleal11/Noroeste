import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const imageSources = {
  heroShip: "/assets/hero-mr1.png",
  tanker: "/assets/corte-lateral.png",
  deckPlan: "/assets/deck-plan.png",
  mapaNordeste: "/assets/mapa-nordeste.png",
  industrial: "/assets/operacao.png",
  controlRoom: "/assets/governanca.png",
  logoMark: "/assets/logo-mark.png",
};

const navItems = [
  { id: "hero", label: "Início" },
  { id: "oportunidade", label: "Oportunidade" },
  { id: "oferecemos", label: "Oferecemos" },
  { id: "corredor", label: "Corredor" },
  { id: "parceiros", label: "Parceiros" },
  { id: "modelos", label: "Modelos" },
  { id: "contato", label: "Contato" },
];

const opportunityCards = [
  {
    number: "01",
    title: "Consumo recorrente e mercados âncora",
    text: "Demanda contínua em refinarias, distribuidoras e grandes consumidores industriais e de transportes.",
    icon: "▥",
  },
  {
    number: "02",
    title: "Integração entre polos de oferta e bases de distribuição",
    text: "Fluxos conectados entre portos, terminais e bases para garantir abastecimento estável.",
    icon: "⚡",
  },
  {
    number: "03",
    title: "Mistura obrigatória: diesel + biodiesel",
    text: "Segurança na conformidade regulatória e na qualidade do produto entregue.",
    icon: "!",
  },
  {
    number: "04",
    title: "Menos reprogramação, menos custo invisível",
    text: "Planejamento confiável reduz rupturas e expedições emergenciais.",
    icon: "⚓",
  },
];

const offerCards = [
  {
    title: "Integração Costeira",
    text: "Conecta polos de suprimento, terminais, tancagens e bases.",
    icon: "◍",
  },
  {
    title: "Ativo Dedicado",
    text: "MR1 com escala e flexibilidade para campanhas regulares.",
    icon: "✧",
  },
  {
    title: "Programação",
    text: "Janelas e ciclos coordenados para reduzir improvisos.",
    icon: "◫",
  },
  {
    title: "Qualidade",
    text: "Segregação, medição, amostragem e HSE.",
    icon: "✓",
  },
];

const corridorSteps = [
  {
    number: "01",
    title: "Mapeamento",
    text: "Mapeamento de volume, produto, origem e destino.",
  },
  {
    number: "02",
    title: "Programação",
    text: "Programação de janelas com terminais e bases parceiras.",
  },
  {
    number: "03",
    title: "Carregamento",
    text: "Carregamento em tanques segregados e controle documental.",
  },
  {
    number: "04",
    title: "Descarga",
    text: "Descarga e reconciliação operacional com relatório de viagem.",
  },
  {
    number: "05",
    title: "Retorno",
    text: "Retorno produtivo para reduzir ociosidade do ativo.",
  },
];

const partners = [
  {
    title: "Distribuidoras",
    text: "Reposição previsível e menor exposição a rupturas logísticas.",
    icon: "▣",
  },
  {
    title: "Terminais e Tancagens",
    text: "Melhor uso de capacidade e janelas portuárias coordenadas.",
    icon: "▤",
  },
  {
    title: "Produtores e Importadores",
    text: "Escoamento costeiro estruturado para lotes relevantes.",
    icon: "▥",
  },
  {
    title: "Traders e Supridores",
    text: "Capacidade dedicada com parâmetros de qualidade e agenda.",
    icon: "↗",
  },
  {
    title: "Grandes Consumidores",
    text: "Segurança de abastecimento e redução de gargalos.",
    icon: "◌",
  },
];

const models = [
  {
    number: "①",
    title: "COA / Volume",
    text: "Compromisso por volume e ciclos programados.",
  },
  {
    number: "②",
    title: "Time Charter",
    text: "Disponibilização do navio por período.",
  },
  {
    number: "③",
    title: "Janelas Recorrentes",
    text: "Reservas de capacidade por rota e produto.",
  },
  {
    number: "④",
    title: "Spot Tático",
    text: "Picos, contingências e reforço de estoque.",
  },
];

function AnimatedAccent() {
  return (
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: 96 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mb-8 h-1 rounded-full bg-gradient-to-r from-[#D9A93E] via-[#F0D383] to-transparent"
    />
  );
}

function SectionTitle({ children, eyebrow }) {
  return (
    <div className="mb-8">
      <AnimatedAccent />

      {eyebrow && (
        <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#D9A93E]">
          {eyebrow}
        </p>
      )}

      <div className="flex items-start gap-4">
        <span className="mt-2 block h-10 w-1 rounded-full bg-[#D9A93E]" />
        <h2 className="max-w-5xl font-serif text-4xl font-black tracking-[-0.04em] text-white md:text-5xl">
          {children}
        </h2>
      </div>
    </div>
  );
}

function SoftCard({ children, className = "" }) {
  return (
    <motion.div
      initial={{ y: 0, scale: 1 }}
      whileHover={{
        y: -8,
        scale: 1.015,
        transition: { duration: 0.28, ease: "easeOut" },
      }}
      className={`group relative overflow-hidden rounded-[1.75rem] border border-[#8B6A1E]/45 bg-[#030B16]/92 shadow-[0_0_0_1px_rgba(217,169,62,0.04)] transition duration-500 hover:border-[#D9A93E] hover:shadow-[0_24px_70px_rgba(217,169,62,0.18)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D9A93E]/16 blur-3xl" />
        <div className="absolute -bottom-20 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-[#D9A93E]/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A93E] to-transparent" />
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#D9A93E]/60 to-transparent" />
      </div>

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

function SmallIcon({ children }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D9A93E]/20 bg-[#1B160F] text-xl text-[#D9A93E] shadow-[0_0_22px_rgba(217,169,62,0.10)] transition duration-500 group-hover:border-[#D9A93E]/70 group-hover:bg-[#D9A93E] group-hover:text-[#07111f] group-hover:shadow-[0_0_30px_rgba(217,169,62,0.28)]">
      {children}
    </div>
  );
}

function OutlineButton({ children, href = "#" }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-2xl border border-[#D9A93E] px-8 py-4 text-lg font-bold text-[#D9A93E] transition hover:bg-[#D9A93E] hover:text-[#07111f]"
    >
      {children}
    </a>
  );
}

function GoldButton({ children, href = "#" }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-2xl bg-[#D9A93E] px-8 py-4 text-lg font-bold text-[#07111f] transition hover:brightness-110"
    >
      {children}
    </a>
  );
}

function ContactSection() {
  return (
    <section id="contato" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SoftCard className="p-8 md:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <AnimatedAccent />

              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#D9A93E]">
                Entre em contato
              </p>

              <h2 className="mt-5 font-serif text-5xl font-black leading-[1.04] tracking-[-0.05em] text-white md:text-6xl">
                Vamos desenhar o corredor ideal para a sua operação.
              </h2>

              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-[#D9E3F1]">
                Fale com a Navega Nordeste para mapear volumes, rotas, janelas
                operacionais e o melhor modelo comercial para sua demanda.
              </p>

              <div className="mt-10 grid gap-4 text-lg text-[#D4DFEE]">
                <div className="rounded-2xl border border-[#8B6A1E]/45 bg-[#020913]/70 p-5">
                  <p className="text-sm uppercase tracking-[0.22em] text-[#D9A93E]">
                    Comercial
                  </p>
                  <p className="mt-2">contato@naveganordeste.com.br</p>
                </div>

                <div className="rounded-2xl border border-[#8B6A1E]/45 bg-[#020913]/70 p-5">
                  <p className="text-sm uppercase tracking-[0.22em] text-[#D9A93E]">
                    Atendimento
                  </p>
                  <p className="mt-2">+55 71 9999-9999</p>
                </div>

                <div className="rounded-2xl border border-[#8B6A1E]/45 bg-[#020913]/70 p-5">
                  <p className="text-sm uppercase tracking-[0.22em] text-[#D9A93E]">
                    Base
                  </p>
                  <p className="mt-2">Salvador – BA, Brasil</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#8B6A1E]/55 bg-[#020913]/85 p-6 md:p-8">
              <div className="grid gap-5">
                <div>
                  <label className="mb-2 block text-sm font-bold uppercase tracking-[0.22em] text-[#D9A93E]">
                    Nome
                  </label>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full rounded-2xl border border-[#1B365E] bg-[#061426] px-5 py-4 text-white outline-none transition placeholder:text-[#7E91AD] focus:border-[#D9A93E]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold uppercase tracking-[0.22em] text-[#D9A93E]">
                    Empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Nome da empresa"
                    className="w-full rounded-2xl border border-[#1B365E] bg-[#061426] px-5 py-4 text-white outline-none transition placeholder:text-[#7E91AD] focus:border-[#D9A93E]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold uppercase tracking-[0.22em] text-[#D9A93E]">
                    E-mail
                  </label>
                  <input
                    type="email"
                    placeholder="seuemail@empresa.com"
                    className="w-full rounded-2xl border border-[#1B365E] bg-[#061426] px-5 py-4 text-white outline-none transition placeholder:text-[#7E91AD] focus:border-[#D9A93E]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold uppercase tracking-[0.22em] text-[#D9A93E]">
                    Mensagem
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Conte brevemente sua demanda, volume ou rota de interesse."
                    className="w-full resize-none rounded-2xl border border-[#1B365E] bg-[#061426] px-5 py-4 text-white outline-none transition placeholder:text-[#7E91AD] focus:border-[#D9A93E]"
                  />
                </div>

                <button
                  type="button"
                  className="mt-2 rounded-2xl bg-[#D9A93E] px-8 py-4 text-lg font-black text-[#07111f] transition hover:brightness-110"
                >
                  Enviar mensagem
                </button>

                <p className="text-sm leading-relaxed text-[#9AAFD0]">
                  * Formulário visual. Para envio real, depois conectamos com
                  e-mail, WhatsApp, API ou serviço de formulário.
                </p>
              </div>
            </div>
          </div>
        </SoftCard>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020913] text-[#EAEFF6]">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,33,73,0.40),transparent_36%),radial-gradient(circle_at_top_right,rgba(217,169,62,0.12),transparent_22%),linear-gradient(180deg,#020913_0%,#020913_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,43,78,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(16,43,78,0.12)_1px,transparent_1px)] bg-[size:70px_70px] opacity-25" />
      </div>

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#102748]/60 bg-[#020913]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-[#1B365E] bg-[#041224] p-1">
              <img
                src={imageSources.logoMark}
                alt="Navega Nordeste"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.26em] text-white">
                Navega Nordeste
              </p>
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#D9A93E]">
                Projeto MR1
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-semibold text-[#C8D5E8]/75 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contato"
            className="hidden rounded-2xl border border-[#D9A93E]/80 px-5 py-3 text-sm font-bold text-[#D9A93E] transition hover:bg-[#D9A93E] hover:text-[#07111f] md:inline-flex"
          >
            Fale Conosco
          </a>
        </div>
      </header>

      <section
        id="hero"
        className="relative z-10 flex min-h-screen items-center px-6 pb-24 pt-36"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_0.92fr]">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="mb-10">
              <img
                src={imageSources.logoMark}
                alt="Logo Navega Nordeste"
                className="h-28 w-auto object-contain"
              />
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="max-w-4xl font-serif text-5xl font-black leading-[1.04] tracking-[-0.05em] text-white md:text-7xl"
            >
              Corredor Comercial de Cabotagem para Combustíveis
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-3xl text-2xl leading-relaxed text-[#D8E2F0]/92"
            >
              Solução marítima dedicada para conectar produtores, importadores,
              terminais, tancagens, distribuidoras e bases regionais com
              previsibilidade operacional.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-10 border-l-4 border-[#D9A93E] pl-5 text-2xl italic text-[#D9A93E]"
            >
              A logística certa transforma volume em fluxo organizado.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <GoldButton href="#contato">Fale Conosco</GoldButton>
              <OutlineButton href="#oferecemos">Saiba Mais</OutlineButton>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SoftCard className="overflow-hidden p-0">
              <div className="relative min-h-[26rem] md:min-h-[30rem]">
                <img
                  src={imageSources.heroShip}
                  alt="Navio MR1"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#020913]/95 via-[#020913]/35 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#020913]/55 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-sm font-black uppercase tracking-[0.32em] text-[#D9A93E]">
                    Projeto MR1
                  </p>

                  <h3 className="mt-3 font-serif text-4xl font-black leading-tight text-white md:text-5xl">
                    Corredor Comercial de Cabotagem
                  </h3>

                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#DDE7F4]">
                    Ativo dedicado para operação marítima regular, previsível e
                    integrada.
                  </p>

                  <div className="mt-6 inline-flex rounded-full border border-[#D9A93E]/60 bg-[#020913]/70 px-5 py-2 text-sm font-bold text-[#D9A93E] backdrop-blur-md">
                    Navio MR1 • ~40.000 DWT
                  </div>
                </div>
              </div>
            </SoftCard>
          </motion.div>
        </div>

        <motion.a
          href="#oportunidade"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-4xl text-[#D9A93E]"
        >
          ↓
        </motion.a>
      </section>

      <section id="oportunidade" className="relative z-10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="01">A Oportunidade Comercial</SectionTitle>

          <p className="max-w-5xl text-2xl leading-relaxed text-[#D9E3F1]">
            O mercado regional de combustíveis exige integração logística
            contínua, com reposição previsível e conexão entre diferentes pontos
            de oferta, tancagem e distribuição.
          </p>

          <p className="mt-8 border-l-4 border-[#D9A93E] pl-5 text-2xl italic text-[#D9A93E]">
            A parceria transforma demanda previsível em cadência logística.
          </p>

          <div className="mt-16 grid gap-6 xl:grid-cols-4">
            {opportunityCards.map((item, index) => (
              <motion.div
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <SoftCard
                  className={`h-full p-8 ${
                    index === 0
                      ? "shadow-[0_16px_40px_rgba(217,169,62,0.18)]"
                      : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <SmallIcon>{item.icon}</SmallIcon>
                    <span className="text-5xl font-black text-[#7E6422]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl font-black leading-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-6 text-lg leading-relaxed text-[#C9D8EC]">
                    {item.text}
                  </p>
                </SoftCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="oferecemos" className="relative z-10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="02">O Que Oferecemos</SectionTitle>

          <p className="max-w-5xl text-2xl leading-relaxed text-[#D9E3F1]">
            A proposta comercial é operar um corredor marítimo dedicado, com
            ativo MR1, programação recorrente e governança operacional para
            atender fluxos de diesel, diesel S10/S500 e biodiesel B100.
          </p>

          <div className="mt-14 overflow-hidden rounded-[2rem] border border-[#8B6A1E]/55 bg-[#030B16]">
            <img
              src={imageSources.tanker}
              alt="Corte lateral do navio"
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {offerCards.map((item) => (
              <SoftCard key={item.title} className="p-8">
                <SmallIcon>{item.icon}</SmallIcon>

                <h3 className="mt-8 font-serif text-2xl font-black text-white">
                  {item.title}
                </h3>

                <p className="mt-5 text-lg leading-relaxed text-[#D4DFEE]">
                  {item.text}
                </p>

                <div className="mt-8 h-1 w-12 rounded-full bg-[#D9A93E]" />
              </SoftCard>
            ))}
          </div>

          <div className="mt-12 border-l-4 border-[#0A4DE8] pl-5 text-2xl italic text-[#E7EEF9]">
            Não é apenas frete: é disponibilidade, previsibilidade e serviço.
          </div>
        </div>
      </section>

      <section id="corredor" className="relative z-10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="03">Como Funciona o Corredor</SectionTitle>

          <p className="max-w-5xl text-2xl leading-relaxed text-[#D9E3F1]">
            O corredor é desenhado a partir de hubs âncora, escalas
            complementares e rotas de ida e retorno, com a lógica de reduzir
            lastro e aumentar produtividade por ciclo.
          </p>

          <p className="mt-8 border-l-4 border-[#D9A93E] pl-5 text-2xl italic text-[#D9A93E]">
            Princípio comercial: navio sempre cheio, agenda previsível e menos
            tempo improdutivo.
          </p>

          <div className="mt-14 overflow-hidden rounded-[2rem] border border-[#1A4AB0]/40 bg-[#020D1D]">
            <img
              src={imageSources.mapaNordeste}
              alt="Mapa do corredor no Nordeste"
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="mt-12 rounded-[2rem] border border-[#103FA8]/35 bg-[#020913]/95 px-6 py-12 md:px-10">
            <div className="relative">
              <div className="absolute left-0 right-0 top-10 hidden h-1 bg-[#0A4DE8] lg:block" />

              <div className="grid gap-10 lg:grid-cols-5">
                {corridorSteps.map((item) => (
                  <div key={item.number} className="relative text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0A4DE8] text-2xl font-black text-white shadow-[0_0_0_10px_rgba(10,77,232,0.08)]">
                      {item.number}
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-black text-white">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-lg leading-relaxed text-[#D7E2F0]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 border-l-4 border-[#0A4DE8] pl-5 text-2xl italic text-[#E7EEF9]">
              Princípio comercial: navio sempre cheio, agenda previsível e menos
              tempo improdutivo.
            </div>
          </div>
        </div>
      </section>

      <section id="parceiros" className="relative z-10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="04">Quem Pode Ser Parceiro</SectionTitle>

          <p className="max-w-4xl text-2xl leading-relaxed text-[#D9E3F1]">
            Diversos perfis de empresas podem se beneficiar do corredor dedicado
            de cabotagem.
          </p>

          <div className="mt-14 overflow-hidden rounded-[2rem] border border-[#8B6A1E]/55 bg-[#030B16]">
            <img
              src={imageSources.heroShip}
              alt="Navio MR1"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {partners.map((item) => (
              <SoftCard key={item.title} className="p-7">
                <SmallIcon>{item.icon}</SmallIcon>

                <h3 className="mt-8 font-serif text-[1.85rem] font-black leading-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-5 text-lg leading-relaxed text-[#D4DFEE]">
                  {item.text}
                </p>

                <div className="mt-8 h-1 w-12 rounded-full bg-[#D9A93E]" />
              </SoftCard>
            ))}
          </div>

          <div className="mt-12 border-l-4 border-[#0A4DE8] pl-5 text-2xl italic text-[#E7EEF9]">
            Cada parceiro entra com demanda, infraestrutura ou capacidade
            comercial; o corredor organiza o fluxo.
          </div>
        </div>
      </section>

      <section id="modelos" className="relative z-10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="05">
            Modelos Comerciais de Parceria
          </SectionTitle>

          <p className="mt-8 max-w-5xl text-2xl leading-relaxed text-[#D9E3F1]">
            A contratação pode ser ajustada ao perfil de volume, risco e
            previsibilidade de cada parceiro, preservando transparência de
            custos e qualidade de serviço.
          </p>

          <div className="mt-14 grid gap-6 xl:grid-cols-4">
            {models.map((item) => (
              <SoftCard key={item.title} className="p-8">
                <div className="flex items-start gap-4">
                  <span className="text-4xl font-black text-[#0A4DE8]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-black text-white">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed text-[#D4DFEE]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </SoftCard>
            ))}
          </div>

          <SoftCard className="mt-10 p-8 text-center">
            <p className="text-xl text-[#D8E4F4]">
              <span className="text-[#0A4DE8]">Termos usuais:</span> volume
              mínimo • janelas • qualidade • BAF/bunker • demurrage/despatch •
              SLA operacional
            </p>
          </SoftCard>
        </div>
      </section>

      <ContactSection />

      <footer className="relative z-10 border-t border-[#102748]/70 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm uppercase tracking-[0.22em] text-[#9AAFD0]">
            Navega Nordeste • Projeto MR1
          </p>
          <p className="text-sm uppercase tracking-[0.18em] text-[#9AAFD0]">
            Corredor Comercial de Cabotagem para Combustíveis
          </p>
        </div>
      </footer>
    </main>
  );
}