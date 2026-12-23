'use client';

import React from 'react';

export default function LoaderAndControls() {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: "<div aria-label=\"Loading FORMKALP\" class=\"fk-cinematic-loader\" id=\"fkCinematicLoader\" role=\"status\"><div class=\"fk-loader-symbol\">F<span>/</span></div><div class=\"fk-loader-word\">FORMKALP<span>™</span></div><div class=\"fk-loader-track\"><i></i></div><small>THE ERA OF NEW FORMS —</small></div>\n<div aria-hidden=\"true\" class=\"fk-scroll-track\"><span id=\"fkScrollProgress\"></span></div>\n<a class=\"skip-link\" href=\"#home-hero\">Skip to content</a><button aria-label=\"Back to top\" class=\"back-top\" id=\"backTop\" type=\"button\">↑</button><div aria-hidden=\"true\" id=\"pageTransition\"></div>",
      }}
      style={{ display: 'contents' }}
    />
  );
}
