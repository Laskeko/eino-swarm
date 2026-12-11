import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.route("**/api/meta", async route => {
    const response = await route.fetch()
    const meta = await response.json()
    await route.fulfill({ response, json: { ...meta, ui: { ...meta.ui, palette: "fofa", locale: "zh" } } })
  })
})

test("project home and global search open the saved conversation in its actual project", async ({ page, request }) => {
  const name = "本地界面校订项目"
  const created = await request.post("/api/projects", { data: { name } })
  await expect(created).toBeOK()
  const project = (await created.json()).project
  try {
    const response = await request.post("/api/threads", { data: { title: "设计反馈记录", project_id: project.id } })
    await expect(response).toBeOK()
    await page.goto("/")
    await page.getByRole("combobox", { name: "选择项目" }).selectOption(project.id)
    await expect(page.locator("#welcome-title")).toHaveText(name)
    await expect(page.locator(".fofa-project-threads button")).toContainText("设计反馈记录")
    await page.locator(".wb-search").click()
    await page.getByPlaceholder("查找项目、对话和定时计划…").fill(name)
    await page.getByRole("option", { name, exact: true }).click()
    const detail = page.getByRole("dialog", { name, exact: true })
    await expect(detail).toBeVisible()
    await detail.getByRole("button", { name: /设计反馈记录/ }).click()
    await expect(page.getByTestId("thread-title")).toHaveText("设计反馈记录")
    await expect(page.getByTestId("thread-project")).toHaveText(name)
  } finally {
    await expect(await request.delete(`/api/projects/${project.id}`)).toBeOK()
  }
})

test("scheduled overview moves to the editor and back without creating a schedule", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("html")).toHaveAttribute("data-palette", "fofa")
  await page.getByTestId("schedule-inbox").click()
  const main = page.locator("main")
  await expect(main.locator("[data-schedule-overview]")).toBeVisible()
  await main.getByTestId("schedule-create").click()
  await expect(main.getByTestId("schedule-create-drawer")).toBeVisible()
  await expect(page.locator("#workspace-sidebar").getByTestId("schedule-list-pane")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(main.locator("[data-schedule-overview]")).toBeVisible()
})

test("global Find opens the matching saved schedule for editing", async ({ page, request }) => {
  const title = "校订设计规范"
  const prompt = "整理今天的本地笔记。"
  const created = await request.post("/api/schedules", {
    data: { kind: "standalone", title, prompt, every_s: 86400 },
  })
  await expect(created).toBeOK()
  const { schedule } = await created.json()
  try {
    await page.goto("/")
    await page.getByRole("button", { name: "查找", exact: true }).click()
    await page.getByPlaceholder("查找项目、对话和定时计划…").fill(title)
    await page.getByRole("option", { name: title, exact: true }).click()
    const edit = page.getByTestId("schedule-edit-drawer")
    await expect(edit).toBeVisible()
    await expect(edit.locator("textarea")).toHaveValue(prompt)
    await expect(edit.getByRole("textbox", { name: "标题" })).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(page.locator("main [data-schedule-overview]")).toBeVisible()
  } finally {
    await expect(await request.delete(`/api/schedules/${schedule.id}`)).toBeOK()
  }
})

for (const theme of ["dark", "light"] as const) {
  test(`the ${theme} home keeps its artwork and composer usable at desktop and compact widths`, async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.addInitScript(mode => localStorage.setItem("zwai.theme", mode), theme)
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.goto("/")
    await expect.poll(() => page.locator("html").evaluate(el => el.classList.contains("dark"))).toBe(theme === "dark")
    await expect(page.locator(".fofa-home-mark")).toBeVisible()
    await expect(page.locator(".fofa-scope-tray")).toBeVisible()
    await expect(page.locator(".wb-brand img:visible")).toHaveCount(1)
    await expect(page.locator("#welcome-title")).toBeVisible()
    await page.getByTestId("composer-input").fill("整理项目笔记")
    await expect(page.getByTestId("composer").locator(".wb-submit")).toBeEnabled()
    await page.screenshot({ path: info.outputPath(`fofa-one-${theme}.png`), animations: "disabled" })
    await page.setViewportSize({ width: 640, height: 720 })
    await expect(page.getByTestId("composer-input")).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(640)
  })
}
