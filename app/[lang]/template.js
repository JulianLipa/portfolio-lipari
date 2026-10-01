// Re-mounts on every navigation, replaying the enter animation on the content
// column while the intro panel (in the layout) stays put.
export default function Template({ children }) {
  return <div className="animate-page-enter w-full h-full sm:h-auto sm:min-w-0">{children}</div>;
}
