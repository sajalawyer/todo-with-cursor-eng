export function TodoFooter() {
  return (
    <footer className="bg-muted text-muted-foreground py-4 px-4 mt-auto">
      <div className="max-w-2xl mx-auto text-center text-sm">
        <p>© {new Date().getFullYear()} Task Manager. Built with ❤️</p>
        <p className="mt-1 opacity-75">Keep track of your daily tasks efficiently</p>
      </div>
    </footer>
  )
}
