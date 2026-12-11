import {
  DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, FolderOpen, Monitor } from "lucide-react"
import { useApp } from "@/store/app"
import { projectOf, useProjects } from "@/store/projects"
import { useT } from "@/lib/use-t"

/** The selected sidebar folder is a draft scope. A saved conversation
 * always belongs to its own project, even while browsing another folder. */
export function useWorkspaceProject() {
  const activeId = useApp(s => s.activeId)
  const threadProjectId = useApp(s => s.threads.find(thread => thread.id === s.activeId)?.project_id)
  const selectedId = useProjects(s => s.selectedId)
  const projects = useProjects(s => s.projects)
  const scopeId = activeId ? threadProjectId : selectedId
  return { activeId, projects, project: projectOf(projects, scopeId) }
}

export function WorkspaceScope() {
  const t = useT()
  const { activeId, projects, project } = useWorkspaceProject()
  const enabled = useApp(s => s.palette === "fofa")
  const restoring = useApp(s => s.meta?.startup === "restoring")
  const select = useApp(s => s.selectProject)
  if (!enabled) return null
  return (
    <div className="fofa-scope-tray">
      <span><Monitor aria-hidden size={14} />{t("workspace.device")}</span>
      <div className="fofa-scope-choice">
        <FolderOpen aria-hidden size={14} />
        {!activeId && projects.length > 0 ? <>
          <select aria-label={t("workspace.chooseProject")} value={project?.id ?? ""} disabled={restoring}
            onChange={event => void select(event.target.value || undefined)}>
            <option value="">{t("workspace.unbound")}</option>
            {projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <ChevronDown aria-hidden size={12} />
        </> : <span title={project?.resolved_workdir}>{project?.name ?? t("workspace.unbound")}</span>}
      </div>
    </div>
  )
}


/** Both controls change the scope of an unsent home draft. */
export function HomeScopeTabs() {
  const t = useT()
  const { projects, project } = useWorkspaceProject()
  const select = useApp(s => s.selectProject)
  return (
    <div data-no-drag className="fofa-scope-tabs" role="group" aria-label={t("workspace.chooseProject")}>
      <button type="button" aria-pressed={!project} data-testid={!project ? "thread-scope-direct" : undefined}
        onClick={() => void select(undefined)}>{t("header.directChat")}</button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" aria-pressed={Boolean(project)} disabled={!projects.length}
            data-testid={project ? "thread-project" : undefined}>
            {project?.name ?? t("workspace.projectChat")}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuRadioGroup value={project?.id ?? ""} onValueChange={id => void select(id)}>
            {projects.map(p => <DropdownMenuRadioItem key={p.id} value={p.id}>{p.name}</DropdownMenuRadioItem>)}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
