import darkWordmark from "@/assets/fofa-one/wordmark-dark.png"
import lightWordmark from "@/assets/fofa-one/wordmark-light.png"
import mark from "@/assets/fofa-one/mark.png"
import { useT } from "@/lib/use-t"
import { useApp } from "@/store/app"

export function WorkspaceBrand({ expanded }: { expanded: boolean }) {
  const t = useT()
  const version = useApp(state => state.meta?.version)
  return <div className="wb-brand fofa-brand" title={t("app.name")} aria-label={t("app.name")}>
    {expanded ? <>
      <img className="fofa-wordmark light-wordmark" src={lightWordmark} alt={t("app.name")} />
      <img className="fofa-wordmark dark-wordmark" src={darkWordmark} alt={t("app.name")} />
      {version && <span className="fofa-build-version">{version}</span>}
    </> : <img className="fofa-compact-mark" src={mark} alt={t("app.name")} />}
  </div>
}
