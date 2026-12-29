'use client';

import React, { useEffect, useRef, useState } from 'react';

export type CapabilityCode = 'x' | 'e' | 'a' | 'd';

const CAPABILITIES_SVG = `<svg viewBox="10 5 770 680" preserveAspectRatio="xMidYMid meet" width="100%" style="display: block; width: 100%; height: auto; overflow: visible" role="img" aria-label="All services connected to Amber Flow"><g class="spin"><circle cx="400" cy="330" r="140" fill="none" stroke='#c84000' stroke-width='2' stroke-dasharray='4 12'/><circle cx="540" cy="330" r="8" fill="#c84000" /></g><g class="spin rev"><circle cx="400" cy="330" r="230" fill="none" stroke='#e6d5c8' stroke-width='2'/><circle cx="400" cy="560" r="7" fill="#1b1a19" /><circle cx="170" cy="330" r="7" fill="#c84000" /></g><path d="M400 330C340 270 310 180 250 165" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M400 330C340 270 310 180 250 165" fill="none" stroke="#c84000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="pulse" style="animation-delay: -0.0s" pathLength="100" stroke-dasharray="7 93"/><path d="M400 330C490 260 520 150 610 140" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M400 330C490 260 520 150 610 140" fill="none" stroke="#c84000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="pulse" style="animation-delay: -0.4s" pathLength="100" stroke-dasharray="7 93"/><path d="M400 330C310 350 250 400 190 420" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M400 330C310 350 250 400 190 420" fill="none" stroke="#c84000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="pulse" style="animation-delay: -0.8s" pathLength="100" stroke-dasharray="7 93"/><path d="M400 330C480 370 500 440 560 460" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M400 330C480 370 500 440 560 460" fill="none" stroke="#c84000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="pulse" style="animation-delay: -1.2s" pathLength="100" stroke-dasharray="7 93"/><path d="M400 330V115" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M400 330V115" fill="none" stroke="#c84000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="pulse" style="animation-delay: -1.6s" pathLength="100" stroke-dasharray="7 93"/><path d="M400 330V590" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M400 330V590" fill="none" stroke="#c84000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="pulse" style="animation-delay: -2.0s" pathLength="100" stroke-dasharray="7 93"/><circle cx="400" cy="330" r="66" fill="#c84000" class="ripple"/><circle cx="400" cy="330" r="66" fill="#c84000" class="ripple" style="animation-delay: -1.5s"/><g class="beat"><circle cx="400" cy="330" r="66" fill="#c84000" /><path d="M374 352L400 304L426 352M383 335H417" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" /></g><g class="node" data-cat="e"><g class="float" style="animation-delay: -0s"><rect x="30" y="80" width="220" height="145" rx="14" fill="#ffffff" style="filter: drop-shadow(0 12px 18px rgba(60,30,10,.14))"/><rect x="30" y="80" width="220" height="30" rx="14" fill="#1b1a19" /><rect x="30" y="98" width="220" height="12" rx="0" fill="#1b1a19" /><circle cx="48" cy="95" r="4.5" fill="#c84000" /><circle cx="63" cy="95" r="4.5" fill="#e6d5c8" /><circle cx="78" cy="95" r="4.5" fill="#ffffff" /><rect x="48" y="126" width="100" height="13" rx="6" fill="#1b1a19" class="type"/><rect x="48" y="148" width="125" height="7" rx="3" fill="#e6d5c8" class="type" style="animation-delay: 0.4s"/><rect x="48" y="161" width="100" height="7" rx="3" fill="#e6d5c8" class="type" style="animation-delay: 0.8s"/><rect x="48" y="184" width="70" height="24" rx="12" fill="#c84000" class="press"/><rect x="182" y="124" width="52" height="84" rx="8" fill="#e6d5c8" /><circle cx="208" cy="152" r="15" fill="#c84000" class="beat"/><path d="M186 196l11-13 9 8 9-11 13 16" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path class="cursor" d="M96 196l20 9-9 3-4 9z" fill="#1b1a19" stroke="#ffffff" stroke-width="2"/><text x="140" y="255" text-anchor="middle" font-size="18" font-weight="700" fill="#1b1a19">Websites</text></g></g><g class="node" data-cat="e"><g class="float" style="animation-delay: -2s"><clipPath id="af-scr"><rect x="618" y="49" width="94" height="180" rx="14"/></clipPath><rect x="610" y="40" width="110" height="196" rx="22" fill="#1b1a19" /><rect x="618" y="49" width="94" height="180" rx="14" fill="#ffffff" /><g clip-path="url(#af-scr)"><g class="scroll"><rect x="628" y="74" width="74" height="52" rx="8" fill="#c84000" /><rect x="628" y="134" width="74" height="9" rx="4" fill="#e6d5c8" /><rect x="628" y="150" width="50" height="9" rx="4" fill="#e6d5c8" /><rect x="628" y="182" width="74" height="52" rx="8" fill="#1b1a19" /><rect x="628" y="242" width="74" height="9" rx="4" fill="#e6d5c8" /><rect x="628" y="258" width="50" height="9" rx="4" fill="#e6d5c8" /><rect x="628" y="290" width="74" height="52" rx="8" fill="#c84000" /><rect x="628" y="350" width="74" height="9" rx="4" fill="#e6d5c8" /><rect x="628" y="366" width="50" height="9" rx="4" fill="#e6d5c8" /></g></g><rect x="648" y="54" width="34" height="8" rx="4" fill="#1b1a19" /><g class="notify"><rect x="622" y="68" width="86" height="28" rx="9" fill="#ffffff" style="filter: drop-shadow(0 12px 18px rgba(60,30,10,.14))"/><circle cx="636" cy="82" r="7" fill="#c84000" /><rect x="649" y="79" width="48" height="6" rx="3" fill="#1b1a19" /></g><text x="665" y="266" text-anchor="middle" font-size="18" font-weight="700" fill="#1b1a19">Mobile apps</text></g></g><g class="node" data-cat="a"><g class="float" style="animation-delay: -4s"><rect x="20" y="392" width="240" height="112" rx="18" fill="#ffffff" style="filter: drop-shadow(0 12px 18px rgba(60,30,10,.14))"/><path d="M58 436H222" fill="none" stroke="#e6d5c8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M58 436H222" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="pulse" pathLength="100" stroke-dasharray="10 90"/><circle cx="58" cy="436" r="22" fill="#e6d5c8" /><path d="M48 428H68V442H57L51 447V442H48Z" fill="none" stroke="#1b1a19" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /><circle cx="140" cy="436" r="30" fill="#1b1a19" class="beat"/><path d="M140 421l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="twinkle"/><circle cx="222" cy="436" r="22" fill="#c84000" /><path d="M212 436l7 7 13-14" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="draw" pathLength="100"/><text x="58" y="488" text-anchor="middle" font-size="12" font-weight="700" fill="#1b1a19">Trigger</text><text x="140" y="488" text-anchor="middle" font-size="12" font-weight="700" fill="#1b1a19">Think</text><text x="222" y="488" text-anchor="middle" font-size="12" font-weight="700" fill="#1b1a19">Act</text><text x="140" y="534" text-anchor="middle" font-size="18" font-weight="700" fill="#1b1a19">AI agents &amp; automation</text></g></g><g class="node" data-cat="g"><g class="float" style="animation-delay: -1s"><rect x="555" y="358" width="212" height="196" rx="16" fill="#ffffff" style="filter: drop-shadow(0 12px 18px rgba(60,30,10,.14))"/><rect x="569" y="372" width="184" height="28" rx="14" fill="#e6d5c8" /><circle cx="586" cy="386" r="6" fill="none" stroke="#1b1a19" stroke-width="2.5"/><path d="M591 391l4 4" fill="none" stroke="#1b1a19" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /><rect x="602" y="382" width="100" height="8" rx="4" fill="#1b1a19" class="type"/><g class="down"><rect x="569" y="412" width="116" height="24" rx="6" fill="#e6d5c8" /><rect x="578" y="421" width="70" height="6" rx="3" fill="#ffffff" /></g><g class="down2"><rect x="569" y="444" width="116" height="24" rx="6" fill="#e6d5c8" /><rect x="578" y="453" width="70" height="6" rx="3" fill="#ffffff" /></g><g class="up"><rect x="569" y="476" width="116" height="24" rx="6" fill="#c84000" /><rect x="578" y="485" width="80" height="6" rx="3" fill="#ffffff" /><text x="672" y="493" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">★</text></g><path d="M572 540L604 528L632 533L666 514L696 518L750 476M732 476H750V494" fill="none" stroke="#c84000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="draw" pathLength="100"/><rect x="699" y="412" width="54" height="54" rx="10" fill="#1b1a19" /><path d="M712 426h28M712 439h28M712 452h16" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><text x="660" y="582" text-anchor="middle" font-size="18" font-weight="700" fill="#1b1a19">SEO, marketing &amp; content</text></g></g><g class="node" data-cat="d"><g class="float" style="animation-delay: -3s"><rect x="296" y="18" width="208" height="136" rx="16" fill="#ffffff" style="filter: drop-shadow(0 12px 18px rgba(60,30,10,.14))"/><rect x="308" y="30" width="70" height="70" rx="14" fill="#1b1a19" /><path d="M325 82L343 48L361 82M332 70H354" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="draw" pathLength="100"/><rect x="388" y="30" width="104" height="70" rx="14" fill="#c84000" /><path d="M430 52l24 13-24 13z" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="beat"/><circle cx="320" cy="118" r="9" fill="#c84000" class="dot" style="animation-delay: -0.0s"/><circle cx="344" cy="118" r="9" fill="#1b1a19" class="dot" style="animation-delay: -0.3s"/><circle cx="368" cy="118" r="9" fill="#e6d5c8" class="dot" style="animation-delay: -0.6s"/><rect x="388" y="112" width="104" height="12" rx="6" fill="#e6d5c8" /><rect x="388" y="112" width="46" height="12" rx="6" fill="#c84000" class="type"/><rect x="388" y="134" width="23" height="10" rx="3" fill="#1b1a19" /><rect x="415" y="134" width="23" height="10" rx="3" fill="#e6d5c8" /><rect x="442" y="134" width="23" height="10" rx="3" fill="#1b1a19" /><rect x="469" y="134" width="23" height="10" rx="3" fill="#e6d5c8" /><g class="head"><path d="M390 108v40" fill="none" stroke="#c84000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><circle cx="390" cy="108" r="4" fill="#c84000" /></g><text x="400" y="180" text-anchor="middle" font-size="18" font-weight="700" fill="#1b1a19">Branding &amp; video</text></g></g><g class="node" data-cat="d"><g class="float" style="animation-delay: -5s"><rect x="300" y="478" width="200" height="160" rx="16" fill="#ffffff" style="filter: drop-shadow(0 12px 18px rgba(60,30,10,.14))"/><rect x="314" y="492" width="172" height="18" rx="5" fill="#e6d5c8" /><rect x="314" y="520" width="76" height="62" rx="6" fill="none" stroke="#1b1a19" stroke-width="2" stroke-dasharray="5 5"/><path d="M314 520l76 62M390 520l-76 62" fill="none" stroke="#e6d5c8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><rect x="400" y="522" width="86" height="9" rx="4" fill="#e6d5c8" /><rect x="400" y="538" width="70" height="9" rx="4" fill="#e6d5c8" /><rect x="400" y="562" width="62" height="20" rx="10" fill="none" stroke="#1b1a19" stroke-width="2"/><g class="reveal"><rect x="314" y="520" width="76" height="62" rx="8" fill="#c84000" /><circle cx="352" cy="551" r="14" fill="#ffffff" /><rect x="400" y="522" width="86" height="9" rx="4" fill="#1b1a19" /><rect x="400" y="538" width="70" height="9" rx="4" fill="#e6d5c8" /><rect x="400" y="562" width="62" height="20" rx="10" fill="#c84000" /></g><circle cx="322" cy="606" r="8" fill="#1b1a19" /><text x="322" y="630" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">Research</text><circle cx="374" cy="606" r="8" fill="#1b1a19" /><text x="374" y="630" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">Wireframe</text><circle cx="426" cy="606" r="8" fill="#1b1a19" /><text x="426" y="630" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">Prototype</text><circle cx="478" cy="606" r="8" fill="#c84000" /><text x="478" y="630" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">Test</text><path d="M330 606H470" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M322 606H478" fill="none" stroke="#c84000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="draw" pathLength="100"/><g class="test"><path d="M448 570l18 8-8 3-4 8z" fill="#1b1a19" stroke="#ffffff" stroke-width="2"/></g><text x="400" y="668" text-anchor="middle" font-size="18" font-weight="700" fill="#1b1a19">UI/UX design</text></g></g></svg>`;

