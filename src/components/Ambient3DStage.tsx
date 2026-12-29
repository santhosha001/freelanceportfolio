/** Two faint vertical guides at the thirds, like a framing overlay. */
export function Ambient3DStage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div className="absolute inset-y-0 left-1/3 w-px bg-ink/[0.07]" />
      <div className="absolute inset-y-0 left-2/3 w-px bg-ink/[0.07]" />
    </div>
  );
}
