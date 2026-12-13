// Runs directly in the HTML parser, independently of Next.js hydration.
(() => {
  const SEEN = "nova-sync:intro:v2";
  const DURATION_MS = 1990;
  let playedInMemory = false;
  const initial = document.getElementById("nova-first-frame").sheet;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function eligible() {
    if (playedInMemory || location.hash || window.scrollY > 0 ||
        document.visibilityState !== "visible" || reduce.matches) return false;
    try {
      if (sessionStorage.getItem(SEEN)) return false;
    } catch { /* Storage may be unavailable. */ }
    const paint = performance.getEntriesByName("first-contentful-paint")[0];
    return !paint || performance.now() - paint.startTime <= 250;
  }

  // CSSOM changes leave the server markup intact for React.
  if (location.pathname !== "/" || !eligible()) initial.disabled = true;

  // Coordinates trace the outside of the supplied white symbol. Its slot is a rotated capsule.
  const edges = [
   [-236,-229],[-166,-229],[-156,-229,-152,-227,-146,-224],
   [111,-80],[117,-77,122,-80,122,-87],[122,-229],[236,-229],
   [236,229],[167,229],[158,229,153,228,147,225],
   [-110,80],[-118,76,-124,80,-124,87],[-124,229],[-235,229]
  ]
  const smooth=(t,a,b)=>{const v=Math.min(1,Math.max(0,(t-a)/(b-a)));return v*v*(3-2*v)}
  const lerp=(a,b,k)=>a+(b-a)*k
  function outline(k,r){
   // Change a circle into the mark, keeping corresponding points in perimeter order.
   const turns=[-135,-117,-108,-78,-63,-55,-44,45,63,72,102,117,125,136,225]
   let path=''
   edges.concat([edges[0]]).forEach((seg,i)=>{
    const angle=turns[i]*Math.PI/180
    const px=(a)=>r*Math.cos(a), py=(a)=>r*Math.sin(a)
    if(!i){path='M'+lerp(px(angle),seg[0],k)+' '+lerp(py(angle),seg[1],k);return}
    const prev=edges[i-1],a=turns[i-1]*Math.PI/180
    const c=4/3*Math.tan((angle-a)/4)
    const end=seg.slice(-2),start=prev.slice(-2)
    const to=seg.length===6?seg:[...start,...end,...end]
    const from=[px(a)-c*py(a),py(a)+c*px(a),px(angle)+c*py(angle),py(angle)-c*px(angle),px(angle),py(angle)]
    path+=' C'+to.map((v,j)=>lerp(from[j],v,k).toFixed(3)).join(' ')
   })
   return path+'Z'
  }
  function slot(half,r,deg){
   const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
   const pt=(x,y)=>[x*c-y*s,x*s+y*c].join(' ')
   return 'M'+pt(-half,-r)+' L'+pt(half,-r)+' A'+r+' '+r+' 0 0 1 '+pt(half,r)+' L'+pt(-half,r)+' A'+r+' '+r+' 0 0 1 '+pt(-half,-r)+'Z'
  }
  function frame(t,w,h){
   const S=(a,b)=>smooth(t,a,b)
   // Keep the reference sizing through HD, then grow with the shorter edge.
   const limit = Math.max(230, Math.min(w, h) * .2)
   const u=Math.min(w*.312,h*.255,limit)/472, max=Math.hypot(w,h)/2/u+20
   const box='M-'+max+' -'+max+'H'+max+'V'+max+'H-'+max+'Z'
   let black=box,white=''
   if(t<.51){
    const d=131*(S(.018,.241)-S(.241,.51)),r=59-8*S(0,.22)+8*S(.3,.51)
    const circle=(x)=>'M'+(x-r)+' 0a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z'
    white=circle(-d)+circle(d)
   }else if(t<.825){
    const k=S(.672,.825),half=144*S(.51,.695)*(1-k)
    white=slot(half,59+148*k,0)
    if(t>.729)white+=slot(.01,47*S(.729,.825),0)
   }else if(t<1.59){
    const swell=S(.825,1.009)-S(1.045,1.285),m=S(1.087,1.32)
    const rad=207+(max-207)*swell
    white=outline(m,rad)+slot(.01+138.49*S(.99,1.26),47+.3*m,28.8*S(1.01,1.295))
   }else{
    // Enlarge the opening into an iris that reveals the page underneath.
    const z=1+(max/47.3+.2-1)*Math.pow(S(1.59,1.99),2.6)
    const hole=slot(138.5*z,47.3*z,28.8)
    black=box+hole
    white=outline(1,236).replace(/-?[0-9]+(?:[.][0-9]+)?/g,v=>String(Number(v)*z))+hole
   }
   return {black,white,u,rule:t<.51?'nonzero':'evenodd'}
  }

  function play(host, root) {
    const sheet = initial;
    sheet.disabled = true;
    if (!eligible()) return;

    // Shadow DOM keeps the moving SVG outside React's hydration tree.
    root.innerHTML = '<svg style="display:block" width="100%" height="100%" focusable="false"><g><path fill="#000" fill-rule="evenodd"/><path fill="#fff"/></g></svg>';
    const svg = root.firstElementChild;
    const group = svg.firstElementChild;
    const [background, mark] = group.children;
    let active = true;
    let request = 0;
    let start;
    let width = 0, height = 0, last = -1;
    let observer;
    const listeners = new AbortController();
    const opts = { signal: listeners.signal, passive: true, capture: true };
    const deadline = window.setTimeout(stop, 2300);

    function stop() {
      if (!active) return;
      active = false;
      window.cancelAnimationFrame(request);
      window.clearTimeout(deadline);
      observer?.disconnect();
      listeners.abort();
      root.replaceChildren();
    }

    function draw(t, w = width, h = height) {
      if (!active || w <= 0 || h <= 0) return;
      const resized = width !== w || height !== h;
      // The symbol is motionless during this interval.
      if (!resized && last >= 1.32 && t < 1.59) return;
      const geometry = frame(t, w, h);
      if (resized) {
        width = w;
        height = h;
        svg.setAttribute("viewBox", "0 0 " + w + " " + h);
        group.setAttribute("transform", "translate(" + w / 2 + " " + h / 2 +
          ") scale(" + geometry.u + ")");
      }
      if (resized || t >= 1.59) background.setAttribute("d", geometry.black);
      if (resized || (last < 0.51 && t >= 0.51)) mark.setAttribute("fill-rule", geometry.rule);
      mark.setAttribute("d", geometry.white);
      last = t;
    }

    function tick(now) {
      if (!active) return;
      if (!host.isConnected || window.scrollY > 0) { stop(); return; }
      if (start === undefined) {
        start = now;
        playedInMemory = true;
        try { sessionStorage.setItem(SEEN, "1"); } catch { /* optional storage */ }
      }
      const elapsed = (now - start) * 1.2;
      if (elapsed >= DURATION_MS) { stop(); return; }
      draw(elapsed / 1000);
      if (active) request = window.requestAnimationFrame(tick);
    }

    for (const event of ["keydown", "wheel", "scroll", "pointerdown", "touchstart", "pagehide"])
      window.addEventListener(event, stop, opts);
    document.addEventListener("visibilitychange", stop, opts);
    reduce.addEventListener("change", stop, opts);
    // Measure the fixed overlay, including toolbar and split-screen changes.
    // Redraw the current frame on resize without restarting the animation.
    function fit({ width: w, height: h }) {
      if (w !== width || h !== height) draw(Math.max(0, last), w, h);
    }
    fit(host.getBoundingClientRect());
    if (window.ResizeObserver) {
      observer = new ResizeObserver(([entry]) => fit(entry.contentRect));
      observer.observe(host);
    } else {
      window.addEventListener("resize", () => fit(host.getBoundingClientRect()), opts);
    }
    if (active) request = window.requestAnimationFrame(tick);
    return stop;
  }

  // Also handles client navigation to the homepage and unmounts mid-animation.
  customElements.define("nova-sync-intro", class extends HTMLElement {
    connectedCallback() {
      this.stop = play(this, this.shadowRoot || this.attachShadow({ mode: "open" }));
    }
    disconnectedCallback() {
      this.stop?.();
    }
  });
})();
