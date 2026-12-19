"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "./theme-provider"

export function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="icon-button"
    >
      <Sun className="hidden h-[19px] w-[19px] dark:block" />
      <Moon className="h-[19px] w-[19px] dark:hidden" />
    </button>
  )
}
