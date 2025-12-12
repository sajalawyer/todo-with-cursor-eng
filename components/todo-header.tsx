import { CheckSquare } from "lucide-react"

export function TodoHeader() {
  return (
    <header className="bg-primary text-primary-foreground py-6 px-4">
      <div className="max-w-2xl mx-auto flex items-center gap-3">
        <CheckSquare className="h-8 w-8" />
        <div>
          <h1 className="text-2xl font-bold">Task Manager</h1>
          <p className="text-sm opacity-90">Stay organized, get things done</p>
        </div>
      </div>
    </header>
  )
}
