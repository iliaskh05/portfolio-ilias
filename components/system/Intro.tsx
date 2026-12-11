const skipScript = `try{if(sessionStorage.getItem("ik-intro")){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem("ik-intro","1")}}catch(e){}`;

/** Monogram intro, pure CSS so it never blocks content if JS is slow; shown once per session. */
export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipScript }} />
      <div className="intro-overlay" aria-hidden>
        <div className="flex flex-col items-center gap-5">
          <svg width="120" height="88" viewBox="0 0 120 88" fill="none">
            <path d="M14 8v72" stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" />
            <path d="M44 8v72M44 50 92 8M60 36l38 44" stroke="var(--accent)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="intro-bar block h-[2px] w-28 rounded-full bg-accent" />
        </div>
      </div>
    </>
  );
}
