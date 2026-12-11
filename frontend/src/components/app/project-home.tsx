import { ArrowRight, FolderOpen } from "lucide-react"
import { useT } from "@/lib/use-t"
import type { Project } from "@/lib/types"
import { relativeDay } from "@/lib/utils"
import { useApp } from "@/store/app"

export function ProjectHome({ project, inDialog = false, onVisit }: {
  project: Project
  inDialog?: boolean
  onVisit?: () => void
}) {
  const t = useT()
  const threads = useApp(s => s.threads)
  const current = useApp(s => s.activeId)
  const open = useApp(s => s.openThread)
  const recent = threads
    .filter(thread => thread.project_id === project.id && (inDialog || thread.id !== current) && !thread.archived)
    .sort((a, b) => b.last_active_at.localeCompare(a.last_active_at))
    .slice(0, 5)
  return (
    <div className="fofa-project-home wb-intro wb-home-column">
      <div className="wb-heading">
        <FolderOpen aria-hidden className="fofa-project-glyph" />
        <h1 id={inDialog ? undefined : "welcome-title"}>{project.name}</h1>
        {project.resolved_workdir && <p className="fofa-project-path">{project.resolved_workdir}</p>}
      </div>
      {recent.length > 0 && <ul className="fofa-project-threads" aria-label={t("palette.conversations")}>
        {recent.map(thread => <li key={thread.id}>
          <button type="button" onClick={() => { onVisit?.(); void open(thread.id) }}>
            <span>{thread.title || t("palette.untitled")}</span>
            <time dateTime={thread.last_active_at}>{relativeDay(thread.last_active_at, new Date(), t.locale)}</time>
            <ArrowRight aria-hidden size={14} />
          </button>
        </li>)}
      </ul>}
    </div>
  )
}
