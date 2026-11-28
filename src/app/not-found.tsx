export default function NotFound() {
  return (
    <main id="main" className="shell grid min-h-dvh place-items-center py-24">
      <div>
        <p className="font-mono text-sm text-muted">~ $ cd this-page</p>
        <p className="mt-1 font-mono text-sm text-muted">zsh: no such file or directory</p>
        <h1 className="title-xl mt-8">Nothing lives here.</h1>
        {/* Full page load on purpose: keeps next/link out of the home route bundle (static export). */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="btn btn-ink mt-10">
          Back home
        </a>
      </div>
    </main>
  )
}
