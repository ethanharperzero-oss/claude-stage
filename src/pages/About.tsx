export default function About() {
  return (
    <section>
      <h2>About</h2>
      <p>
        This page exists only to prove client-side routing works after a hard refresh.
        Navigate to <code>/about</code>, reload the browser — you stay here instead of
        hitting a 404. That's the job of the <code>/*</code> → <code>/index.html</code>
        redirect in <code>netlify.toml</code>.
      </p>
    </section>
  )
}
