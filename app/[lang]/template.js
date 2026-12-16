// Re-mounts on every navigation, replaying the enter animation on the page.
export default function Template({ children }) {
  return <div className="animate-page-enter w-full">{children}</div>;
}
