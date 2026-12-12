/** Seconds to wait so entrance animations start as the intro curtain opens. */
export function introDelay() {
  if (typeof document === "undefined") return 0;
  return document.documentElement.dataset.intro === "running" ? 2.5 : 0;
}

/** Inline <head> script: decide before hydration whether the intro plays. */
export const introInitScript = `(function(){try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var s=sessionStorage.getItem('intro-v2')==='1';document.documentElement.dataset.intro=(r||s)?'done':'running';}catch(e){}})();`;
