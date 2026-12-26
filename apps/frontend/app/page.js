const appName = process.env.NEXT_PUBLIC_APP_NAME || 'platform-engineering-frontend';
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function Home() {
  return (
    <main>
      <div className="hero">
        <span className="badge">Platform Engineering / Next.js</span>
        <h1>{appName}</h1>
        <p>Génère une Internal Developer Platform complète pour une application microservices Next.js / Express</p>
        <p>
          Backend API : <a href={`${apiUrl}/health`}>{apiUrl}</a>
        </p>
        <div className="grid">
          <div className="card">
            <h2>Frontend</h2>
            <p>Next.js (App Router), port <code>3000</code>, healthcheck <code>/api/health</code>.</p>
          </div>
          <div className="card">
            <h2>Backend</h2>
            <p>Express, port <code>4000</code>, healthcheck <code>/health</code>.</p>
          </div>
          <div className="card">
            <h2>Plateforme</h2>
            <p>K3S + ArgoCD + Harbor + Vault, généré par Backstage.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
