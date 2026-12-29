'use client';

import React, { useEffect, useRef } from 'react';

export type CategoryAnimKey = 'e' | 'a' | 'd';

const ENGINEERING_SVG = `<svg viewBox="10 5 770 680" preserveAspectRatio="xMidYMid meet" width="100%" style="display:block;width:100%;height:auto;overflow:visible" role="img" aria-label="Engineering and apps architecture animation">
  <!-- Orbital rings -->
  <g class="spin" style="transform-origin:400px 340px">
    <circle cx="400" cy="340" r="145" fill="none" stroke="#c84000" stroke-width="2" stroke-dasharray="5 12"/>
    <circle cx="545" cy="340" r="8" fill="#c84000"/>
    <circle cx="255" cy="340" r="5" fill="#1b1a19"/>
  </g>
  <g class="spin rev" style="transform-origin:400px 340px">
    <circle cx="400" cy="340" r="245" fill="none" stroke="#e6d5c8" stroke-width="2"/>
    <circle cx="400" cy="95" r="6" fill="#1b1a19"/>
    <circle cx="400" cy="585" r="7" fill="#c84000"/>
  </g>

  <!-- Data conduits -->
  <path d="M400 340C320 290 270 215 190 190" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 340C320 290 270 215 190 190" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 340C485 280 540 205 620 185" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 340C485 280 540 205 620 185" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-.6s" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 340C310 390 260 455 185 490" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 340C310 390 260 455 185 490" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-1.2s" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 340C485 390 530 455 605 490" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 340C485 390 530 455 605 490" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-1.8s" pathLength="100" stroke-dasharray="8 92"/>

  <!-- Center Code Hub -->
  <circle cx="400" cy="340" r="64" fill="#c84000" class="ripple"/>
  <circle cx="400" cy="340" r="64" fill="#c84000" class="ripple" style="animation-delay:-1.5s"/>
  <g class="beat">
    <circle cx="400" cy="340" r="62" fill="#1b1a19"/>
    <path d="M380 326L364 340L380 354" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M420 326L436 340L420 354" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M406 320L394 360" fill="none" stroke="#c84000" stroke-width="6" stroke-linecap="round"/>
  </g>

  <!-- Node 1: Frontend Web -->
  <g class="node">
    <g class="float" style="animation-delay:-0s">
      <rect x="28" y="64" width="246" height="164" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <rect x="28" y="64" width="246" height="32" rx="16" fill="#1b1a19"/>
      <rect x="28" y="82" width="246" height="14" fill="#1b1a19"/>
      <circle cx="48" cy="80" r="4.5" fill="#c84000"/>
      <circle cx="63" cy="80" r="4.5" fill="#e6d5c8"/>
      <circle cx="78" cy="80" r="4.5" fill="#ffffff"/>
      <rect x="102" y="75" width="110" height="10" rx="5" fill="#3b3835"/>
      <!-- Hero block -->
      <rect x="46" y="112" width="122" height="14" rx="6" fill="#1b1a19" class="type"/>
      <rect x="46" y="136" width="142" height="7" rx="3.5" fill="#e6d5c8" class="type" style="animation-delay:.3s"/>
      <rect x="46" y="150" width="112" height="7" rx="3.5" fill="#e6d5c8" class="type" style="animation-delay:.6s"/>
      <rect x="46" y="172" width="84" height="28" rx="14" fill="#c84000" class="press"/>
      <rect x="64" y="183" width="48" height="6" rx="3" fill="#ffffff"/>
      <!-- Side card preview -->
      <rect x="200" y="112" width="58" height="90" rx="10" fill="#f7eee8" stroke="#e6d5c8" stroke-width="2"/>
      <circle cx="229" cy="142" r="14" fill="#c84000" class="beat"/>
      <rect x="212" y="168" width="34" height="6" rx="3" fill="#1b1a19"/>
      <rect x="216" y="180" width="26" height="6" rx="3" fill="#e6d5c8"/>
      <path class="cursor" d="M108 184l18 9-8 3-4 8z" fill="#1b1a19" stroke="#ffffff" stroke-width="2"/>
      <text x="151" y="256" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">Web Engineering</text>
    </g>
  </g>

  <!-- Node 2: Mobile App -->
  <g class="node">
    <g class="float" style="animation-delay:-1.6s">
      <clipPath id="af-eng-scr"><rect x="606" y="42" width="108" height="202" rx="16"/></clipPath>
      <rect x="596" y="32" width="128" height="222" rx="24" fill="#1b1a19" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.16))"/>
      <rect x="606" y="42" width="108" height="202" rx="16" fill="#ffffff"/>
      <g clip-path="url(#af-eng-scr)">
        <g class="scroll">
          <rect x="618" y="68" width="84" height="58" rx="10" fill="#c84000"/>
          <rect x="618" y="136" width="84" height="9" rx="4" fill="#e6d5c8"/>
          <rect x="618" y="152" width="58" height="9" rx="4" fill="#e6d5c8"/>
          <rect x="618" y="178" width="84" height="58" rx="10" fill="#1b1a19"/>
          <rect x="618" y="246" width="84" height="9" rx="4" fill="#e6d5c8"/>
          <rect x="618" y="262" width="58" height="9" rx="4" fill="#e6d5c8"/>
          <rect x="618" y="288" width="84" height="58" rx="10" fill="#c84000"/>
        </g>
      </g>
      <rect x="642" y="48" width="36" height="8" rx="4" fill="#1b1a19"/>
      <g class="notify">
        <rect x="610" y="62" width="100" height="30" rx="10" fill="#ffffff" style="filter:drop-shadow(0 8px 14px rgba(60,30,10,.16))"/>
        <circle cx="626" cy="77" r="7" fill="#c84000"/>
        <rect x="640" y="74" width="58" height="6" rx="3" fill="#1b1a19"/>
      </g>
      <text x="660" y="280" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">iOS &amp; Android Apps</text>
    </g>
  </g>

  <!-- Node 3: API & Cloud Stack -->
  <g class="node">
    <g class="float" style="animation-delay:-3.2s">
      <rect x="34" y="410" width="234" height="170" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <!-- Server Blade 1 -->
      <rect x="52" y="430" width="198" height="34" rx="8" fill="#1b1a19"/>
      <circle cx="72" cy="447" r="5" fill="#c84000" class="dot"/>
      <rect x="88" y="443" width="96" height="8" rx="4" fill="#ffffff" opacity="0.85"/>
      <rect x="206" y="442" width="28" height="10" rx="5" fill="#c84000" class="pulse-op"/>
      <!-- Server Blade 2 -->
      <rect x="52" y="476" width="198" height="34" rx="8" fill="#f7eee8" stroke="#e6d5c8" stroke-width="2"/>
      <circle cx="72" cy="493" r="5" fill="#c84000" class="dot" style="animation-delay:-.3s"/>
      <rect x="88" y="489" width="110" height="8" rx="4" fill="#1b1a19"/>
      <rect x="206" y="488" width="28" height="10" rx="5" fill="#1b1a19"/>
      <!-- Server Blade 3 -->
      <rect x="52" y="522" width="198" height="34" rx="8" fill="#f7eee8" stroke="#e6d5c8" stroke-width="2"/>
      <circle cx="72" cy="539" r="5" fill="#c84000" class="dot" style="animation-delay:-.6s"/>
      <rect x="88" y="535" width="84" height="8" rx="4" fill="#1b1a19"/>
      <rect x="206" y="534" width="28" height="10" rx="5" fill="#c84000"/>
      <text x="151" y="608" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">APIs &amp; Cloud Infra</text>
    </g>
  </g>

  <!-- Node 4: CI/CD Deploy Pipeline -->
  <g class="node">
    <g class="float" style="animation-delay:-4.4s">
      <rect x="520" y="408" width="240" height="172" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <rect x="538" y="426" width="88" height="11" rx="5.5" fill="#1b1a19"/>
      <rect x="688" y="422" width="54" height="20" rx="10" fill="#c84000"/>
      <text x="715" y="436" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">LIVE</text>
      <!-- Progress steps -->
      <line x1="564" y1="472" x2="716" y2="472" stroke="#e6d5c8" stroke-width="4" stroke-linecap="round"/>
      <line x1="564" y1="472" x2="716" y2="472" stroke="#c84000" stroke-width="4" stroke-linecap="round" class="draw" pathLength="100"/>
      <circle cx="564" cy="472" r="14" fill="#1b1a19"/>
      <path d="M558 472l4 4 8-9" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="640" cy="472" r="14" fill="#1b1a19"/>
      <path d="M634 472l4 4 8-9" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="716" cy="472" r="14" fill="#c84000" class="beat"/>
      <path d="M710 472l4 4 8-9" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="564" y="502" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">Build</text>
      <text x="640" y="502" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">Test</text>
      <text x="716" y="502" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">Ship</text>
      <!-- Performance sparkline -->
      <rect x="538" y="518" width="204" height="44" rx="10" fill="#f7eee8"/>
      <path d="M550 548L578 544L606 534L638 538L674 528L728 524" fill="none" stroke="#c84000" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="draw" pathLength="100"/>
      <text x="640" y="608" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">Speed &amp; Deployment</text>
    </g>
  </g>
</svg>`;

