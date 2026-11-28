/** Label that swaps with an identical copy sliding up on hover/focus of the parent link or button. */
export function Swap({ children }: { children: string }) {
  return (
    <span className="swap">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  )
}
