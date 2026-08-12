import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  return (
    <main className="grid min-h-svh place-items-center bg-bg px-6 text-fg">
      <div className="w-full max-w-sm space-y-4 rounded-xl border border-line bg-surface p-6">
        <h1 className="font-display text-2xl">Entrar</h1>
        <p className="text-sm text-muted">Acceso opcional. El perfil es público.</p>
        {authEnabled ? (
          GROK_PROVIDERS.map((p) => (
            <button
              key={p.providerId}
              type="button"
              onClick={() => signIn(p.providerId, { callbackURL: "/" })}
              className="w-full rounded-lg border border-line px-4 py-2.5 text-sm hover:bg-bg"
            >
              Continuar con {p.label}
            </button>
          ))
        ) : (
          <p className="text-sm text-muted">El inicio de sesión está desactivado.</p>
        )}
        <Link to="/" className="block text-center text-sm text-muted hover:text-fg">
          Volver al perfil
        </Link>
      </div>
    </main>
  );
}
