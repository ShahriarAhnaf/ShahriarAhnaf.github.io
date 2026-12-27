import { ArrowDown, ArrowRight, ArrowUpRight, CodeXml, FileText, BookOpen, Cpu, Terminal } from 'lucide-react';
import { Experience } from './experience';
import { getPosts, formatDate } from '../lib/posts';

const github = 'https://github.com/ShahriarAhnaf';
const resume = `${github}/resume/blob/embedded/Ahnaf_Shahriar_Resume.pdf`;

function CpuPipeline() {
  const stages = [{ name: 'IF', label: 'Fetch' }, { name: 'ID', label: 'Decode' }, { name: 'EX', label: 'Execute' }, { name: 'MEM', label: 'Memory' }, { name: 'WB', label: 'Write back' }];
  return <div className="cpu-diagram" role="img" aria-label="Five-stage CPU pipeline: instruction fetch, decode, execute, memory, and write back, with a forwarding path.">
    <div className="diagram-heading"><span><Cpu size={16} /> CeePeeU architecture</span><span>5-stage pipeline</span></div>
    <div className="pipeline">{stages.map((stage, i) => <div className="pipeline-unit" key={stage.name}><div className={`pipeline-stage stage-${i}`}>{stage.name}</div><span>{stage.label}</span>{i < 4 && <ArrowRight className="pipeline-arrow" size={14} />}</div>)}</div>
    <div className="forwarding-path"><span>Data forwarding</span></div>
    <div className="diagram-bottom"><span><span className="diagram-dot" /> PYNQ FPGA</span><span>Verilog / RISC-V</span></div>
  </div>;
}

