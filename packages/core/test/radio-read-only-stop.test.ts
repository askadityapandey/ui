// @vitest-environment jsdom
import { afterEach, expect, test } from "vitest"
import { radioGroup } from "../src/components/radio/radio"
import { bind } from "../src/foundation/kernel/part"

let cleanups: (() => void)[] = []
afterEach(() => {
  cleanups.forEach((cleanup) => cleanup())
  cleanups = []
  document.body.innerHTML = ""
})

test("a radio focused in a read-only group takes the tab stop until focus leaves", async () => {
  const instance = radioGroup({
    id: "plan",
    readOnly: true,
    defaultValue: "pro",
  })
  const group = document.body.appendChild(document.createElement("div"))
  const radios = Object.fromEntries(
    ["free", "pro", "team"].map((value) => {
      const el = group.appendChild(document.createElement("button"))
      cleanups.push(bind(instance.part("root", { value }), el))
      return [value, el]
    })
  )
  const after = document.body.appendChild(document.createElement("button"))
  cleanups.push(bind(instance.part("group"), group), () => instance.destroy())
  await Promise.resolve()
  const stops = () =>
    Object.keys(radios).filter((value) => radios[value].tabIndex === 0)
  expect(stops()).toEqual(["pro"])
  radios.free.focus()
  await Promise.resolve()
  expect(instance.get().value).toBe("pro")
  expect(stops()).toEqual(["free"])
  after.focus()
  await Promise.resolve()
  expect(stops()).toEqual(["pro"])
})
