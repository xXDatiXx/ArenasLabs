import KitScripts from "@/components/KitScripts";
import { asset, BASE_PATH } from "@/lib/site";

/*
  type: software (a software studio: it is hired for projects and sells its own products)
  deal: hero centred, nav nav-mega, close close-type, footer footer-statement, rhythm dark-band,
        buttons arrow, mark wordmark, palette: the client's emerald (start.mjs brand), type host
  moments: line-carries-colour on #proceso (the dark band: the page's ground changes there)
  effect: the client's liquid glass over a slow emerald CSS ground (no WebGL)
*/

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* A piece of data the client still has to give: shown on the page until it arrives. */
const Pending = ({ children }: { children: React.ReactNode }) => <span className="pending">{children}</span>;

const MAIN_ACTION = "Hablemos de su proyecto";

const HUB = {
  layout: "hub",
  alt: "Un sistema a la medida conecta inventario, órdenes, clientes, cobros, correo y WhatsApp en un solo lugar.",
  center: { label: "Su sistema", icon: "ui:layout-dashboard" },
  spokes: [
    { label: "Inventario", icon: "ui:package" },
    { label: "Órdenes", icon: "ui:clipboard-list" },
    { label: "Clientes", icon: "ui:users" },
    { label: "Cobros", icon: "ui:wallet" },
    { label: "Correo", icon: "ui:mail" },
    { label: "WhatsApp", icon: "whatsapp" },
  ],
};


const Diagram = ({ spec }: { spec: object }) => (
  <div className="dg" data-diagram="">
    <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(spec) }} />
  </div>
);

const TOOLS = [
  { id: "nextjs", name: "Next.js", cls: "ic-ink" },
  { id: "react", name: "React" },
  { id: "typescript", name: "TypeScript" },
  { id: "nodejs", name: "Node.js" },
  { id: "postgres", name: "PostgreSQL" },
  { id: "docker", name: "Docker", cls: "ic-land" },
  { id: "tailwindcss", name: "Tailwind CSS", cls: "ic-land" },
  { id: "threejs", name: "Three.js", cls: "ic-ink" },
];

const RACKS_ON = new Set([2, 3, 7, 9, 12, 13, 18, 21, 22]);