const AI_SVG = `<svg viewBox="10 5 770 680" preserveAspectRatio="xMidYMid meet" width="100%" style="display:block;width:100%;height:auto;overflow:visible" role="img" aria-label="AI agents and automation workflow animation">
  <!-- Neural rings -->
  <g class="spin" style="transform-origin:400px 338px">
    <circle cx="400" cy="338" r="150" fill="none" stroke="#c84000" stroke-width="2" stroke-dasharray="3 11"/>
    <circle cx="550" cy="338" r="7" fill="#c84000"/>
    <circle cx="250" cy="338" r="7" fill="#1b1a19"/>
  </g>
  <g class="spin rev" style="transform-origin:400px 338px">
    <circle cx="400" cy="338" r="240" fill="none" stroke="#e6d5c8" stroke-width="2"/>
    <circle cx="400" cy="98" r="6" fill="#c84000"/>
    <circle cx="640" cy="338" r="6" fill="#1b1a19"/>
  </g>

  <!-- Curved neural links -->
  <path d="M400 338C325 280 275 215 190 190" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C325 280 275 215 190 190" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 338C480 275 535 210 610 185" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C480 275 535 210 610 185" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-.55s" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 338C315 395 255 455 185 490" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C315 395 255 455 185 490" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-1.1s" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 338C485 395 540 455 615 490" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C485 395 540 455 615 490" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-1.65s" pathLength="100" stroke-dasharray="8 92"/>

  <!-- Center AI Core -->
  <circle cx="400" cy="338" r="68" fill="#c84000" class="ripple"/>
  <circle cx="400" cy="338" r="68" fill="#c84000" class="ripple" style="animation-delay:-1.5s"/>
  <g class="beat">
    <circle cx="400" cy="338" r="64" fill="#c84000"/>
    <path d="M400 302l10 26 26 10-26 10-10 26-10-26-26-10 26-10z" fill="none" stroke="#ffffff" stroke-width="6" stroke-linejoin="round" class="twinkle"/>
  </g>

  <!-- Node 1: RAG Knowledge Base -->
  <g class="node">
    <g class="float" style="animation-delay:-0s">
      <rect x="30" y="64" width="234" height="162" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <!-- Stacked doc lines -->
      <rect x="52" y="84" width="190" height="24" rx="7" fill="#f7eee8"/>
      <rect x="64" y="93" width="110" height="6" rx="3" fill="#1b1a19"/>
      <circle cx="224" cy="96" r="5" fill="#c84000" class="dot"/>

      <rect x="52" y="118" width="190" height="24" rx="7" fill="#f7eee8"/>
      <rect x="64" y="127" width="136" height="6" rx="3" fill="#e6d5c8"/>
      <circle cx="224" cy="130" r="5" fill="#1b1a19"/>

      <rect x="52" y="152" width="190" height="24" rx="7" fill="#f7eee8"/>
      <rect x="64" y="161" width="96" height="6" rx="3" fill="#e6d5c8"/>
      <circle cx="224" cy="164" r="5" fill="#c84000" class="dot" style="animation-delay:-.4s"/>

      <!-- Scanning beam -->
      <rect x="46" y="84" width="202" height="5" rx="2.5" fill="#c84000" class="scan"/>
      <!-- Tag -->
      <rect x="52" y="188" width="78" height="22" rx="11" fill="#1b1a19"/>
      <text x="91" y="203" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">RAG INDEX</text>
      <text x="147" y="256" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">Knowledge Base</text>
    </g>
  </g>

  <!-- Node 2: Autonomous Chat Agent -->
  <g class="node">
    <g class="float" style="animation-delay:-1.8s">
      <rect x="522" y="58" width="238" height="172" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <!-- Header -->
      <circle cx="550" cy="84" r="11" fill="#1b1a19"/>
      <circle cx="550" cy="84" r="4" fill="#c84000" class="dot"/>
      <rect x="570" y="79" width="84" height="10" rx="5" fill="#1b1a19"/>
      <rect x="702" y="75" width="40" height="18" rx="9" fill="#f7eee8"/>
      <text x="722" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#c84000">24/7</text>
      <!-- User bubble -->
      <rect x="614" y="108" width="128" height="32" rx="12" fill="#e6d5c8"/>
      <rect x="628" y="121" width="86" height="6" rx="3" fill="#1b1a19"/>
      <!-- AI reply bubble -->
      <g class="reply">
        <rect x="540" y="152" width="166" height="58" rx="14" fill="#c84000"/>
        <rect x="556" y="168" width="112" height="7" rx="3.5" fill="#ffffff"/>
        <rect x="556" y="182" width="88" height="7" rx="3.5" fill="#ffffff" opacity="0.8"/>
        <circle cx="686" cy="192" r="9" fill="#1b1a19"/>
        <path d="M681 192l3 3 6-6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
      </g>
      <text x="641" y="256" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">WhatsApp &amp; Web Bots</text>
    </g>
  </g>

  <!-- Node 3: Workflow Automation Pipeline -->
  <g class="node">
    <g class="float" style="animation-delay:-3.2s">
      <rect x="24" y="424" width="248" height="146" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <path d="M66 488H230" fill="none" stroke="#e6d5c8" stroke-width="4" stroke-linecap="round"/>
      <path d="M66 488H230" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" pathLength="100" stroke-dasharray="12 88"/>
      <circle cx="66" cy="488" r="24" fill="#e6d5c8"/>
      <path d="M56 480H76V494H65L59 499V494H56Z" fill="none" stroke="#1b1a19" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="148" cy="488" r="30" fill="#1b1a19" class="beat"/>
      <path d="M148 472l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round" class="twinkle"/>
      <circle cx="230" cy="488" r="24" fill="#c84000"/>
      <path d="M220 488l7 7 13-14" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="draw" pathLength="100"/>
      <text x="66" y="542" text-anchor="middle" font-size="11" font-weight="700" fill="#1b1a19">Trigger</text>
      <text x="148" y="542" text-anchor="middle" font-size="11" font-weight="700" fill="#1b1a19">Reason</text>
      <text x="230" y="542" text-anchor="middle" font-size="11" font-weight="700" fill="#1b1a19">Execute</text>
      <text x="148" y="600" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">n8n &amp; API Workflows</text>
    </g>
  </g>

  <!-- Node 4: Guardrails & Accuracy -->
  <g class="node">
    <g class="float" style="animation-delay:-4.6s">
      <rect x="524" y="416" width="234" height="156" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <!-- Accuracy gauge -->
      <path d="M558 504A52 52 0 0 1 662 504" fill="none" stroke="#e6d5c8" stroke-width="11" stroke-linecap="round"/>
      <path d="M558 504A52 52 0 0 1 654 476" fill="none" stroke="#c84000" stroke-width="11" stroke-linecap="round" class="draw" pathLength="100"/>
      <text x="610" y="498" text-anchor="middle" font-size="22" font-weight="700" fill="#1b1a19">98%</text>
      <text x="610" y="518" text-anchor="middle" font-size="10" font-weight="700" fill="#5c524b">ACCURACY</text>
      <!-- Mini rising bars -->
      <rect x="688" y="484" width="12" height="34" rx="4" fill="#e6d5c8" class="rise"/>
      <rect x="706" y="468" width="12" height="50" rx="4" fill="#1b1a19" class="rise" style="animation-delay:-.4s"/>
      <rect x="724" y="452" width="12" height="66" rx="4" fill="#c84000" class="rise" style="animation-delay:-.8s"/>
      <!-- Grounded pill -->
      <rect x="546" y="534" width="190" height="24" rx="12" fill="#f7eee8"/>
      <circle cx="566" cy="546" r="5" fill="#c84000"/>
      <text x="646" y="550" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1a19">ZERO HALLUCINATIONS</text>
      <text x="641" y="600" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">Verified Guardrails</text>
    </g>
  </g>
</svg>`;

