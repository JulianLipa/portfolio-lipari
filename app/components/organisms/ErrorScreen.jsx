// What the visitor sees when something fails: what happened, try again, or go
// home. No app context on purpose: it must work when the app itself broke.
export default function ErrorScreen({ lang, notFound = false, onRetry }) {
  const es = lang !== "en";
  const title = notFound
    ? es ? "No encontré esa página" : "I couldn't find that page"
    : es ? "Algo salió mal" : "Something went wrong";
  const text = notFound
    ? es ? "Puede que el link esté mal escrito o que la página ya no exista." : "The link may be mistyped, or the page no longer exists."
    : es ? "Probá de nuevo. Si sigue pasando, volvé más tarde o escribime a julianlipari1@gmail.com." : "Try again. If it keeps happening, come back later or write to julianlipari1@gmail.com.";

  return (
    <div role="alert" className="mx-auto flex w-full max-w-[36rem] flex-col items-start gap-4 py-16">
      <h1 className="titulo text-3xl">{title}</h1>
      <p className="txt">{text}</p>
      <div className="flex flex-wrap gap-3">
        {onRetry && (
          <button type="button" onClick={onRetry} className="btn-pill txt focus-ring">
            {es ? "Intentar de nuevo" : "Try again"}
          </button>
        )}
        {/* A full load on purpose: it starts from a clean state. */}
        <a href={es ? "/es" : "/en"} className="btn-pill txt focus-ring">
          {es ? "Volver a la home" : "Back to home"}
        </a>
      </div>
    </div>
  );
}
