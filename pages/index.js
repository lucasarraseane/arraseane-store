import Head from 'next/head'
import { useState } from 'react'

const WHATSAPP = 'https://w.app/arraseane'
const INSTAGRAM = 'https://instagram.com/arraseane.store'

const produtos = [
  { id: 1, nome: 'Conjunto Linho Rosa', categoria: 'Conjuntos', preco: 'R$ 189,90', tamanhos: ['PP','P','M'], img: null },
  { id: 2, nome: 'Vestido Midi Floral', categoria: 'Vestidos', preco: 'R$ 219,90', tamanhos: ['PP','P','M'], img: null },
  { id: 3, nome: 'Blusa Cropped Tricô', categoria: 'Blusas', preco: 'R$ 99,90', tamanhos: ['PP','P','M'], img: null },
  { id: 4, nome: 'Calça Wide Leg', categoria: 'Calças', preco: 'R$ 179,90', tamanhos: ['PP','P','M'], img: null },
  { id: 5, nome: 'Shorts Alfaiataria', categoria: 'Shorts', preco: 'R$ 129,90', tamanhos: ['PP','P','M'], img: null },
  { id: 6, nome: 'Vestido Balonê', categoria: 'Vestidos', preco: 'R$ 249,90', tamanhos: ['PP','P','M'], img: null },
]

const categorias = ['Todos', 'Vestidos', 'Conjuntos', 'Blusas', 'Calças', 'Shorts']