const DESIGN_SVG = `<svg viewBox="10 5 770 680" preserveAspectRatio="xMidYMid meet" width="100%" style="display:block;width:100%;height:auto;overflow:visible" role="img" aria-label="Design, brand, video, and growth systems animation">
  <!-- Drafting rings -->
  <g class="spin" style="transform-origin:400px 338px">
    <circle cx="400" cy="338" r="146" fill="none" stroke="#c84000" stroke-width="2" stroke-dasharray="6 10"/>
    <circle cx="546" cy="338" r="8" fill="#c84000"/>
  </g>
  <g class="spin rev" style="transform-origin:400px 338px">
    <circle cx="400" cy="338" r="240" fill="none" stroke="#e6d5c8" stroke-width="2"/>
    <circle cx="160" cy="338" r="7" fill="#c84000"/>
    <circle cx="400" cy="578" r="7" fill="#1b1a19"/>
  </g>

  <!-- Connecting curves -->
  <path d="M400 338C325 275 275 215 190 190" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C325 275 275 215 190 190" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 338C480 275 535 210 610 185" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C480 275 535 210 610 185" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-.5s" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 338C315 395 255 455 185 490" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C315 395 255 455 185 490" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-1.0s" pathLength="100" stroke-dasharray="8 92"/>

  <path d="M400 338C485 395 540 455 615 490" fill="none" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
  <path d="M400 338C485 395 540 455 615 490" fill="none" stroke="#c84000" stroke-width="5" stroke-linecap="round" class="pulse" style="animation-delay:-1.5s" pathLength="100" stroke-dasharray="8 92"/>

  <!-- Center Design Hub -->
  <circle cx="400" cy="338" r="66" fill="#c84000" class="ripple"/>
  <circle cx="400" cy="338" r="66" fill="#c84000" class="ripple" style="animation-delay:-1.5s"/>
  <g class="beat">
    <circle cx="400" cy="338" r="64" fill="#c84000"/>
    <!-- Vector frame / pen mark -->
    <rect x="372" y="310" width="56" height="56" rx="10" fill="none" stroke="#ffffff" stroke-width="5"/>
    <circle cx="372" cy="310" r="6" fill="#1b1a19"/>
    <circle cx="428" cy="310" r="6" fill="#1b1a19"/>
    <circle cx="372" cy="366" r="6" fill="#1b1a19"/>
    <circle cx="428" cy="366" r="6" fill="#1b1a19"/>
    <circle cx="400" cy="338" r="10" fill="#ffffff"/>
  </g>

  <!-- Node 1: Brand Identity & Typography -->
  <g class="node">
    <g class="float" style="animation-delay:-0s">
      <rect x="28" y="64" width="236" height="162" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <rect x="46" y="82" width="90" height="84" rx="14" fill="#1b1a19"/>
      <text x="91" y="140" text-anchor="middle" font-size="44" font-weight="700" fill="#ffffff">Aa</text>
      <!-- Swatch column -->
      <rect x="148" y="82" width="98" height="24" rx="8" fill="#c84000" class="grow"/>
      <rect x="148" y="112" width="84" height="24" rx="8" fill="#e6d5c8" class="grow" style="animation-delay:-.6s"/>
      <rect x="148" y="142" width="66" height="24" rx="8" fill="#1b1a19" class="grow" style="animation-delay:-1.2s"/>
      <!-- Swatch dots -->
      <circle cx="60" cy="196" r="10" fill="#c84000" class="dot"/>
      <circle cx="88" cy="196" r="10" fill="#1b1a19" class="dot" style="animation-delay:-.3s"/>
      <circle cx="116" cy="196" r="10" fill="#e6d5c8" class="dot" style="animation-delay:-.6s"/>
      <rect x="148" y="190" width="98" height="12" rx="6" fill="#f7eee8"/>
      <rect x="148" y="190" width="56" height="12" rx="6" fill="#c84000" class="type"/>
      <text x="146" y="256" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">Brand Systems</text>
    </g>
  </g>

  <!-- Node 2: UI/UX & Figma Kits -->
  <g class="node">
    <g class="float" style="animation-delay:-1.7s">
      <rect x="524" y="60" width="234" height="166" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <rect x="542" y="78" width="198" height="20" rx="6" fill="#e6d5c8"/>
      <!-- Wireframe base -->
      <rect x="542" y="110" width="88" height="68" rx="8" fill="none" stroke="#1b1a19" stroke-width="2" stroke-dasharray="5 5"/>
      <rect x="642" y="112" width="96" height="10" rx="5" fill="#e6d5c8"/>
      <rect x="642" y="130" width="76" height="10" rx="5" fill="#e6d5c8"/>
      <rect x="642" y="152" width="68" height="24" rx="12" fill="none" stroke="#1b1a19" stroke-width="2"/>
      <!-- Filled reveal layer -->
      <g class="reveal">
        <rect x="542" y="110" width="88" height="68" rx="8" fill="#c84000"/>
        <circle cx="586" cy="144" r="16" fill="#ffffff"/>
        <rect x="642" y="112" width="96" height="10" rx="5" fill="#1b1a19"/>
        <rect x="642" y="130" width="76" height="10" rx="5" fill="#e6d5c8"/>
        <rect x="642" y="152" width="68" height="24" rx="12" fill="#c84000"/>
      </g>
      <!-- Cursor -->
      <g class="test">
        <path d="M686 164l18 8-8 3-4 8z" fill="#1b1a19" stroke="#ffffff" stroke-width="2"/>
      </g>
      <!-- Steps -->
      <path d="M554 202H728" stroke="#e6d5c8" stroke-width="3" stroke-linecap="round"/>
      <path d="M554 202H728" stroke="#c84000" stroke-width="3" stroke-linecap="round" class="draw" pathLength="100"/>
      <circle cx="554" cy="202" r="6" fill="#1b1a19"/>
      <circle cx="641" cy="202" r="6" fill="#1b1a19"/>
      <circle cx="728" cy="202" r="6" fill="#c84000"/>
      <text x="641" y="256" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">UI/UX Design</text>
    </g>
  </g>

  <!-- Node 3: Video & Motion Timeline -->
  <g class="node">
    <g class="float" style="animation-delay:-3.1s">
      <rect x="28" y="418" width="240" height="154" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <!-- Preview monitor -->
      <rect x="46" y="434" width="204" height="72" rx="12" fill="#1b1a19"/>
      <circle cx="148" cy="470" r="20" fill="#c84000" class="beat"/>
      <path d="M142 460l16 10-16 10z" fill="#ffffff"/>
      <!-- Timeline tracks -->
      <rect x="46" y="520" width="90" height="14" rx="4" fill="#c84000"/>
      <rect x="142" y="520" width="108" height="14" rx="4" fill="#e6d5c8"/>
      <rect x="46" y="542" width="60" height="14" rx="4" fill="#1b1a19"/>
      <rect x="112" y="542" width="76" height="14" rx="4" fill="#e6d5c8"/>
      <rect x="194" y="542" width="56" height="14" rx="4" fill="#1b1a19"/>
      <!-- Moving playhead -->
      <g class="head">
        <line x1="56" y1="514" x2="56" y2="562" stroke="#c84000" stroke-width="3" stroke-linecap="round"/>
        <circle cx="56" cy="514" r="4.5" fill="#c84000"/>
      </g>
      <text x="148" y="600" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">Video &amp; Motion</text>
    </g>
  </g>

  <!-- Node 4: SEO & Growth Marketing -->
  <g class="node">
    <g class="float" style="animation-delay:-4.5s">
      <rect x="524" y="406" width="234" height="168" rx="16" fill="#ffffff" style="filter:drop-shadow(0 14px 20px rgba(60,30,10,.14))"/>
      <!-- Search bar -->
      <rect x="542" y="422" width="198" height="28" rx="14" fill="#f7eee8"/>
      <circle cx="560" cy="436" r="5.5" fill="none" stroke="#1b1a19" stroke-width="2.5"/>
      <line x1="564" y1="440" x2="569" y2="445" stroke="#1b1a19" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="578" y="432" width="106" height="8" rx="4" fill="#1b1a19" class="type"/>
      <!-- Ranking cards -->
      <g class="down">
        <rect x="542" y="460" width="132" height="22" rx="6" fill="#e6d5c8"/>
        <rect x="552" y="468" width="76" height="6" rx="3" fill="#ffffff"/>
      </g>
      <g class="up">
        <rect x="542" y="492" width="132" height="24" rx="6" fill="#c84000"/>
        <rect x="552" y="501" width="84" height="6" rx="3" fill="#ffffff"/>
        <text x="660" y="509" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">★</text>
      </g>
      <!-- Side content icon -->
      <rect x="686" y="460" width="54" height="56" rx="10" fill="#1b1a19"/>
      <path d="M698 474h30M698 488h30M698 502h18" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <!-- Growth line -->
      <path d="M546 556L582 544L616 548L652 530L688 534L736 502M720 502H736V518" fill="none" stroke="#c84000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="draw" pathLength="100"/>
      <text x="641" y="600" text-anchor="middle" font-size="17" font-weight="700" fill="#1b1a19">SEO &amp; Growth</text>
    </g>
  </g>
</svg>`;

