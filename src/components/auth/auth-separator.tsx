export function AuthSeparator() {
  return (
    <div className="relative my-8">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t border-border-subtle" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-bg-primary px-2 text-text-muted">Or</span>
      </div>
    </div>
  )
}