export default function Home() {
  return (
    <>
            <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Ir al contenido</a>
          <a className="nav__logo" href="#top">ArenasLabs</a>
          <nav className="nav__links" aria-label="Principal">
            <div className="nav__item">
              <a className="nav__link" href="#servicios">Servicios <Chev /></a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Servicios</p>
                    <a href="#servicios">Desarrollo web<span>Sitios rápidos y claros</span></a>
                    <a href="#servicios">Sistemas a la medida<span>Su operación en un lugar</span></a>
                    <a href="#servicios">Paneles administrativos<span>Edite sin escribir código</span></a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Productos</p>
                    <a href="#productos">Vinum Mundi<span>Vinos sobre un globo 3D</span></a>
                    <a href="#productos">Cobbly<span>Talleres de calzado</span></a>
                    <a href="#productos">DSP3D<span>Espacios reales en 3D</span></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#productos">Productos</a></div>
            <div className="nav__item"><a className="nav__link" href="#proceso">Proceso</a></div>
            <div className="nav__item"><a className="nav__link" href="#nosotros">Nosotros</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#contacto">{MAIN_ACTION}</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: centred, one window (Cobbly's order board, made by ArenasLabs) */}
        <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text">
            <div className="hero__c">
              <p className="pill"><span>Desde 2023</span><span className="muted">Sitios, sistemas y paneles</span></p>
              <h1 id="hero-h">Software a la medida para pymes</h1>
              <p className="hero__lead">
                Hacemos sitios web, sistemas y paneles administrativos para empresas y negocios pequeños que buscan
                buena calidad a un precio razonable.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#contacto">{MAIN_ACTION}<Arrow /></a>
                <a className="btn btn--secondary" href="#productos">Ver productos</a>
              </div>
            </div>
            <div className="hero__window" data-visual="" role="img" aria-label="Tablero de órdenes de Cobbly, un sistema hecho por ArenasLabs: órdenes recibidas, en trabajo y listas para entregar">
              <div className="ly-piece ui" aria-hidden="true">
                <div className="board__bar">
                  <span className="board__dots"><i /><i /><i /></span>
                  <b>Cobbly</b><span className="board__crumb">Tablero de órdenes</span>
                  <span className="board__sp" />
                  <span className="board__new">Nueva orden</span>
                </div>
                <div className="board__cols">
                  <div className="board__col">
                    <h3>Recibido <span>3</span></h3>
                    <div className="order"><div className="order__top"><b>Ana T.</b><span className="order__meta">Rack 12</span></div><span className="order__meta">2 pares · Limpieza profunda</span><div className="order__foot"><span>$430</span><span className="chip chip--due">Anticipo $200</span></div></div>
                    <div className="order"><div className="order__top"><b>Luis G.</b><span className="order__meta">Rack 03</span></div><span className="order__meta">1 par · Restauración de suela</span><div className="order__foot"><span>$650</span><span className="chip">Recibido</span></div></div>
                  </div>
                  <div className="board__col">
                    <h3>En trabajo <span>2</span></h3>
                    <div className="order"><div className="order__top"><b>Jorge R.</b><span className="order__meta">Rack 07</span></div><span className="order__meta">1 par · Pintura</span><div className="order__foot"><span>$540</span><span className="chip">Entrega jueves</span></div></div>
                    <div className="order"><div className="order__top"><b>Sofía P.</b><span className="order__meta">Rack 21</span></div><span className="order__meta">3 pares · Limpieza básica</span><div className="order__foot"><span>$390</span><span className="chip chip--due">Pendiente $190</span></div></div>
                  </div>
                  <div className="board__col">
                    <h3>Listo para entregar <span>2</span></h3>
                    <div className="order"><div className="order__top"><b>Mariana L.</b><span className="order__meta">Rack 09</span></div><span className="order__meta">1 par · Limpieza profunda</span><div className="order__foot"><span>$280</span><span className="chip chip--ok">Aviso enviado</span></div></div>
                    <div className="order"><div className="order__top"><b>Diego M.</b><span className="order__meta">Rack 18</span></div><span className="order__meta">2 pares · Blanqueado</span><div className="order__foot"><span>$300</span><span className="chip chip--ok">Pagado</span></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div></div>
        </section>

        {/* SERVICIOS: three cards, one panel height */}
        <section className="section" id="servicios" aria-labelledby="servicios-h" style={{ ["--hm" as string]: 2 }}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="servicios-h">Servicios de desarrollo. <span className="muted">Del sitio web al sistema interno de su negocio.</span></h2>
            </div>
            <div className="grid">
              <article className="card card--row span-4 m-nolift">
                <h3>Desarrollo web</h3>
                <p>Sitios que cargan rápido y se leen bien en el celular, con un formulario que le llega a usted.</p>
                <div className="panel panel--flush" role="img" aria-label="Un sitio web de ejemplo con su encabezado, una foto y un botón de cotización">
                  <div className="site" aria-hidden="true">
                    <div className="site__bar"><i /><i /><i /><span className="site__url">sunegocio.com.mx</span></div>
                    <div className="site__body">
                      <div><p className="site__h">Departamentos amueblados en renta</p><p className="site__p">Fotos, precios y disponibilidad al día.</p><span className="site__btn">Pedir informes</span></div>
                      <div className="site__img" />
                    </div>
                  </div>
                </div>
              </article>
              <article className="card card--row span-4 m-nolift">
                <h3>Sistemas a la medida</h3>
                <p>Inventario, órdenes, clientes y cobros en un solo sistema, hecho para su forma de trabajar.</p>
                <div className="panel"><Diagram spec={HUB} /></div>
              </article>
              <article className="card card--row span-4 m-nolift">
                <h3>Paneles administrativos</h3>
                <p>Usted cambia precios, productos y textos sin programar, y ve los números de su negocio.</p>
                <div className="panel">
                  <div className="stage stage--fade-b">
                    <div className="at-corner" style={{ ["--ax" as string]: "24px", ["--ay" as string]: "32px" }} data-ui-loop="">
                      <div className="ui ui-panel ui-stat" data-ui="stat" data-from="31" data-to="38" data-suffix="">
                        <div className="ui-stat__head">
                          <div className="ui-stat__top">
                            <span className="ui-stat__label">Órdenes de la semana</span>
                            <span className="ui-stat__range">7 días</span>
                          </div>
                          <div className="ui-stat__line">
                            <span className="ui-stat__num" data-stat-num="">38</span>
                            <span className="ui-chip ui-chip--plain ui-stat__delta">+7</span>
                            <span className="ui-stat__sub">contra la semana anterior</span>
                          </div>
                        </div>
                        <div className="ui-stat__chart">
                          <svg className="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                            <path className="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400" />
                            <path className="ui-stat__cover" fillRule="evenodd" d="" />
                            <g className="ui-stat__bars"><rect rx="3" x="0.00" y="49.04" width="21.14" height="70.96" /><rect rx="3" x="29.14" y="40.86" width="21.14" height="79.14" /><rect rx="3" x="58.29" y="44.95" width="21.14" height="75.05" /><rect rx="3" x="87.43" y="36.76" width="21.14" height="83.24" /><rect rx="3" x="116.57" y="42.22" width="21.14" height="77.78" /><rect rx="3" x="145.71" y="34.04" width="21.14" height="85.96" /><rect rx="3" x="174.86" y="38.13" width="21.14" height="81.87" /><rect rx="3" x="204.00" y="29.94" width="21.14" height="90.06" /><rect rx="3" x="233.14" y="35.40" width="21.14" height="84.60" /><rect rx="3" x="262.29" y="25.85" width="21.14" height="94.15" /><rect rx="3" x="291.43" y="31.31" width="21.14" height="88.69" /><rect rx="3" x="320.57" y="23.12" width="21.14" height="96.88" /><rect rx="3" x="349.71" y="27.21" width="21.14" height="92.79" /><rect rx="3" x="378.86" y="16.30" width="21.14" height="103.70" /></g>
                          </svg>
                          
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* PRODUCTOS: two screens; Vinum Mundi wide, then Cobbly and DSP3D */}
        <section className="section g2" id="productos" aria-labelledby="productos-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="productos-h">Productos de ArenasLabs. <span className="muted">Software que creamos y mantenemos nosotros.</span></h2>
              </div>
              <div className="grid grid--top">
                <div className="span-5 stack-4 product-text">
                  <p className="product-tag">Para tiendas y distribuidoras de vino</p>
                  <h3>Vinum Mundi, catálogo de vinos</h3>
                  <p>Un catálogo de vinos sobre un globo 3D interactivo: el cliente gira el mundo, elige un país y ve cada vino con su región, añada y precio. Incluye un panel para administrar el inventario.</p>
                  <p><Pending>Pendiente: enlace de Vinum Mundi</Pending></p>
                </div>
                <div className="glass globe-box span-7 start-6" role="img" aria-label="Vinum Mundi: un globo con los países vinícolas resaltados y la ficha de un vino">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="globe" src={asset("/assets/img/globe.svg")} alt="" width="560" height="560" />
                  <div className="wine-card ui" aria-hidden="true">
                    <b>Malbec Reserva</b>
                    <dl><dt>Región</dt><dd>Mendoza, Argentina</dd><dt>Añada</dt><dd>2021</dd><dt>Tipo</dt><dd>Tinto</dd></dl>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid">
              <article className="card card--row span-6 m-nolift">
                <p className="product-tag">Para talleres de limpieza y restauración de calzado</p>
                <h3>Cobbly, gestión de talleres de calzado</h3>
                <p>Cada par queda en un rack con su estado, lo cobrado y lo pendiente; el cliente recibe un correo cuando su orden está lista.</p>
                <p><Pending>Pendiente: enlace de Cobbly</Pending></p>
                <div className="panel panel--flush" role="img" aria-label="Mapa de racks de Cobbly: racks libres y ocupados">
                  <div className="racks ui" aria-hidden="true">
                    <div className="racks__head"><b>Mapa de racks</b><span className="racks__key"><span style={{ ["--k" as string]: "#fff" }}>Libres</span><span style={{ ["--k" as string]: "#047857" }}>Ocupados</span></span></div>
                    <div className="racks__grid">
                      {Array.from({ length: 24 }, (_, i) => i + 1).map((n) => (
                        <span key={n} className={RACKS_ON.has(n) ? "on" : undefined}>{n}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
              <article className="card card--row span-6 m-nolift">
                <p className="product-tag">Para arquitectura e inmobiliarias</p>
                <h3>DSP3D, espacios reales en 3D</h3>
                <p>Capturamos interiores reales y los convertimos en escenas 3D que se recorren desde el navegador, el celular o un visor de realidad virtual.</p>
                <p><Pending>Pendiente: enlace de DSP3D</Pending></p>
                <div className="panel">
                  {/* stand-in photograph until DSP3D's own capture arrives */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="frame__img"
                    src={asset("/assets/img/photo-f187101720-960.webp")}
                    srcSet={`${BASE_PATH}/assets/img/photo-f187101720-500.webp 500w, ${BASE_PATH}/assets/img/photo-f187101720-960.webp 960w, ${BASE_PATH}/assets/img/photo-f187101720.webp 1280w`}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    width="1280" height="853"
                    alt="Sala de un departamento con sillón, mesa de centro y ventanal, lista para recorrerse en 3D"
                    decoding="async" data-source="stand-in" data-subject="interior para DSP3D"
                  />
                  <div className="viewer__hud" aria-hidden="true"><span>Arrastre para mirar</span><span>Recorrido libre</span></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* PROCESO: the dark band, the page's moment */}
        <section
          className="section ground-inverse"
          id="proceso"
          aria-labelledby="proceso-h"
          data-moment="line-carries-colour"
          data-moment-opts='{"from": "base"}'
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="proceso-h">Nuestro proceso de trabajo, en cuatro pasos. <span className="muted">Usted sabe en qué etapa va su proyecto.</span></h2>
            </div>
            <div className="grid grid--top">
              <ol className="steps span-5">
                <li><span className="step-n">01</span><div><h3>Descubrimiento de su negocio</h3><p>Escuchamos cómo trabaja hoy y definimos qué debe resolver el proyecto.</p></div></li>
                <li><span className="step-n">02</span><div><h3>Diseño de pantallas</h3><p>Le mostramos las pantallas antes de programar, para ajustar a tiempo.</p></div></li>
                <li><span className="step-n">03</span><div><h3>Desarrollo por etapas</h3><p>Programamos por partes y usted revisa cada avance.</p></div></li>
                <li><span className="step-n">04</span><div><h3>Soporte después de la entrega</h3><p>Seguimos con ajustes y mejoras cuando el sistema ya está en uso.</p></div></li>
              </ol>
              <div className="glass plan-box span-7 start-6" role="img" aria-label="Lista de avance de un proyecto: alcance y pantallas listos, primera versión y entrega por venir">
                <div className="stage">
                  <div className="at-rise fit" style={{ ["--fit-max" as string]: "420px", ["--ay" as string]: "48px" }} data-ui-loop="">
                    <div className="ui ui-panel ui-checks" data-ui="checklist">
                      <div className="ui-checks__head">
                        <div className="ui-title">Su proyecto</div>
                        <span className="ui-spacer" />
                        <div className="ui-meta" data-checks-count="">2 de 4</div>
                      </div>
                      <div className="ui-checks__bar"><i data-checks-bar="" style={{ ["--k" as string]: "0.5" }} /></div>
                      <ul className="ui-checks__list">
                        <li className="ui-check is-done"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Alcance y prioridades acordados</span></li>
                        <li className="ui-check is-done"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Pantallas aprobadas por usted</span></li>
                        <li className="ui-check"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Primera versión para revisar</span></li>
                        <li className="ui-check"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Entrega y soporte</span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NOSOTROS */}
        <section className="section" id="nosotros" aria-labelledby="nosotros-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="nosotros-h">ArenasLabs, desde 2023. <span className="muted">Software para empresas y negocios pequeños.</span></h2>
            </div>
            <div className="grid grid--top">
              <div className="span-5">
                <p className="t-lead measure">
                  Trabajamos con empresas y negocios pequeños que buscan una buena relación entre precio y calidad.
                  Usamos herramientas abiertas y conocidas, así que su sistema no queda atado a una plataforma cerrada.
                </p>
                <ul className="about-facts">
                  <li><span>Desde</span><span>2023</span></li>
                  <li><span>Productos propios</span><span>Vinum Mundi, Cobbly y DSP3D</span></li>
                  <li><span>Idioma</span><span>Español</span></li>
                </ul>
              </div>
              <div className="tools ui glass span-7 start-6" role="img" aria-label="Herramientas con las que construimos: Next.js, React, TypeScript, Node.js, PostgreSQL, Docker, Tailwind CSS y Three.js">
                {TOOLS.map((t) => (
                  <div key={t.id} className="tool" aria-hidden="true">
                    <span className="ic-tile">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className={`ic ${t.cls ?? ""}`} data-icon={t.id} src={asset(`/assets/icons/${t.id}.svg`)} alt="" width="40" height="40" />
                    </span>
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section className="section" id="contacto" aria-labelledby="contacto-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="contacto-h">Contacto. <span className="muted">Cuéntenos qué necesita su negocio.</span></h2>
            </div>
            <div className="grid grid--top">
              <div className="span-5">
                <p className="t-lead measure">Escríbanos por el formulario, por correo o por WhatsApp. Le respondemos con preguntas concretas y una propuesta.</p>
                <dl className="contact-list">
                  <div><dt><img className="ic" src={asset("/assets/icons/ui-mail.svg")} alt="" width="32" height="32" />Correo</dt><dd><Pending>Pendiente: correo de contacto</Pending></dd></div>
                  <div><dt><img className="ic" src={asset("/assets/icons/whatsapp.svg")} alt="" width="32" height="32" />WhatsApp</dt><dd><Pending>Pendiente: número de WhatsApp</Pending></dd></div>
                </dl>
              </div>
              <form
                className="form contact-form span-7 start-6"
                action="mailto:hola@arenaslabs.example"
                method="post"
                encType="text/plain"
                data-endpoint=""
                data-sent="Su mensaje fue enviado. Le responderemos por correo."
                noValidate
              >
                <div className="field field--full"><label htmlFor="f-name">Nombre</label>
                  <input id="f-name" name="nombre" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Escriba su nombre.</p></div>
                <div className="field field--full"><label htmlFor="f-email">Correo</label>
                  <input id="f-email" name="correo" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Escriba un correo con @, por ejemplo nombre@empresa.com.</p></div>
                <div className="field field--full"><label htmlFor="f-company">Empresa o negocio</label>
                  <input id="f-company" name="empresa" type="text" autoComplete="organization" aria-describedby="f-company-err" />
                  <p className="field__error" id="f-company-err" hidden>Escriba el nombre de su empresa o negocio.</p></div>
                <div className="field field--full"><label htmlFor="f-msg">Su proyecto</label>
                  <textarea id="f-msg" name="mensaje" required aria-describedby="f-msg-err" />
                  <p className="field__error" id="f-msg-err" hidden>Cuéntenos en pocas líneas qué necesita.</p></div>
                <div className="btn-row"><button className="btn btn--primary" type="submit">Enviar mensaje</button></div>
                <p className="form__status" role="status" data-form-status="" />
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">{MAIN_ACTION}</h2>
              <p>Cuéntenos qué necesita y le proponemos cómo hacerlo.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#contacto">{MAIN_ACTION}<Arrow /></a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">ArenasLabs</a>
                <p className="footer__lede">Desarrollo web, sistemas a la medida y paneles administrativos para empresas y negocios pequeños.</p>
              </div>
              <div className="span-2 footer__col"><h3>Servicios</h3><ul><li><a href="#servicios">Desarrollo web</a></li><li><a href="#servicios">Sistemas</a></li><li><a href="#servicios">Paneles</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Productos</h3><ul><li><a href="#productos">Vinum Mundi</a></li><li><a href="#productos">Cobbly</a></li><li><a href="#productos">DSP3D</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Estudio</h3><ul><li><a href="#proceso">Proceso</a></li><li><a href="#nosotros">Nosotros</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Contacto</h3><ul><li><a href="#contacto">Formulario</a></li></ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 ArenasLabs</span>
              <span className="credits">Fotografía vía Wikimedia Commons. Los nombres y logotipos de productos son marcas de sus dueños.</span>
            </div>
          </div>
        </div>
      </footer>

      <KitScripts />
    </>
  );
}