export default function Home() {
  const [filtro, setFiltro] = useState('Todos')
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ nome: '', telefone: '', mensagem: '' })
  const [enviado, setEnviado] = useState(false)

  const produtosFiltrados = filtro === 'Todos' ? produtos : produtos.filter(p => p.categoria === filtro)

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nome || !form.telefone) return
    const texto = `Olá! Meu nome é ${form.nome}. ${form.mensagem || 'Quero saber mais sobre as peças.'}`
    window.open(`https://wa.me/55?text=${encodeURIComponent(texto)}`, '_blank')
    setEnviado(true)
  }

  return (
    <>
      <Head>
        <title>Arraseane Store | Moda Feminina PP ao M — Petrolina e Salgueiro PE</title>
        <meta name="description" content="Loja de moda feminina especialista nos tamanhos PP, P e M. Lojas físicas em Petrolina e Salgueiro-PE. Looks modernos, estilosos e acessíveis." />
        <meta name="keywords" content="moda feminina petrolina, loja roupa PP P M, arraseane, moda plus petrolina, roupas femininas salgueiro pe" />
        <meta property="og:title" content="Arraseane Store | Moda Feminina PP ao M" />
        <meta property="og:description" content="Especialista nos tamanhos PP, P e M. Petrolina e Salgueiro-PE." />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* NAV */}
      <nav style={styles.nav}>
        <a href="/" style={styles.logo}>arraseane</a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={styles.hamburger} aria-label="Menu">
          <span style={styles.bar}></span>
          <span style={styles.bar}></span>
          <span style={styles.bar}></span>
        </button>
        <div style={{ ...styles.navLinks, ...(menuOpen ? styles.navOpen : {}) }}>
          {['Início','Sobre','Catálogo','Lojas','Contato'].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace('í','i').replace('á','a').replace('ó','o')}`}
               style={styles.navLink} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={styles.navCta}>Comprar agora</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="inicio" style={styles.hero}>
        <div style={styles.heroInner}>
          <span style={styles.heroEyebrow}>Petrolina & Salgueiro — PE</span>
          <h1 style={styles.heroTitle}>
            Moda que<br />
            <em style={styles.heroEm}>arrasa</em> em você
          </h1>
          <p style={styles.heroSub}>Especialista nos tamanhos PP, P e M. Peças que valorizam cada corpo com estilo e atitude.</p>
          <div style={styles.heroBtns}>
            <a href="#catalogo" style={styles.btnPrimary}>Ver catálogo</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={styles.btnSecondary}>Falar no WhatsApp</a>
          </div>
          <div style={styles.heroStats}>
            {[['53,7 mil','seguidores'],['2','lojas físicas'],['PP ao M','tamanhos']].map(([n,l]) => (
              <div key={l} style={styles.stat}>
                <span style={styles.statNum}>{n}</span>
                <span style={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={styles.heroDeco}>
          <div style={styles.decoCircle1}></div>
          <div style={styles.decoCircle2}></div>
          <div style={styles.logoMark}>
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="58" stroke="#D6699A" strokeWidth="1.5"/>
              <text x="60" y="80" textAnchor="middle" fontFamily="Cormorant Garamond, serif"
                fontSize="72" fill="#D6699A" fontWeight="500">A</text>
            </svg>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.sobreGrid}>
            <div>
              <span style={styles.eyebrow}>Quem somos</span>
              <h2 style={styles.h2}>Uma loja feita para <em style={{ fontStyle:'italic', color:'var(--rose-deep)' }}>todas</em></h2>
              <p style={styles.body}>A Arraseane nasceu da vontade de oferecer moda bonita, acessível e pensada para corpos reais. Especializadas nos tamanhos PP, P e M, nossas peças foram escolhidas a dedo pela CEO Andreza Bezerra para que toda mulher se sinta confiante e estilosa.</p>
              <p style={{ ...styles.body, marginTop: '1rem' }}>Com lojas físicas em Petrolina e Salgueiro-PE, estamos prontas para receber você com atendimento personalizado e um ambiente pensado para a sua experiência.</p>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" style={{ ...styles.btnPrimary, display:'inline-block', marginTop:'1.5rem' }}>Ver no Instagram</a>
            </div>
            <div style={styles.sobreFotoBox}>
              <div style={styles.sobreFoto}>
                <div style={styles.sobreFotoInner}>
                  <span style={{ fontSize:'4rem' }}>👗</span>
                  <p style={{ color:'var(--muted)', fontSize:'0.875rem', marginTop:'0.5rem' }}>Foto da loja</p>
                </div>
              </div>
              <div style={styles.sobreTag}>
                <span style={{ fontSize:'1.25rem' }}>💖</span>
                <span style={{ fontWeight:500 }}>+53 mil clientes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section id="catalogo" style={{ ...styles.section, background:'var(--lilac)', background:'#FBF0F6' }}>
        <div style={styles.container}>
          <span style={styles.eyebrow}>Nossos produtos</span>
          <h2 style={styles.h2}>Catálogo</h2>
          <p style={{ ...styles.body, marginBottom:'2rem' }}>Peças novas toda semana. Tamanhos PP, P e M.</p>

          <div style={styles.filtros}>
            {categorias.map(c => (
              <button key={c} onClick={() => setFiltro(c)}
                style={{ ...styles.filtroBtn, ...(filtro === c ? styles.filtroBtnAtivo : {}) }}>{c}</button>
            ))}
          </div>

          <div style={styles.prodGrid}>
            {produtosFiltrados.map(p => (
              <div key={p.id} style={styles.prodCard}>
                <div style={styles.prodImg}>
                  <span style={{ fontSize:'3rem' }}>👗</span>
                </div>
                <div style={styles.prodInfo}>
                  <span style={styles.prodCat}>{p.categoria}</span>
                  <h3 style={styles.prodNome}>{p.nome}</h3>
                  <div style={styles.prodTamanhos}>
                    {p.tamanhos.map(t => <span key={t} style={styles.tamanho}>{t}</span>)}
                  </div>
                  <div style={styles.prodFooter}>
                    <span style={styles.prodPreco}>{p.preco}</span>
                    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={styles.prodBtn}>Pedir</a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign:'center', marginTop:'2.5rem' }}>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" style={styles.btnPrimary}>Ver mais no Instagram</a>
          </div>
        </div>
      </section>

      {/* LOJAS */}
      <section id="lojas" style={styles.section}>
        <div style={styles.container}>
          <span style={styles.eyebrow}>Onde nos encontrar</span>
          <h2 style={styles.h2}>Nossas lojas</h2>
          <div style={styles.lojasGrid}>
            {[
              { cidade:'Petrolina — PE', end:'Consulte endereço completo via WhatsApp', hr:'Seg–Sáb: 9h às 19h', link: WHATSAPP },
              { cidade:'Salgueiro — PE', end:'Consulte endereço completo via WhatsApp', hr:'Seg–Sáb: 9h às 19h', link: WHATSAPP },
            ].map(l => (
              <div key={l.cidade} style={styles.lojaCard}>
                <div style={styles.lojaIcon}>📍</div>
                <h3 style={{ ...styles.h3, marginBottom:'0.5rem' }}>{l.cidade}</h3>
                <p style={{ color:'var(--muted)', fontSize:'0.875rem', marginBottom:'0.25rem' }}>{l.end}</p>
                <p style={{ color:'var(--muted)', fontSize:'0.875rem', marginBottom:'1.25rem' }}>🕐 {l.hr}</p>
                <a href={l.link} target="_blank" rel="noopener noreferrer" style={styles.btnPrimary}>Como chegar</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" style={{ ...styles.section, background:'#FBF0F6' }}>
        <div style={{ ...styles.container, maxWidth:'640px' }}>
          <span style={styles.eyebrow}>Fale conosco</span>
          <h2 style={styles.h2}>Entre em contato</h2>
          <p style={{ ...styles.body, marginBottom:'2rem' }}>Mande sua dúvida, peça uma peça específica ou saiba mais sobre nossa coleção.</p>

          {enviado ? (
            <div style={styles.successBox}>
              <span style={{ fontSize:'2rem' }}>💖</span>
              <p style={{ fontWeight:500, marginTop:'0.5rem' }}>Redirecionando para o WhatsApp...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Seu nome *</label>
                <input style={styles.input} type="text" placeholder="Ex: Maria Silva"
                  value={form.nome} onChange={e => setForm({...form, nome: e.target.value})} required />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>WhatsApp *</label>
                <input style={styles.input} type="tel" placeholder="(87) 99999-9999"
                  value={form.telefone} onChange={e => setForm({...form, telefone: e.target.value})} required />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Mensagem</label>
                <textarea style={{ ...styles.input, height:'100px', resize:'vertical' }}
                  placeholder="Qual peça você procura? Alguma dúvida?"
                  value={form.mensagem} onChange={e => setForm({...form, mensagem: e.target.value})} />
              </div>
              <button type="submit" style={{ ...styles.btnPrimary, width:'100%', padding:'1rem', fontSize:'1rem' }}>
                Enviar via WhatsApp
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.footerGrid}>
            <div>
              <span style={{ ...styles.logo, fontSize:'1.5rem' }}>arraseane</span>
              <p style={{ color:'rgba(255,255,255,0.6)', fontSize:'0.875rem', marginTop:'0.75rem', maxWidth:'240px' }}>
                Moda feminina especialista nos tamanhos PP, P e M. Petrolina e Salgueiro-PE.
              </p>
            </div>
            <div>
              <p style={styles.footerTitle}>Links</p>
              {['Catálogo','Sobre','Lojas','Contato'].map(l => (
                <a key={l} href={`#${l.toLowerCase().replace('á','a').replace('ó','o')}`}
                   style={styles.footerLink}>{l}</a>
              ))}
            </div>
            <div>
              <p style={styles.footerTitle}>Redes sociais</p>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" style={styles.footerLink}>Instagram</a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={styles.footerLink}>WhatsApp</a>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'0.75rem' }}>
              © {new Date().getFullYear()} Arraseane Store. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={styles.waFloat} aria-label="Falar no WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  )
}

