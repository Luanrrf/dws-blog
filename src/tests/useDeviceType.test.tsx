import { renderHook, act } from "@testing-library/react"
import { useDeviceType } from "../react/hooks/useDeviceType"

describe("useDeviceType", () => {
  const resizeWindow = (width: number) => {
    ;(window as any).innerWidth = width
    window.dispatchEvent(new Event("resize"))
  }

  it("should return 'mobile' when width < 768", () => {
    resizeWindow(500)
    const { result } = renderHook(() => useDeviceType())
    expect(result.current).toBe("mobile")
  })

  it("should return 'tablet' when width >= 768 and < 1024", () => {
    resizeWindow(800)
    const { result } = renderHook(() => useDeviceType())
    expect(result.current).toBe("tablet")
  })

  it("should return 'desktop' when width >= 1024", () => {
    resizeWindow(1300)
    const { result } = renderHook(() => useDeviceType())
    expect(result.current).toBe("desktop")
  })

  it("should update device type when window is resized", () => {
    resizeWindow(1300)
    const { result } = renderHook(() => useDeviceType())
    expect(result.current).toBe("desktop")
    act(() => resizeWindow(600))
    expect(result.current).toBe("mobile")
  })
})