export default function Home() {
  const posts = getPosts().slice(0, 2);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': 'https://shahriarahnaf.github.io/#person',
      name: 'Ahnaf Shahriar',
      url: 'https://shahriarahnaf.github.io/',
      image: 'https://shahriarahnaf.github.io/images/ahnaf.jpg',
      jobTitle: 'Cofounder & CTO',
      worksFor: { '@type': 'Organization', name: 'Simantic', url: 'https://simantic.com/' },
      sameAs: [github, 'https://www.linkedin.com/in/ahnaf-s', 'https://x.com/enough_ahnaf', 'https://www.ycombinator.com/founders/ahnaf-shahriar'],
    }) }} />
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="#" aria-label="Ahnaf, home">Ahnaf<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a href="/blog/">Writing</a></nav>
      <a className="contact-link" href="mailto:founders@simantic.dev">Let's talk <ArrowUpRight size={17} /></a>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="intro-line"><span className="status-dot" /> Ahnaf Shahriar <span className="intro-role">Founder & engineer</span></div>
          <h1 id="hero-title">I learn<br />by building.</h1>
          <p className="hero-description">I’m Ahnaf Shahriar, cofounder & CTO at <a href="https://simantic.dev" target="_blank" rel="noreferrer">Simantic</a>.<br />I build tools that help engineers and AI agents test firmware in simulation.</p>
          <div className="hero-actions"><a className="button-primary" href="#work">Explore my work <ArrowDown size={17} /></a><a className="github-link" href={github} target="_blank" rel="noreferrer"><CodeXml size={18} /> GitHub <ArrowUpRight size={15} /></a></div>
        </div>
        <div className="hero-art"><img src="/images/silicon-hero.jpg" alt="Exploded silver microprocessor assembly with a cobalt silicon core" width="1536" height="1024" fetchPriority="high" /><span className="art-caption"><span /> Software starts somewhere.</span></div>
        <div className="hero-bottom"><span>Firmware. Computer architecture. Learning by doing.</span><a className="yc-badge" href="https://www.ycombinator.com/companies/simantic" target="_blank" rel="noreferrer"><span>Y</span> Y Combinator <b>F26</b><ArrowUpRight size={14} /></a><a className="scroll-link" href="#work">Scroll to explore <ArrowDown size={15} /></a></div>
      </section>

      <div className="company-strip"><span>Built with teams at</span><div><span className="brand-logo brand-neuralink"><img src="/images/companies/neuralink.png" alt="Neuralink" width="36" height="36" /></span><span className="brand-logo brand-tesla"><img src="/images/companies/tesla.svg" alt="Tesla" width="36" height="36" /></span><span className="brand-logo brand-onsemi"><img src="/images/companies/onsemi.svg" alt="onsemi" width="115" height="21" /></span><span className="brand-logo brand-nxp"><img src="/images/companies/nxp.svg" alt="NXP" width="83" height="28" /></span><span className="brand-logo brand-ford"><img src="/images/companies/ford.svg" alt="Ford" width="90" height="90" /></span></div></div>

      <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
        <div className="section-heading"><h2 id="work-title">Ideas, made real.</h2><span>A selection of things I’ve built</span></div>
        <a className="simantic-feature" href="https://simantic.dev" target="_blank" rel="noreferrer">
          <div><span className="current-label"><span className="status-dot" /> What I’m building now</span><h3>Simantic<ArrowUpRight /></h3><p>Firmware simulation for AI agents.<br />Build and test before the hardware exists.</p><span className="feature-footer">Cofounder & CTO <span>YC Fall 2026</span></span></div>
          <div className="simantic-right"><div className="simulation-flow" aria-label="Firmware goes into virtual hardware and produces observable results"><span>Firmware</span><ArrowRight size={14} /><span>Virtual hardware</span><ArrowRight size={14} /><span>Observe</span></div><div className="simantic-statement">The physical world.<br />Now programmable.</div><span className="simantic-visit">Meet Simantic <ArrowUpRight size={17} /></span></div>
        </a>
        <a className="project-card capstone-feature" href="/blog/ridesafe-ece498-capstone/">
          <div className="project-info"><span className="section-kicker">Waterloo ECE 498 capstone · Team project</span><h3>RideSafe</h3><p>A bicycle blind-spot monitor with radar, camera detection, and handlebar feedback. My work with Bassam focused on the camera, object detection, display, and mobile connectivity.</p><div className="project-tags"><span>Embedded systems</span><span>Computer vision</span><span>Bluetooth LE</span></div><span className="post-read">Read the capstone story</span></div>
          <img src="/images/blog/ridesafe-rear-module.jpg" alt="RideSafe's camera, rear enclosure, and light strip mounted on a bicycle rack" width="1060" height="1416" loading="lazy" />
        </a>
        <div className="featured-projects">
          <a href="/blog/cubesolver-model-and-animation/" className="project-card">
            <div className="project-visual cube-visual"><img src="/images/cube-demo.png" alt="CubeSolver running in OpenGL, showing a colorful Rubik’s cube and rotation controls" width="1598" height="1052" loading="lazy" /><span className="visual-label">The real thing, running in OpenGL</span></div>
            <div className="project-info"><div className="project-title"><h3>Cube Solver</h3><BookOpen size={23} /></div><p>A Rubik’s cube, solved from the bits up. How I represented a cube using bit shifts and brought it to life in OpenGL.</p><div className="project-tags"><span>C++</span><span>OpenGL</span><span>Algorithms</span></div><span className="post-read">Read the project story</span></div>
          </a>
          <a href={`${github}/CeePeeU`} target="_blank" rel="noreferrer" className="project-card">
            <div className="project-visual cpu-visual"><CpuPipeline /></div>
            <div className="project-info"><div className="project-title"><h3>CeePeeU</h3><ArrowUpRight size={23} /></div><p>A processor, built from scratch. A five-stage pipelined CPU in Verilog, brought to life on a PYNQ FPGA.</p><div className="project-tags"><span>Verilog</span><span>Computer architecture</span><span>FPGA</span></div></div>
          </a>
        </div>
        <div className="more-projects">
          <a href={`${github}/Vhdl-compiler`} target="_blank" rel="noreferrer"><span className="small-project-icon"><CodeXml size={25} /></span><div><h3>VHDL Compiler</h3><p>From circuit descriptions to synthesized logic and waveforms.</p><span>Java / Compilers</span></div><ArrowUpRight size={21} /></a>
          <a href="/blog/what-building-a-lil-virtual-machine-taught-me/"><span className="small-project-icon"><Terminal size={24} /></span><div><h3>LC-3 Virtual Machine</h3><p>What I learned about memory, instruction decoding, and debugging by building an emulator.</p><span>C / Emulation · Read the project story</span></div><BookOpen size={21} /></a>
        </div>
        <div className="work-bottom"><span>There’s more where that came from.</span><a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="experience-section" id="experience" aria-labelledby="experience-title"><div className="section-wrap experience-layout"><div className="experience-intro"><span className="section-kicker">Experience & internships</span><h2 id="experience-title">Learn by{' '}<br />building.</h2><p>From wireless chips to neural interfaces. Different systems, the same curiosity about what makes them work.</p><a className="text-link" href={resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={16} /></a><span className="resume-date">Updated · February 2026</span></div><Experience /></div></section>

      <section className="about-section section-wrap" id="about" aria-labelledby="about-title"><div className="about-heading"><span className="section-kicker">A little about me</span><h2 id="about-title">Serious about systems.<br />Always curious.</h2><div className="about-photo"><img src="/images/ahnaf.jpg" alt="Ahnaf working on a laptop beside the water" width="200" height="200" loading="lazy" /><div><span>Ahnaf Shahriar</span><span>Occasionally touching grass.</span></div></div></div><div className="about-copy"><p>I like understanding things all the way down. Building a small virtual machine helped me understand what a program needs from a computer. A cube solver gave me a reason to think carefully about how I represented a physical object in code.</p><p>At Waterloo, I worked with four teammates on <a href="/blog/ridesafe-ece498-capstone/">RideSafe</a>, a cycling-safety capstone that brought cameras, radar, wireless communication, and rider feedback together on a bicycle.</p><p>Now I’m building <a href="https://simantic.dev" target="_blank" rel="noreferrer">Simantic</a> with Seungmin Hong. I work on making hardware behavior available in software so engineers and AI agents can test firmware in simulation. I write about the projects and mistakes that help me understand these systems.</p><p className="about-aside">Fake computer engineer but I like making real things</p><div className="about-socials"><a href="https://x.com/enough_ahnaf" target="_blank" rel="noreferrer">X / Twitter <ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/ahnaf-s" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a><a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a></div></div></section>

      {posts.length > 0 && <section className="section-wrap" aria-labelledby="writing-title">
        <div className="section-heading"><h2 id="writing-title">Notes from the workbench.</h2><a href="/blog/">All writing</a></div>
        <div className="post-list">{posts.map((post) => <a className="post-preview" href={`/blog/${post.slug}/`} key={post.slug}><span className="post-meta"><time dateTime={post.date}>{formatDate(post.date)}</time><span>{post.minutes} min read</span></span><h3>{post.title}</h3><p>{post.description}</p><span className="post-read">Read post</span></a>)}</div>
      </section>}

      <section className="resources-section section-wrap" aria-labelledby="resources-title"><div className="section-heading"><h2 id="resources-title">The useful links.</h2><span>Less digging. More building.</span></div><div className="resource-grid"><a href={resume} target="_blank" rel="noreferrer"><FileText size={23} /><div><h3>Résumé</h3><p>PDF · February 2026</p></div><ArrowUpRight size={20} /></a><a href="https://simantic.dev/docs" target="_blank" rel="noreferrer"><BookOpen size={23} /><div><h3>Simantic docs</h3><p>Get a simulation running</p></div><ArrowUpRight size={20} /></a><a href="https://www.ycombinator.com/companies/simantic" target="_blank" rel="noreferrer"><span className="resource-y">Y</span><div><h3>YC founder profile</h3><p>Simantic · Fall 2026</p></div><ArrowUpRight size={20} /></a></div></section>

      <footer className="site-footer"><div className="footer-top"><span>Good things start with a conversation.</span><a href="mailto:founders@simantic.dev">Let’s build<br />something real.<ArrowUpRight /></a><div className="footer-links"><a href="mailto:founders@simantic.dev">founders@simantic.dev <ArrowUpRight size={16} /></a><a href="https://x.com/enough_ahnaf" target="_blank" rel="noreferrer">Find me on X <ArrowUpRight size={16} /></a></div></div><div className="footer-bottom"><a className="wordmark" href="#">Ahnaf<span>.</span></a><span>Always a work in progress.</span><a href="#">Back to top <ArrowUpRight size={15} /></a></div></footer>
    </main>
  </>;
}
