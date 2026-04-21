export default function Home() {
  return (
    <section>
      <h1>claude-stage</h1>
      <p>
        Starter SPA wired into Netlify + GitHub. Tell Claude to add pages, components,
        APIs or game mechanics — push, and the deploy flows automatically.
      </p>
      <ul>
        <li>React + TypeScript + react-router</li>
        <li>Vite dev server with HMR</li>
        <li>SPA fallback configured in <code>netlify.toml</code></li>
        <li>GitHub → Netlify auto-deploy on push to <code>main</code></li>
      </ul>
    </section>
  )
}
