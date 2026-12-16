"use client";

// The layout of every subpage (a project, About, Contact): its `pages` stacked
// in the site's single column.
//   pages     [{ key, node, id? }]
//   children  extra content after the pages (a project's closing block)
export default function SubPage({ pages, children }) {
  return (
    <div className="flex w-full flex-col gap-14">
      {pages.map(({ key, id, node }) => (
        <div key={key} id={id} className="scroll-mt-8 outline-none">
          {node}
        </div>
      ))}
      {children}
    </div>
  );
}
