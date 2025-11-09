import "@testing-library/jest-dom"

const originalWarn = console.warn
console.warn = (...args) => {
  if (args[0]?.includes?.("legacy JS API")) return
  originalWarn(...args)
}
