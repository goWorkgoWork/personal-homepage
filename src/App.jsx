const projects = [
  {
    name: '先驱者 pioneers',
    desc: 'React 应用，内置 PDF 文件修改器：加文字、旋转、删页、合并与下载。',
    link: 'https://github.com/goWorkgoWork/pioneers',
    tag: 'React · PDF 工具',
  },
  {
    name: '玉米楼 AI 办公室',
    desc: '多 AI 员工协作空间：Muse 总调度，DeepSeek、豆包、Gemini、ChatGPT、Claude、Grok 分工干活。',
    link: 'https://github.com/goWorkgoWork',
    tag: 'AI 智能体 · 3D 办公室',
  },
  {
    name: '安卓 AI 助手（规划中）',
    desc: '用 Kotlin 开发的手机 AI 智能体，能对话、看屏幕、点击确认，帮用户操作手机。',
    link: 'https://github.com/goWorkgoWork',
    tag: 'Kotlin · Accessibility',
  },
];

const skills = ['React', 'JavaScript', 'AI 智能体调度', 'GitHub', '产品想法落地'];

export default function App() {
  return (
    <main className="page">
      <nav className="nav">
        <span className="logo">刘行</span>
        <span>
          <a href="#about">关于</a>
          <a href="#projects">项目</a>
          <a href="#contact">联系</a>
        </span>
      </nav>
      <header className="hero">
        <p className="hello">你好，我是</p>
        <h1>刘行</h1>
        <p className="subtitle">把想法变成产品的人。正在用 AI 员工团队，一栋楼一栋楼地盖未来。</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">看我的项目</a>
          <a className="button" href="https://github.com/goWorkgoWork" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </header>
      <section id="about" className="section">
        <h2>关于我</h2>
        <p>
          我关注 AI 智能体与效率工具，喜欢把多个 AI 组织成一支能真正干活的团队：
          有人写文案、有人写代码、有人查热点，由总调度统一派活、汇总交付。
        </p>
        <div className="skills">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </section>
      <section id="projects" className="section">
        <h2>项目</h2>
        <div className="grid">
          {projects.map((project) => (
            <article className="card" key={project.name}>
              <p className="tag">{project.tag}</p>
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <a href={project.link} target="_blank" rel="noreferrer">查看 →</a>
            </article>
          ))}
        </div>
      </section>
      <section id="contact" className="section contact">
        <h2>联系我</h2>
        <p>最好的联系方式是 GitHub，欢迎来看看我的项目。</p>
        <a className="button primary" href="https://github.com/goWorkgoWork" target="_blank" rel="noreferrer">
          github.com/goWorkgoWork
        </a>
      </section>
      <footer>© 刘行 · 个人主页 v0.0.1 · React + Vite</footer>
    </main>
  );
}