export function CapabilitiesGraphic({ category = 'x' }: { category?: CapabilityCode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const svgWrapRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef<CapabilityCode>(category);
  const [userPaused, setUserPaused] = useState(false);

  // Sync incoming category prop to the node dimming helper
  useEffect(() => {
    selectedRef.current = category;
    const root = rootRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll<SVGGElement>('.node');
    nodes.forEach((n) => {
      const match = category === 'x' || n.dataset.cat === category;
      n.classList.toggle('dim', !match);
    });
  }, [category]);

  // Hover focus, staggered entrance, and IntersectionObserver pause when off screen
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<SVGGElement>('.node'));
    const show = (test: (n: SVGGElement) => boolean) => {
      nodes.forEach((n) => n.classList.toggle('dim', !test(n)));
    };
    const apply = () => {
      const cat = selectedRef.current;
      show((n) => cat === 'x' || n.dataset.cat === cat);
    };

    const listeners: Array<{ node: SVGGElement; onEnter: () => void; onLeave: () => void }> = [];
    nodes.forEach((n, i) => {
      n.style.animationDelay = `${i * 0.12}s`;
      const onEnter = () => show((m) => m === n);
      const onLeave = () => apply();
      n.addEventListener('pointerenter', onEnter);
      n.addEventListener('pointerleave', onLeave);
      listeners.push({ node: n, onEnter, onLeave });
    });

    let started = false;
    const observer = new IntersectionObserver(([e]) => {
      const visible = e.isIntersecting;
      if (visible && !started) {
        started = true;
        root.classList.add('intro');
      }
      root.dataset.offscreen = visible ? '0' : '1';
      root.classList.toggle('paused', root.dataset.userPaused === '1' || !visible);
    });
    observer.observe(root);

    return () => {
      observer.disconnect();
      listeners.forEach(({ node, onEnter, onLeave }) => {
        node.removeEventListener('pointerenter', onEnter);
        node.removeEventListener('pointerleave', onLeave);
      });
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.dataset.userPaused = userPaused ? '1' : '0';
    root.classList.toggle('paused', userPaused || root.dataset.offscreen === '1');
  }, [userPaused]);

  return (
    <div id="af-cap" ref={rootRef}>
      <div
        ref={svgWrapRef}
        dangerouslySetInnerHTML={{ __html: CAPABILITIES_SVG }}
      />
      <button
        type="button"
        className="af-pause"
        onClick={() => setUserPaused((p) => !p)}
        style={{
          minHeight: '44px',
          border: 0,
          background: 'none',
          textDecoration: 'underline',
          cursor: 'pointer',
          font: 'inherit',
        }}
      >
        {userPaused ? 'Play animation' : 'Pause animation'}
      </button>
      <style>{`
        #af-cap .float{animation:af-float 6s ease-in-out infinite}
        #af-cap .spin{animation:af-spin 30s linear infinite;transform-origin:360px 310px}
        #af-cap .rev{animation-duration:45s;animation-direction:reverse}
        #af-cap .pulse{animation:af-pulse 2.4s linear infinite}
        #af-cap .beat,#af-cap .grow,#af-cap .rise,#af-cap .dot{transform-box:fill-box;transform-origin:center}
        #af-cap .beat{animation:af-beat 2.4s ease-in-out infinite}
        #af-cap .grow{transform-origin:left;animation:af-grow 3s ease-in-out infinite}
        #af-cap .rise{transform-origin:bottom;animation:af-rise 4s ease-in-out infinite}
        #af-cap .dot{animation:af-beat .9s ease-in-out infinite}
        #af-cap .draw{stroke-dasharray:100;animation:af-draw 5s ease-in-out infinite}
        #af-cap .node{transition:opacity .4s}
        #af-cap .spin{transform-origin:400px 330px!important}
        #af-cap .fan{}
        #af-cap .paused *{animation-play-state:paused!important}
        @keyframes af-float{50%{transform:translateY(-14px)}}
        @keyframes af-spin{to{transform:rotate(360deg)}}
        @keyframes af-pulse{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
        @keyframes af-beat{50%{transform:scale(1.1)}}
        @keyframes af-rise{50%{transform:scaleY(.65)}}
        @keyframes af-grow{50%{transform:scaleX(.6)}}
        @keyframes af-draw{0%{stroke-dashoffset:100}40%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
        #af-cap .type,#af-cap .press,#af-cap .ripple,#af-cap .reply,#af-cap .twinkle,#af-cap .fan{transform-box:fill-box;transform-origin:center}
        #af-cap .type{transform-origin:left;animation:af-type 5s ease-out infinite backwards}
        #af-cap .press{animation:af-press 4s ease-in-out infinite}
        #af-cap .cursor{animation:af-cursor 4s ease-in-out infinite}
        #af-cap .scroll{animation:af-scroll 7s ease-in-out infinite}
        #af-cap .notify{animation:af-notify 6s ease-in-out infinite}
        #af-cap .reply{animation:af-reply 5s ease-out infinite}
        #af-cap .twinkle{animation:af-twinkle 2s ease-in-out infinite}
        #af-cap .fan{transform:translateX(var(--x));animation:af-fan 5s ease-in-out infinite}
        #af-cap .drag{animation:af-drag 5s ease-in-out infinite}
        #af-cap .ripple{animation:af-ripple 3s ease-out infinite}
        @keyframes af-type{0%{transform:scaleX(0)}25%,100%{transform:none}}
        @keyframes af-cursor{0%,100%{transform:translate(40px,18px)}45%,65%{transform:none}}
        @keyframes af-press{50%,58%{transform:scale(.9)}}
        @keyframes af-scroll{0%,15%{transform:none}45%,65%{transform:translateY(-108px)}95%,100%{transform:none}}
        @keyframes af-notify{0%,20%,85%,100%{opacity:0;transform:translateY(-20px)}30%,75%{opacity:1;transform:none}}
        @keyframes af-reply{0%,20%{opacity:0;transform:scale(.6)}30%,90%{opacity:1;transform:none}100%{opacity:0}}
        @keyframes af-twinkle{50%{transform:rotate(90deg) scale(.4)}}
        @keyframes af-fan{40%,55%{transform:none}}
        @keyframes af-drag{50%{transform:translate(-18px,8px)}}
        @keyframes af-ripple{0%{opacity:.35;transform:none}100%{opacity:0;transform:scale(1.8)}}
        #af-cap .up,#af-cap .down,#af-cap .down2,#af-cap .head,#af-cap .reveal,#af-cap .test{animation:5s ease-in-out infinite}
        #af-cap .up{animation-name:af-up}
        #af-cap .down,#af-cap .down2{animation-name:af-down}
        #af-cap .head{animation-name:af-head}
        #af-cap .reveal{animation-name:af-reveal}
        #af-cap .test{animation-name:af-test}
        @keyframes af-up{0%,20%{transform:none}50%,90%{transform:translateY(-64px)}}
        @keyframes af-down{0%,20%{transform:none}50%,90%{transform:translateY(32px)}}
        @keyframes af-head{to{transform:translateX(100px)}}
        @keyframes af-reveal{0%,20%{opacity:0}45%,90%{opacity:1}100%{opacity:0}}
        @keyframes af-test{0%,40%{transform:translate(20px,26px)}65%,85%{transform:none}}
        @media (prefers-reduced-motion: reduce){#af-cap svg *{animation:none!important}}
        #af-cap{max-width:780px;margin:0 auto;font-family:inherit}
        #af-cap .node{transition:opacity .4s ease}
        #af-cap .node.dim{opacity:.18}
        #af-cap g.node{cursor:pointer}
        #af-cap.intro .node{animation:af-enter .7s ease-out backwards}
        @keyframes af-enter{from{opacity:0}}
      `}</style>
    </div>
  );
}
