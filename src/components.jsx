import React from 'react';
import { contacts, projects, skills, stacks } from './data';

function Icon({ name }) {
  return <i data-lucide={name} aria-hidden="true" />;
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function Header({ darkMode, menuOpen, onToggleTheme, onToggleMenu }) {
  const links = [
    ['#inicio', 'Início'],
    ['#sobre', 'Sobre'],
    ['#formacao', 'Formação'],
    ['#projetos', 'Projetos'],
    ['#habilidades', 'Habilidades'],
    ['#contato', 'Contato'],
  ];

  return (
    <header className="header">
      <div className="container nav-container">
        <a className="logo" href="#inicio">LF<span>.</span></a>
        <button className="menu-toggle" type="button" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={onToggleMenu}>
          <Icon name={menuOpen ? 'x' : 'menu'} />
        </button>
        <nav className={`navigation${menuOpen ? ' active' : ''}`}>
          {links.map(([href, label]) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'} aria-pressed={darkMode} onClick={onToggleTheme}>
            <Icon name={darkMode ? 'sun' : 'moon'} />
            <span className="theme-toggle-label">{darkMode ? 'Modo claro' : 'Modo escuro'}</span>
          </button>
          <button className="btn btn-light btn-header" type="button" onClick={() => window.print()}>
            <Icon name="download" />
            Currículo PDF
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-content">
        <div className="hero-text">
          <span className="tag">PORTFÓLIO PROFISSIONAL</span>
          <p className="greeting">Olá, meu nome é</p>
          <h1>Luis Fernando<br /><span>Santos Sampaio</span></h1>
          <h2>Tecnologia, Dados e Desenvolvimento</h2>
          <p className="hero-description">Desenvolvedor Full-Stack em formação, criando soluções digitais com React, Node.js, Python e análise de dados.</p>
          <div className="hero-buttons">
            <a href="#projetos" className="btn btn-primary">Conhecer projetos <Icon name="arrow-right" /></a>
            <a href="#contato" className="btn btn-outline">Entrar em contato</a>
          </div>
          <div className="hero-location"><Icon name="map-pin" />São Luís - Maranhão</div>
        </div>
        <div className="hero-card">
          <div className="card-icon"><Icon name="chart-no-axes-combined" /></div>
          <span className="card-label">PERFIL PROFISSIONAL</span>
          <h3>Tecnologia & Dados</h3>
          <div className="profile-item"><Icon name="graduation-cap" /><div><strong>Formação</strong><p>Análise e Desenvolvimento de Sistemas</p></div></div>
          <div className="profile-item"><Icon name="code" /><div><strong>Desenvolvimento</strong><p>Projetos e aplicações digitais</p></div></div>
          <div className="profile-item"><Icon name="bar-chart-3" /><div><strong>Área de interesse</strong><p>Análise de dados e dashboards</p></div></div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const details = [
    ['map-pin', 'Localização', 'São Luís - MA'],
    ['graduation-cap', 'Instituição', 'Universidade CEUMA'],
    ['calendar', 'Conclusão prevista', 'Junho de 2028'],
    ['target', 'Área de interesse', 'Dados e Tecnologia'],
  ];

  return (
    <section className="section" id="sobre">
      <div className="container">
        <SectionHeading eyebrow="SOBRE MIM" title="Conheça minha trajetória" />
        <div className="about-content">
          <div className="about-text">
            <p>Sou estudante de Análise e Desenvolvimento de Sistemas na Universidade CEUMA, com participação em projetos acadêmicos e desenvolvimento de soluções tecnológicas.</p>
            <p>Tenho interesse em aplicar tecnologia para organizar informações, melhorar processos e apoiar a tomada de decisões.</p>
            <p>Busco uma oportunidade profissional para desenvolver minhas habilidades, adquirir experiência e contribuir com responsabilidade, dedicação e disposição para aprender.</p>
          </div>
          <div className="about-details">
            {details.map(([icon, label, value]) => <div className="detail" key={label}><Icon name={icon} /><div><small>{label}</small><strong>{value}</strong></div></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-gray" id="formacao">
      <div className="container">
        <SectionHeading eyebrow="FORMAÇÃO ACADÊMICA" title="Minha formação" />
        <div className="education-card">
          <div className="education-icon"><Icon name="graduation-cap" /></div>
          <div><span className="status">EM ANDAMENTO</span><h3>Análise e Desenvolvimento de Sistemas</h3><p>Universidade CEUMA</p><small>Previsão de conclusão: Junho de 2028</small></div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projetos">
      <div className="container">
        <SectionHeading eyebrow="EXPERIÊNCIA PRÁTICA" title="Projetos desenvolvidos"><p>Experiências acadêmicas e independentes na área de tecnologia.</p></SectionHeading>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className={`project-card${project.featured ? ' project-card-featured' : ''}`} key={project.title}>
              <div className="project-icon"><Icon name={project.icon} /></div>
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-meta">{project.meta.map((item) => <span key={item}>{item}</span>)}</div>
              {project.links && <div className="project-actions">{project.links.map(([href, label]) => <a href={href} target="_blank" rel="noreferrer" key={href}>{label} <span aria-hidden="true">↗</span></a>)}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-gray" id="habilidades">
      <div className="container">
        <SectionHeading eyebrow="COMPETÊNCIAS" title="Conhecimentos e interesses" />
        <div className="skills-grid">{skills.map(([icon, label]) => <div className="skill" key={label}><Icon name={icon} /><span>{label}</span></div>)}</div>
        <div className="stack-showcase" aria-label="Stacks de tecnologia">
          {stacks.map((group) => <div className={`stack-group${group.featured ? ' stack-frontend' : ''}`} key={group.title}>
            <h3>{group.title}</h3>
            <div className="stack-tags">{group.items.map(([slug, label]) => <div className="skill stack-skill" key={label}><img className="stack-tech-icon" src={`https://cdn.simpleicons.org/${slug}/174b83`} alt="" />{label}</div>)}</div>
          </div>)}
        </div>
        <div className="interest-box"><Icon name="chart-no-axes-combined" /><div><h3>Interesse em Business Intelligence</h3><p>Interesse em desenvolver conhecimentos em análise de dados, planilhas, visualização de informações e criação de dashboards para apoiar decisões.</p></div></div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contato">
      <div className="container">
        <SectionHeading eyebrow="CONTATO" title="Vamos conversar?"><p>Estou aberto a oportunidades de estágio e posições de entrada nas áreas de dados e tecnologia.</p></SectionHeading>
        <div className="contact-grid">
          {contacts.map(([icon, label, value, href]) => <a href={href} className="contact-card" target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" key={label}>
            {label === 'GitHub' ? <span className="contact-card-icon"><img src="https://cdn.simpleicons.org/github/174b83" alt="" /></span> : <Icon name={icon} />}
            <div><small>{label}</small><strong>{value}</strong></div>
          </a>)}
        </div>
        <div className="contact-actions"><button className="btn btn-primary" type="button" onClick={() => window.print()}><Icon name="download" />Baixar currículo em PDF</button><a href="mailto:luis252fernando@gmail.com" className="btn btn-outline-dark"><Icon name="send" />Enviar e-mail</a></div>
      </div>
    </section>
  );
}

export { Icon, SectionHeading, Header, Hero, About, Education, Projects, Skills, Contact };
