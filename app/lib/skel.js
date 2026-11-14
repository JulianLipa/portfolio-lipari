// Props for any <img>/<Image>/<video> that should show the loading shimmer
// (`.img-skel`, see globals.css) until its content is there. The class is
// dropped straight from the DOM: no state, no re-render. The ref covers images
// that finished loading before hydration (cached), whose load event is missed.
const done = (el) => el.classList.remove("img-skel");

export const skel = {
  onLoad: (e) => done(e.currentTarget),
  ref: (el) => {
    if (el?.complete && el.naturalWidth) done(el);
  },
};

export const skelVideo = {
  onLoadedData: (e) => done(e.currentTarget),
};