const styles = {
  nav: { position:'sticky', top:0, zIndex:100, background:'rgba(253,247,250,0.92)', backdropFilter:'blur(12px)', borderBottom:'1px solid rgba(210,130,170,0.15)', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 2rem' },
  logo: { fontFamily:'Cormorant Garamond, serif', fontSize:'1.75rem', fontWeight:600, color:'var(--charcoal)', letterSpacing:'0.05em' },
  hamburger: { display:'none', flexDirection:'column', gap:'5px', padding:'4px' },
  bar: { display:'block', width:'22px', height:'1.5px', background:'var(--charcoal)' },
  navLinks: { display:'flex', alignItems:'center', gap:'2rem' },
  navOpen: {},
  navLink: { fontSize:'0.875rem', color:'var(--muted)', transition:'color 0.2s', letterSpacing:'0.02em' },
  navCta: { background:'var(--rose-deep)', color:'white', padding:'0.5rem 1.25rem', borderRadius:'100px', fontSize:'0.875rem', fontWeight:500, transition:'opacity 0.2s' },

  hero: { minHeight:'90vh', display:'flex', alignItems:'center', padding:'6rem 2rem 4rem', maxWidth:'1200px', margin:'0 auto', gap:'4rem', position:'relative' },
  heroInner: { flex:1 },
  heroEyebrow: { display:'inline-block', fontSize:'0.75rem', fontWeight:500, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--rose-deep)', marginBottom:'1.5rem' },
  heroTitle: { fontFamily:'Cormorant Garamond, serif', fontSize:'clamp(3rem,7vw,5.5rem)', fontWeight:500, lineHeight:1.05, color:'var(--charcoal)', marginBottom:'1.5rem' },
  heroEm: { fontStyle:'italic', color:'var(--rose-deep)' },
  heroSub: { fontSize:'1.125rem', color:'var(--muted)', lineHeight:1.7, maxWidth:'480px', marginBottom:'2.5rem' },
  heroBtns: { display:'flex', gap:'1rem', flexWrap:'wrap', marginBottom:'3rem' },
  btnPrimary: { display:'inline-block', background:'var(--rose-deep)', color:'white', padding:'0.75rem 1.75rem', borderRadius:'100px', fontSize:'0.9rem', fontWeight:500, transition:'opacity 0.2s' },
  btnSecondary: { display:'inline-block', border:'1.5px solid var(--rose-deep)', color:'var(--rose-deep)', padding:'0.75rem 1.75rem', borderRadius:'100px', fontSize:'0.9rem', fontWeight:500 },
  heroStats: { display:'flex', gap:'2.5rem', flexWrap:'wrap' },
  stat: { display:'flex', flexDirection:'column' },
  statNum: { fontFamily:'Cormorant Garamond, serif', fontSize:'1.75rem', fontWeight:600, color:'var(--charcoal)' },
  statLabel: { fontSize:'0.75rem', color:'var(--muted)', letterSpacing:'0.05em' },
  heroDeco: { flex:'0 0 340px', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', minHeight:'340px' },
  decoCircle1: { position:'absolute', width:'280px', height:'280px', borderRadius:'50%', background:'rgba(242,167,195,0.18)', top:'10%', left:'10%' },
  decoCircle2: { position:'absolute', width:'200px', height:'200px', borderRadius:'50%', background:'rgba(214,105,154,0.12)', bottom:'15%', right:'15%' },
  logoMark: { position:'relative', zIndex:1 },

  section: { padding:'5rem 2rem' },
  container: { maxWidth:'1100px', margin:'0 auto' },
  eyebrow: { display:'inline-block', fontSize:'0.75rem', fontWeight:500, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--rose-deep)', marginBottom:'0.75rem' },
  h2: { fontFamily:'Cormorant Garamond, serif', fontSize:'clamp(2rem,4vw,3rem)', fontWeight:500, lineHeight:1.15, marginBottom:'1.25rem', color:'var(--charcoal)' },
  h3: { fontFamily:'Cormorant Garamond, serif', fontSize:'1.5rem', fontWeight:500, color:'var(--charcoal)' },
  body: { fontSize:'1rem', color:'var(--muted)', lineHeight:1.8 },

  sobreGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center' },
  sobreFotoBox: { position:'relative' },
  sobreFoto: { background:'rgba(242,167,195,0.15)', borderRadius:'24px', aspectRatio:'4/5', display:'flex', alignItems:'center', justifyContent:'center' },
  sobreFotoInner: { textAlign:'center' },
  sobreTag: { position:'absolute', bottom:'-1rem', left:'-1rem', background:'white', borderRadius:'12px', padding:'0.75rem 1.25rem', display:'flex', alignItems:'center', gap:'0.5rem', boxShadow:'0 4px 20px rgba(180,90,140,0.12)', fontSize:'0.9rem' },

  filtros: { display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'2rem' },
  filtroBtn: { padding:'0.4rem 1rem', borderRadius:'100px', fontSize:'0.85rem', color:'var(--muted)', background:'white', border:'1px solid rgba(210,130,170,0.3)', cursor:'pointer', transition:'all 0.2s' },
  filtroBtnAtivo: { background:'var(--rose-deep)', color:'white', border:'1px solid var(--rose-deep)' },

  prodGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))', gap:'1.5rem' },
  prodCard: { background:'white', borderRadius:'16px', overflow:'hidden', border:'1px solid rgba(210,130,170,0.15)', transition:'transform 0.2s' },
  prodImg: { background:'rgba(242,167,195,0.15)', aspectRatio:'3/4', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3rem' },
  prodInfo: { padding:'1rem 1.25rem' },
  prodCat: { fontSize:'0.7rem', textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--rose-deep)', fontWeight:500 },
  prodNome: { fontFamily:'Cormorant Garamond, serif', fontSize:'1.1rem', fontWeight:500, color:'var(--charcoal)', margin:'0.25rem 0 0.5rem' },
  prodTamanhos: { display:'flex', gap:'0.25rem', marginBottom:'0.75rem' },
  tamanho: { fontSize:'0.7rem', padding:'2px 8px', background:'rgba(242,167,195,0.2)', borderRadius:'4px', color:'var(--rose-deep)', fontWeight:500 },
  prodFooter: { display:'flex', alignItems:'center', justifyContent:'space-between' },
  prodPreco: { fontWeight:500, color:'var(--charcoal)', fontSize:'0.95rem' },
  prodBtn: { background:'var(--rose-deep)', color:'white', padding:'0.35rem 1rem', borderRadius:'100px', fontSize:'0.8rem', fontWeight:500 },

  lojasGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1.5rem', marginTop:'2rem' },
  lojaCard: { background:'white', borderRadius:'16px', padding:'2rem', border:'1px solid rgba(210,130,170,0.15)', textAlign:'center' },
  lojaIcon: { fontSize:'2.5rem', marginBottom:'1rem' },

  form: { display:'flex', flexDirection:'column', gap:'1.25rem' },
  formGroup: { display:'flex', flexDirection:'column', gap:'0.4rem' },
  label: { fontSize:'0.875rem', fontWeight:500, color:'var(--charcoal)' },
  input: { padding:'0.75rem 1rem', borderRadius:'10px', border:'1.5px solid rgba(210,130,170,0.3)', fontSize:'0.95rem', fontFamily:'DM Sans, sans-serif', outline:'none', background:'white', color:'var(--charcoal)' },
  successBox: { background:'white', borderRadius:'16px', padding:'3rem', textAlign:'center', border:'1px solid rgba(210,130,170,0.2)' },

  footer: { background:'var(--charcoal)', padding:'4rem 2rem 2rem' },
  footerGrid: { maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:'3rem', marginBottom:'3rem' },
  footerTitle: { fontSize:'0.75rem', fontWeight:500, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'1rem' },
  footerLink: { display:'block', fontSize:'0.875rem', color:'rgba(255,255,255,0.6)', marginBottom:'0.5rem', transition:'color 0.2s' },
  footerBottom: { maxWidth:'1100px', margin:'0 auto', borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:'1.5rem' },

  waFloat: { position:'fixed', bottom:'1.75rem', right:'1.75rem', width:'56px', height:'56px', borderRadius:'50%', background:'#25D366', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 16px rgba(37,211,102,0.4)', zIndex:999, transition:'transform 0.2s' },
}
