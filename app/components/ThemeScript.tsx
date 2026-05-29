// Inline script run BEFORE first paint to set data-theme from localStorage.
// Prevents flash of the wrong theme on initial load.
export default function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem('teimc-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
