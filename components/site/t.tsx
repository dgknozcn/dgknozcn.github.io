import type { ReactNode } from "react"

/** Renders both languages; CSS shows the one in <html data-lang>. */
export function T({ tr, en }: { tr: ReactNode; en: ReactNode }) {
  return (
    <>
      <span data-l="tr" lang="tr">{tr}</span>
      <span data-l="en" lang="en">{en}</span>
    </>
  )
}

export const langBootScript = `try{var q=new URLSearchParams(location.search).get("lang");var l=q==="tr"||q==="en"?q:localStorage.getItem("ozars-lang")||((navigator.language||"").toLowerCase().indexOf("tr")===0?"tr":"en");document.documentElement.dataset.lang=l;document.documentElement.lang=l}catch(e){document.documentElement.dataset.lang="tr"}`
