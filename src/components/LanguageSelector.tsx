import { Link, useRouterState } from "@tanstack/react-router";
import { LANGUAGES, localizePath, saveLanguagePreference, useI18n, type Language } from "@/i18n";
import { Globe } from "lucide-react";
import { Fragment } from "react";

const SWITCH_LABELS: Record<Language, string> = {
  en: "Switch to English",
  es: "Cambiar a Español",
};

export function LanguageSelector({ className = "" }: { className?: string }) {
  const { lang } = useI18n();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider border border-bone/25 bg-ink/80 px-2 py-1 select-none backdrop-blur-sm ${className}`}
    >
      <Globe className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
      <div className="flex items-center">
        {LANGUAGES.map((target, i) => (
          <Fragment key={target}>
            {i > 0 && <span className="text-bone/30 px-0.5 font-light">/</span>}
            <Link
              to={localizePath(pathname, target)}
              search={true}
              hash={true}
              resetScroll={false}
              hashScrollIntoView={false}
              activeOptions={{ exact: true }}
              onClick={() => saveLanguagePreference(target)}
              hrefLang={target}
              aria-label={SWITCH_LABELS[target]}
              className={`px-1.5 py-0.5 transition-all duration-200 cursor-pointer ${
                lang === target
                  ? "bg-lime text-ink font-bold shadow-[0_0_8px_rgba(212,245,66,0.5)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {target.toUpperCase()}
            </Link>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