const SVG_MAP: Record<CategoryAnimKey, string> = {
  e: ENGINEERING_SVG,
  a: AI_SVG,
  d: DESIGN_SVG,
};

export function CategoryAnimation({ category }: { category: CategoryAnimKey }) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<SVGGElement>('.node'));
    const show = (test: (n: SVGGElement) => boolean) => {
      nodes.forEach((n) => n.classList.toggle('dim', !test(n)));
    };

    const listeners: Array<{ node: SVGGElement; onEnter: () => void; onLeave: () => void }> = [];
    nodes.forEach((n, i) => {
      n.style.animationDelay = `${i * 0.12}s`;
      const onEnter = () => show((m) => m === n);
      const onLeave = () => show(() => true);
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
      root.classList.toggle('paused', !visible);
    });
    observer.observe(root);

    return () => {
      observer.disconnect();
      listeners.forEach(({ node, onEnter, onLeave }) => {
        node.removeEventListener('pointerenter', onEnter);
        node.removeEventListener('pointerleave', onLeave);
      });
    };
  }, [category]);

  return (
    <div id="af-cat" ref={rootRef} key={category}>
      <div dangerouslySetInnerHTML={{ __html: SVG_MAP[category] }} />
      <style>{`
        #af-cat{max-width:780px;margin:0 auto;font-family:inherit}
        #af-cat .float{animation:af-cat-float 6s ease-in-out infinite}
        #af-cat .spin{animation:af-cat-spin 30s linear infinite}
        #af-cat .rev{animation-duration:45s;animation-direction:reverse}
        #af-cat .pulse{animation:af-cat-pulse 2.4s linear infinite}
        #af-cat .beat,#af-cat .grow,#af-cat .rise,#af-cat .dot,#af-cat .type,#af-cat .press,#af-cat .ripple,#af-cat .reply,#af-cat .twinkle{transform-box:fill-box;transform-origin:center}
        #af-cat .beat{animation:af-cat-beat 2.4s ease-in-out infinite}
        #af-cat .grow{transform-origin:left;animation:af-cat-grow 3.2s ease-in-out infinite}
        #af-cat .rise{transform-origin:bottom;animation:af-cat-rise 3.6s ease-in-out infinite}
        #af-cat .dot{animation:af-cat-beat .95s ease-in-out infinite}
        #af-cat .pulse-op{animation:af-cat-pulse-op 1.8s ease-in-out infinite}
        #af-cat .draw{stroke-dasharray:100;animation:af-cat-draw 5s ease-in-out infinite}
        #af-cat .type{transform-origin:left;animation:af-cat-type 5s ease-out infinite backwards}
        #af-cat .press{animation:af-cat-press 4s ease-in-out infinite}
        #af-cat .cursor{animation:af-cat-cursor 4s ease-in-out infinite}
        #af-cat .scroll{animation:af-cat-scroll 7s ease-in-out infinite}
        #af-cat .notify{animation:af-cat-notify 6s ease-in-out infinite}
        #af-cat .reply{animation:af-cat-reply 5s ease-out infinite}
        #af-cat .twinkle{animation:af-cat-twinkle 2.2s ease-in-out infinite}
        #af-cat .ripple{animation:af-cat-ripple 3s ease-out infinite}
        #af-cat .scan{animation:af-cat-scan 3.4s ease-in-out infinite}
        #af-cat .head{animation:af-cat-head 5s ease-in-out infinite}
        #af-cat .reveal{animation:af-cat-reveal 5s ease-in-out infinite}
        #af-cat .test{animation:af-cat-test 5s ease-in-out infinite}
        #af-cat .up{animation:af-cat-up 5s ease-in-out infinite}
        #af-cat .down{animation:af-cat-down 5s ease-in-out infinite}
        #af-cat .node{transition:opacity .35s ease;cursor:pointer}
        #af-cat .node.dim{opacity:.2}
        #af-cat.intro .node{animation:af-cat-enter .65s ease-out backwards}
        #af-cat.paused *{animation-play-state:paused!important}
        @keyframes af-cat-float{50%{transform:translateY(-13px)}}
        @keyframes af-cat-spin{to{transform:rotate(360deg)}}
        @keyframes af-cat-pulse{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
        @keyframes af-cat-pulse-op{50%{opacity:.4}}
        @keyframes af-cat-beat{50%{transform:scale(1.09)}}
        @keyframes af-cat-rise{50%{transform:scaleY(.6)}}
        @keyframes af-cat-grow{50%{transform:scaleX(.7)}}
        @keyframes af-cat-draw{0%{stroke-dashoffset:100}40%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
        @keyframes af-cat-type{0%{transform:scaleX(0)}25%,100%{transform:none}}
        @keyframes af-cat-press{50%,58%{transform:scale(.92)}}
        @keyframes af-cat-cursor{0%,100%{transform:translate(38px,16px)}45%,65%{transform:none}}
        @keyframes af-cat-scroll{0%,15%{transform:none}45%,65%{transform:translateY(-92px)}95%,100%{transform:none}}
        @keyframes af-cat-notify{0%,20%,85%,100%{opacity:0;transform:translateY(-18px)}30%,75%{opacity:1;transform:none}}
        @keyframes af-cat-reply{0%,18%{opacity:0;transform:scale(.82)}30%,90%{opacity:1;transform:none}100%{opacity:0}}
        @keyframes af-cat-twinkle{50%{transform:rotate(90deg) scale(.55)}}
        @keyframes af-cat-ripple{0%{opacity:.35;transform:none}100%{opacity:0;transform:scale(1.8)}}
        @keyframes af-cat-scan{0%,100%{transform:translateY(0)}50%{transform:translateY(90px)}}
        @keyframes af-cat-head{to{transform:translateX(176px)}}
        @keyframes af-cat-reveal{0%,20%{opacity:0}45%,90%{opacity:1}100%{opacity:0}}
        @keyframes af-cat-test{0%,35%{transform:translate(-18px,-18px)}65%,85%{transform:none}}
        @keyframes af-cat-up{0%,20%{transform:none}50%,90%{transform:translateY(-32px)}}
        @keyframes af-cat-down{0%,20%{transform:none}50%,90%{transform:translateY(32px)}}
        @keyframes af-cat-enter{from{opacity:0}}
        @media (prefers-reduced-motion: reduce){#af-cat svg *{animation:none!important}}
      `}</style>
    </div>
  );
}
