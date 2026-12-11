import { CalendarClock, FolderOpen, MessageSquarePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CommandGroup, CommandItem } from "@/components/ui/command"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { scheduleHeadline } from "@/lib/schedule-view"
import type { Project } from "@/lib/types"
import { useT } from "@/lib/use-t"
import { useApp } from "@/store/app"
import { useProjects } from "@/store/projects"
import { useScheduleInboxUI } from "@/store/schedule-inbox-ui"
import { pickDest } from "./dest-rail"
import { ProjectHome } from "./project-home"

export function PaletteWorkspace({ onProject, navigate }: {
  onProject: (id: string) => void
  navigate: (openDestination: () => void) => void
}) {
  const t = useT()
  const projects = useProjects(s => s.projects)
  const schedules = useApp(s => s.schedules)
  return <>
    {projects.length > 0 && <CommandGroup heading={t("nav.projects")}>
      {projects.map(p => <CommandItem key={p.id} value={`workspace:project:${p.id}`} keywords={[p.name]}
        onSelect={() => navigate(() => onProject(p.id))}>
        <FolderOpen /><span className="truncate">{p.name}</span>
      </CommandItem>)}
    </CommandGroup>}
    {schedules.length > 0 && <CommandGroup heading={t("schedule.inboxTitle")}>
      {schedules.map(row => <CommandItem key={row.id} value={`workspace:schedule:${row.id}`} keywords={[scheduleHeadline(row)]}
        onSelect={() => navigate(() => {
          pickDest("scheduled")
          useScheduleInboxUI.getState().showEdit(row)
        })}>
        <CalendarClock /><span className="truncate">{scheduleHeadline(row)}</span>
      </CommandItem>)}
    </CommandGroup>}
  </>
}

export function ProjectSearchResult({ project, close }: { project: Project; close: () => void }) {
  const t = useT()
  const creating = useApp(s => s.creatingThread)
  return (
    <Dialog open onOpenChange={open => { if (!open) close() }}>
      <DialogContent className="fofa-project-dialog">
        <DialogTitle className="sr-only">{project.name}</DialogTitle>
        <ProjectHome project={project} inDialog onVisit={close} />
        <Button type="button" className="justify-self-center" disabled={creating}
          onClick={async () => { if (await useApp.getState().newThread(project.id)) close() }}>
          <MessageSquarePlus />{t("projects.newIn", { name: project.name })}
        </Button>
      </DialogContent>
    </Dialog>
  )
}
