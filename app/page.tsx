import Image from "next/image";
import { DESCONTO_MAXIMO, PRODUTOS, VALIDADE, linkWhatsApp } from "./config";
import VideoPlayer from "./components/VideoPlayer";

function BotaoWhatsApp({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-base font-bold tracking-wide transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
        claro ? "bg-gold text-navy-deep hover:bg-gold-soft" : "bg-navy text-white hover:bg-navy-deep"
      }`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.1.2 2.1 3.2 5 4.5 2.5 1 3 .8 3.5.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.9 17.9L.2 23.8l6.1-1.6A11.8 11.8 0 1 0 12 .2Z" />
      </svg>
      {children}
    </a>
  );
}

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`tracking-campanha text-xs font-bold uppercase text-gold ${className}`}>{children}</p>
  );
}

const PASSOS = [
  {
    n: "01",
    titulo: "Escolha",
    texto: "Um colchão da linha Diamante ou qualquer sofá Anjos.",
  },
  {
    n: "02",
    titulo: "Compre",
    texto: "Na loja Anjos, com condições especiais de até " + DESCONTO_MAXIMO + "% OFF.",
  },
  {
    n: "03",
    titulo: "Ganhe",
    texto: "Leve para casa uma caneca Le Creuset exclusiva, com a marca Anjos.",
  },
];

export default function Home() {
  return (
    <main className="flex-1 overflow-x-clip">
      {/* ---------- HERO ---------- */}
      <section className="bg-campanha text-white">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-6 sm:px-8">
          <Image
            src="/lp/lockup.png"
            alt="Anjos & Le Creuset"
            width={1400}
            height={680}
            preload
            className="h-12 w-auto sm:h-14"
          />
          <a
            href="#promocao"
            className="hidden rounded-full border border-white/30 px-5 py-2 text-sm font-bold tracking-wide hover:border-gold hover:text-gold sm:inline-block"
          >
            Como funciona
          </a>
        </header>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-8 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-16">
          <div>
            <Eyebrow>Nova parceria · Anjos &amp; Le Creuset</Eyebrow>
            <h1 className="mt-5 font-serif text-5xl italic leading-[1.02] sm:text-6xl lg:text-7xl">
              Para fãs de qualidade e conforto.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80 sm:text-xl">
              Na compra de um <strong className="text-white">colchão da linha Diamante</strong> ou de um{" "}
              <strong className="text-white">sofá Anjos</strong>, você ganha uma{" "}
              <strong className="text-gold">caneca Le Creuset</strong>.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <BotaoWhatsApp claro>Quero minha caneca</BotaoWhatsApp>
              <a href="#produtos" className="text-center font-bold text-white/80 underline-offset-4 hover:text-white hover:underline">
                Ver produtos participantes
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-2 top-4 z-10 rounded-[1.75rem] rounded-bl-none bg-gold px-6 py-4 text-navy shadow-xl sm:-left-8">
              <span className="block text-xs font-bold uppercase tracking-campanha">Até</span>
              <span className="font-serif text-6xl italic leading-none">{DESCONTO_MAXIMO}%</span>
              <span className="ml-1 font-serif text-2xl italic">OFF</span>
            </div>
            <Image
              src="/lp/caneca.png"
              alt="Caneca Le Creuset vermelha com a marca Anjos"
              width={900}
              height={839}
              preload
              className="flutua relative w-full drop-shadow-[0_35px_45px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </section>

      {/* ---------- COMO FUNCIONA ---------- */}
      <section id="promocao" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-8 md:py-28">
        <Eyebrow className="text-center">Como funciona</Eyebrow>
        <h2 className="mt-4 text-center font-serif text-4xl italic text-navy sm:text-5xl">
          Comprou, ganhou.
        </h2>

        <div className="mt-14 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1.2fr]">
          {[
            { linha: "Colchão da linha", nome: "Diamante", icone: "cama" },
            { linha: "Qualquer", nome: "Sofá", icone: "sofa" },
          ].map((item, i) => (
            <div key={item.nome} className="contents">
              <div className="flex flex-col overflow-hidden rounded-3xl rounded-bl-none border border-gold/50 bg-navy text-white">
                <div className="flex flex-1 items-center justify-center p-8">
                  {item.icone === "cama" ? <IconeCama /> : <IconeSofa />}
                </div>
                <div className="bg-gold px-6 py-4 text-center text-navy">
                  <span className="block text-sm">{item.linha}</span>
                  <span className="font-serif text-3xl italic">{item.nome}</span>
                </div>
              </div>
              <span className="self-center text-center text-lg text-navy/60">{i === 0 ? "ou" : "="}</span>
            </div>
          ))}
          <div className="flex items-center gap-4 rounded-3xl rounded-bl-none bg-gold p-6 text-navy">
            <div>
              <span className="font-serif text-5xl italic leading-none">Ganhe</span>
              <span className="mt-2 block text-xl leading-tight">
                uma caneca
                <br />
                Le Creuset!
              </span>
            </div>
            <Image src="/lp/caneca.png" alt="" width={900} height={839} className="w-28 shrink-0 sm:w-36" />
          </div>
        </div>

        <ol className="mt-16 grid gap-8 md:grid-cols-3">
          {PASSOS.map((p) => (
            <li key={p.n} className="border-t border-navy/15 pt-6">
              <span className="font-serif text-4xl italic text-gold">{p.n}</span>
              <h3 className="mt-2 text-2xl font-bold text-navy">{p.titulo}</h3>
              <p className="mt-2 text-lg leading-relaxed text-ink/75">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- VÍDEO ---------- */}
      <section className="bg-campanha text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-8 md:grid-cols-2 md:py-28">
          <div className="order-2 md:order-1">
            <Eyebrow>Conforto + sofisticação</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl italic leading-tight sm:text-5xl">
              Duas marcas que entendem de bem-estar em casa.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              A Anjos leva qualidade e conforto para o seu descanso. A Le Creuset, referência francesa em
              cerâmica esmaltada, transforma o café da manhã em um momento especial. Juntas, elas criaram uma
              caneca exclusiva para quem é fã dos dois.
            </p>
            <div className="mt-9">
              <BotaoWhatsApp claro>Falar com um consultor</BotaoWhatsApp>
            </div>
          </div>
          <div className="order-1 mx-auto w-full max-w-sm md:order-2">
            <VideoPlayer
              src="/lp/video-parceria.mp4"
              poster="/lp/video-poster.jpg"
              titulo="Anjos & Le Creuset: conforto + sofisticação"
              className="aspect-[9/16] w-full rounded-[2rem] rounded-br-none shadow-2xl ring-1 ring-gold/40"
            />
          </div>
        </div>
      </section>

      {/* ---------- PRODUTOS ---------- */}
      <section id="produtos" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-8 md:py-28">
        <Eyebrow className="text-center">Produtos participantes</Eyebrow>
        <h2 className="mt-4 text-center font-serif text-4xl italic text-navy sm:text-5xl">
          Escolha o seu e ganhe a caneca.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-ink/70">
          Condições especiais de até {DESCONTO_MAXIMO}% OFF. Consulte valores e disponibilidade na loja.
        </p>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUTOS.map((p) => (
            <li
              key={p.slug}
              className="group overflow-hidden rounded-3xl rounded-bl-none bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_20px_40px_-24px_rgba(15,28,46,0.35)]"
            >
              <div className="relative aspect-[108/55] overflow-hidden">
                <Image
                  src={`/lp/produto-${p.slug}.jpg`}
                  alt={`${p.tipo} ${p.nome}`}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-sm font-bold text-navy">
                  até {DESCONTO_MAXIMO}% OFF
                </span>
              </div>
              <div className="flex items-end justify-between gap-4 p-6">
                <div>
                  <span className="text-sm text-gold">{p.tipo}</span>
                  <h3 className="text-2xl font-bold text-navy">{p.nome}</h3>
                  <span className="text-sm text-ink/60">Tam: {p.medida}</span>
                </div>
                <span className="text-right text-xs font-bold uppercase leading-snug tracking-wider text-red">
                  + caneca
                  <br />
                  Le Creuset
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- LOJAS ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 md:py-28">
          <Eyebrow className="text-center">Nas lojas Anjos</Eyebrow>
          <h2 className="mt-4 text-center font-serif text-4xl italic text-navy sm:text-5xl">
            Procure a vitrine da parceria.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {["vitrine-1", "vitrine-2"].map((v, i) => (
              <div key={v} className="relative aspect-[4/3] overflow-hidden rounded-3xl rounded-bl-none">
                <Image
                  src={`/lp/${v}.jpg`}
                  alt={`Fachada de loja Anjos com a vitrine da campanha Anjos & Le Creuset (${i + 1})`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA FINAL ---------- */}
      <section className="bg-campanha text-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-8 md:py-24">
          <Image src="/lp/caneca.png" alt="" width={900} height={839} className="w-40 drop-shadow-2xl" />
          <h2 className="mt-6 font-serif text-4xl italic leading-tight sm:text-5xl">
            Sua caneca Le Creuset está esperando.
          </h2>
          <p className="mt-4 text-lg text-white/80">Promoção válida até {VALIDADE} ou enquanto durarem os estoques.</p>
          <div className="mt-9">
            <BotaoWhatsApp claro>Garantir a minha</BotaoWhatsApp>
          </div>
        </div>
      </section>

      {/* ---------- REGULAMENTO ---------- */}
      <footer className="bg-navy-deep px-4 py-10 text-white/55 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Image src="/lp/lockup.png" alt="Anjos & Le Creuset" width={1400} height={680} className="h-10 w-auto opacity-80" />
          <p className="mt-6 text-xs leading-relaxed">
            Imagens meramente ilustrativas. Os adornos não acompanham os produtos. Brinde válido na compra de
            colchão da linha Diamante ou sofá Anjos. Valores para conjuntos box com pés em madeira e sofás da
            linha 1000. A Anjos reserva-se ao direito de alterar pequenas características dos produtos sem
            aviso prévio aos consumidores. Consulte diretamente na loja franqueada a operadora utilizada, taxas
            de juros e a quantidade máxima de parcelas disponíveis para realização da venda. Crédito sujeito a
            análise e aprovação. Promoção válida até {VALIDADE} ou enquanto durarem os estoques. Não cumulativo
            com outras promoções. Verifique a disponibilidade das promoções direto na loja.
          </p>
        </div>
      </footer>
    </main>
  );
}

function IconeCama() {
  return (
    <svg viewBox="0 0 120 80" className="h-24 w-auto" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <rect x="22" y="6" width="76" height="32" rx="6" />
      <rect x="30" y="24" width="28" height="14" rx="4" />
      <rect x="62" y="24" width="28" height="14" rx="4" />
      <path d="M14 46a8 8 0 0 1 8-8h76a8 8 0 0 1 8 8v20H14z" />
      <path d="M18 66v10M102 66v10" />
    </svg>
  );
}

function IconeSofa() {
  return (
    <svg viewBox="0 0 120 80" className="h-24 w-auto" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M24 34V16a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v18M60 8v30" />
      <path d="M24 38h72v14H24z" />
      <path d="M24 38a10 10 0 1 0-12 10v8h96v-8a10 10 0 1 0-12-10" />
      <path d="M26 56v10h14V56M80 56v10h14V56" />
    </svg>
  );
}
