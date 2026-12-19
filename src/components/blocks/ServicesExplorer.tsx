'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { slugify } from '@/lib/slug'

export type ExplorerProject = { title: string; summary: string; practice: string }
type Area = { name: string; line: string; build: string[]; tools: string[]; proof: { label: string; url: string }[] }
type Group = { title: string; areas: Area[] }

const S_GUIDE = 'rgba(23,23,23,.13)'
const S_MUTED = 'rgba(23,23,23,.26)'
const S_INK = 'rgba(23,23,23,.54)'
const F_TOP = '#FFFFFF'
const F_SIDE = '#F3EEE8'
const F_SOFT = '#FAF8F5'
const F_ACCENT = 'rgba(242,96,4,.08)'
const ORANGE = '#F26004'

/** Minimal 2:1 isometric wireframe illustration tailored to each capability area. */
function CapabilityArt({ slug }: { slug: string }) {
  const renderArt = () => {
    switch (slug) {
      case 'ai-generative-ai':
        return (
          <>
            {/* Construction guides */}
            <line x1="36" y1="150" x2="284" y2="26" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="56" y1="42" x2="268" y2="148" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Lower output document plane */}
            <g>
              <polygon points="160,82 246,125 160,168 74,125" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <line x1="126" y1="126" x2="178" y2="100" stroke={S_MUTED} strokeWidth="1.2" strokeLinecap="round" />
              <line x1="138" y1="132" x2="196" y2="103" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
              <line x1="150" y1="138" x2="192" y2="117" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
            </g>
            {/* Projection pillars */}
            <line x1="88" y1="68" x2="88" y2="118" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
            <line x1="232" y1="68" x2="232" y2="118" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
            {/* Floating prompt canvas with selection frame */}
            <g className="iso-lift">
              <polygon points="160,24 238,63 160,102 82,63" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <polygon points="160,24 238,63 160,102 82,63" fill="none" stroke={S_GUIDE} strokeWidth="0.8" transform="translate(0 -5)" />
              {/* Spark mark */}
              <polygon points="160,46 168,59 184,63 168,67 160,80 152,67 136,63 152,59" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.3" strokeLinejoin="round" />
              <circle cx="160" cy="63" r="2.2" fill={ORANGE} />
              {/* Bounding handles */}
              <rect x="157.5" y="21.5" width="5" height="5" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
              <rect x="235.5" y="60.5" width="5" height="5" fill={F_TOP} stroke={ORANGE} strokeWidth="1" />
              <rect x="157.5" y="99.5" width="5" height="5" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
              <rect x="79.5" y="60.5" width="5" height="5" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            </g>
          </>
        )

      case 'machine-learning':
        return (
          <>
            <line x1="42" y1="156" x2="282" y2="36" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="48" y1="68" x2="274" y2="181" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Base grid sheet */}
            <polygon points="160,64 256,112 160,160 64,112" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            <line x1="112" y1="88" x2="208" y2="136" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="136" y1="76" x2="232" y2="124" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="88" y1="100" x2="184" y2="148" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="112" y1="136" x2="208" y2="88" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="136" y1="148" x2="232" y2="100" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="88" y1="124" x2="184" y2="76" stroke={S_GUIDE} strokeWidth="0.85" />
            {/* 3D isometric bars */}
            <g className="iso-lift">
              {/* Bar 1 */}
              <polygon points="116,102 132,94 148,102 132,110" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="116,102 132,110 132,126 116,118" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="132,110 148,102 148,118 132,126" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
              {/* Bar 2 */}
              <polygon points="144,74 160,66 176,74 160,82" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
              <polygon points="144,74 160,82 160,114 144,106" fill={F_SIDE} stroke={S_INK} strokeWidth="1.05" />
              <polygon points="160,82 176,74 176,106 160,114" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
              {/* Bar 3 (accent highlight) */}
              <polygon points="172,42 188,34 204,42 188,50" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.25" />
              <polygon points="172,42 188,50 188,102 172,94" fill={F_SIDE} stroke={S_INK} strokeWidth="1.1" />
              <polygon points="188,50 204,42 204,94 188,102" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
              {/* Trend curve */}
              <polyline points="96,112 132,96 160,68 188,36 226,22" fill="none" stroke={ORANGE} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="132" cy="96" r="2.6" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
              <circle cx="160" cy="68" r="2.6" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
              <circle cx="188" cy="36" r="3" fill={ORANGE} />
            </g>
          </>
        )

      case 'deep-learning-computer-vision':
        return (
          <>
            <line x1="50" y1="154" x2="274" y2="42" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="60" y1="36" x2="262" y2="137" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Back vertical plane (input tensor) */}
            <polygon points="168,30 236,64 236,134 168,100" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <line x1="185" y1="38.5" x2="185" y2="108.5" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="202" y1="47" x2="202" y2="117" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="219" y1="55.5" x2="219" y2="125.5" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="168" y1="54" x2="236" y2="88" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="168" y1="77" x2="236" y2="111" stroke={S_GUIDE} strokeWidth="0.85" />
            {/* Middle feature plane */}
            <g className="iso-lift">
              <polygon points="128,50 196,84 196,154 128,120" fill={F_TOP} fillOpacity="0.9" stroke={S_INK} strokeWidth="1.15" />
              {/* Patch grid */}
              <polygon points="145,74 162,82.5 162,102.5 145,94" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.2" />
              <polygon points="162,82.5 179,91 179,111 162,102.5" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.9" />
              <polygon points="145,94 162,102.5 162,122.5 145,114" fill={F_SOFT} stroke={S_MUTED} strokeWidth="0.9" />
              {/* Front lens/reticle plane */}
              <polygon points="88,70 156,104 156,174 88,140" fill={F_TOP} fillOpacity="0.72" stroke={S_MUTED} strokeWidth="1" />
              {/* Detection corner brackets */}
              <polyline points="103,103 103,95 111,99" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <polyline points="133,110 141,114 141,122" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <polyline points="103,127 103,135 111,139" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <polyline points="133,150 141,154 141,146" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <line x1="103" y1="95" x2="145" y2="74" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
              <line x1="141" y1="154" x2="179" y2="135" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
            </g>
          </>
        )

      case 'ai-agents':
        return (
          <>
            {/* Concentric isometric orbit ellipses */}
            <ellipse cx="160" cy="96" rx="110" ry="52" fill="none" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="3 4" />
            <ellipse cx="160" cy="96" rx="68" ry="32" fill="none" stroke={S_MUTED} strokeWidth="0.95" />
            {/* Connection rays */}
            <line x1="160" y1="88" x2="86" y2="112" stroke={S_MUTED} strokeWidth="1" />
            <line x1="160" y1="88" x2="236" y2="74" stroke={ORANGE} strokeWidth="1.15" />
            <line x1="160" y1="88" x2="220" y2="134" stroke={S_MUTED} strokeWidth="1" />
            <line x1="160" y1="88" x2="108" y2="56" stroke={S_MUTED} strokeWidth="1" />
            {/* Satellite node cards */}
            <g>
              <polygon points="86,98 110,110 86,122 62,110" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
              <polygon points="62,110 86,122 86,129 62,117" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="86,122 110,110 110,117 86,129" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            </g>
            <g>
              <polygon points="220,120 244,132 220,144 196,132" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
              <polygon points="196,132 220,144 220,151 196,139" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="220,144 244,132 244,139 220,151" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            </g>
            <g>
              <polygon points="108,43 130,54 108,65 86,54" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
              <polygon points="86,54 108,65 108,71 86,60" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="108,65 130,54 130,60 108,71" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            </g>
            {/* Active satellite tool */}
            <g className="iso-lift">
              <polygon points="236,56 262,69 236,82 210,69" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.25" />
              <polygon points="210,69 236,82 236,89 210,76" fill={F_SIDE} stroke={S_INK} strokeWidth="1" />
              <polygon points="236,82 262,69 262,76 236,89" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            </g>
            {/* Central orchestrator cube */}
            <g className="iso-lift">
              <polygon points="160,58 192,74 160,90 128,74" fill={F_TOP} stroke={S_INK} strokeWidth="1.3" />
              <polygon points="128,74 160,90 160,114 128,98" fill={F_SIDE} stroke={S_INK} strokeWidth="1.2" />
              <polygon points="160,90 192,74 192,98 160,114" fill={F_TOP} stroke={S_INK} strokeWidth="1.2" />
              <circle cx="160" cy="74" r="3.4" fill={ORANGE} />
            </g>
          </>
        )

      case 'agentic-os':
        return (
          <>
            <line x1="48" y1="158" x2="280" y2="42" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Fanned cascading OS planes */}
            <polygon points="196,26 266,61 266,125 196,90" fill={F_SOFT} stroke={S_GUIDE} strokeWidth="1" />
            <polygon points="174,37 244,72 244,136 174,101" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="152,48 222,83 222,147 152,112" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
            <g className="iso-lift">
              <polygon points="130,59 200,94 200,158 130,123" fill={F_TOP} stroke={S_INK} strokeWidth="1.2" />
              {/* Governance bar / header dots */}
              <line x1="130" y1="73" x2="200" y2="108" stroke={S_MUTED} strokeWidth="0.9" />
              <circle cx="139" cy="70" r="1.8" fill={ORANGE} />
              <circle cx="145" cy="73" r="1.8" fill={S_MUTED} />
              <circle cx="151" cy="76" r="1.8" fill={S_MUTED} />
              {/* Inner system rows */}
              <polygon points="142,88 188,111 188,125 142,102" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.1" />
              <line x1="142" y1="112" x2="178" y2="130" stroke={S_MUTED} strokeWidth="1.1" strokeLinecap="round" />
              <line x1="142" y1="120" x2="170" y2="134" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
            </g>
            {/* Front stacked control plane */}
            <polygon points="74,90 124,115 124,160 74,135" fill={F_SIDE} fillOpacity="0.92" stroke={S_MUTED} strokeWidth="1" />
            <circle cx="99" cy="126" r="7" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            <circle cx="99" cy="126" r="2.2" fill={ORANGE} />
            <line x1="124" y1="134" x2="130" y2="131" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="2 2" />
          </>
        )

      case 'crm-systems':
        return (
          <>
            <line x1="42" y1="148" x2="278" y2="30" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Board surface */}
            <polygon points="160,34 268,88 160,142 52,88" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1.05" />
            <polygon points="52,88 160,142 160,152 52,98" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="160,142 268,88 268,98 160,152" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            {/* Pipeline lanes */}
            <line x1="124" y1="52" x2="232" y2="106" stroke={S_GUIDE} strokeWidth="1" />
            <line x1="88" y1="70" x2="196" y2="124" stroke={S_GUIDE} strokeWidth="1" />
            {/* Deal cards */}
            <polygon points="116,74 140,86 124,94 100,82" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="148,90 172,102 156,110 132,98" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="154,58 178,70 162,78 138,66" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            <g className="iso-lift">
              <polygon points="196,64 226,79 208,88 178,73" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.25" />
              <circle cx="202" cy="76" r="2.2" fill={ORANGE} />
              <line x1="184" y1="100" x2="218" y2="83" stroke={ORANGE} strokeWidth="1" strokeDasharray="2 3" />
            </g>
          </>
        )

      case 'erp-systems':
        return (
          <>
            <line x1="40" y1="154" x2="280" y2="34" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Modular base platform */}
            <polygon points="160,64 252,110 160,156 68,110" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            {/* Module cube left */}
            <polygon points="122,74 150,88 122,102 94,88" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="94,88 122,102 122,126 94,112" fill={F_SIDE} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="122,102 150,88 150,112 122,126" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            {/* Module cube right */}
            <polygon points="198,74 226,88 198,102 170,88" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="170,88 198,102 198,126 170,112" fill={F_SIDE} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="198,102 226,88 226,112 198,126" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            {/* Raised central core module */}
            <g className="iso-lift">
              <polygon points="160,30 192,46 160,62 128,46" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.3" />
              <polygon points="128,46 160,62 160,92 128,76" fill={F_SIDE} stroke={S_INK} strokeWidth="1.15" />
              <polygon points="160,62 192,46 192,76 160,92" fill={F_TOP} stroke={S_INK} strokeWidth="1.15" />
              <line x1="128" y1="68" x2="108" y2="78" stroke={ORANGE} strokeWidth="1" strokeDasharray="2 3" />
              <line x1="192" y1="68" x2="212" y2="78" stroke={ORANGE} strokeWidth="1" strokeDasharray="2 3" />
            </g>
            {/* Front summary cube */}
            <polygon points="160,104 188,118 160,132 132,118" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
            <polygon points="132,118 160,132 160,146 132,132" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="160,132 188,118 188,132 160,146" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
          </>
        )

      case 'backend-apis':
        return (
          <>
            <line x1="40" y1="150" x2="282" y2="29" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="62" y1="38" x2="262" y2="138" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Chassis bottom plane */}
            <polygon points="160,44 246,87 160,130 74,87" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" transform="translate(0 18)" />
            {/* Main API block */}
            <g className="iso-lift">
              <polygon points="160,40 234,77 160,114 86,77" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <polygon points="86,77 160,114 160,136 86,99" fill={F_SIDE} stroke={S_INK} strokeWidth="1.15" />
              <polygon points="160,114 234,77 234,99 160,136" fill={F_TOP} stroke={S_INK} strokeWidth="1.15" />
              {/* Recessed schema / endpoint slot */}
              <polygon points="160,58 202,79 160,100 118,79" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
              {/* API angle brackets */}
              <polyline points="150,75 142,79 150,83" fill="none" stroke={ORANGE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="170,75 178,79 170,83" fill="none" stroke={ORANGE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="163" y1="73" x2="157" y2="85" stroke={S_INK} strokeWidth="1.2" strokeLinecap="round" />
              {/* Side port indicators */}
              <circle cx="106" cy="98" r="2.2" fill={ORANGE} />
              <circle cx="116" cy="103" r="2.2" fill={S_MUTED} />
              <circle cx="126" cy="108" r="2.2" fill={S_MUTED} />
            </g>
            {/* Endpoint pill connector */}
            <line x1="216" y1="54" x2="254" y2="35" stroke={S_MUTED} strokeWidth="1" strokeDasharray="2 3" />
            <circle cx="256" cy="34" r="3" fill={F_TOP} stroke={ORANGE} strokeWidth="1.3" />
          </>
        )

      case 'websites-frontend':
        return (
          <>
            <line x1="42" y1="158" x2="280" y2="39" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Stacked browser panes */}
            <polygon points="176,26 254,65 254,129 176,90" fill={F_SOFT} stroke={S_GUIDE} strokeWidth="1" />
            <polygon points="146,41 224,80 224,144 146,105" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <g className="iso-lift">
              <polygon points="108,58 196,102 196,162 108,118" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <line x1="108" y1="72" x2="196" y2="116" stroke={S_MUTED} strokeWidth="0.95" />
              <circle cx="118" cy="69" r="1.9" fill={ORANGE} />
              <circle cx="124" cy="72" r="1.9" fill={S_MUTED} />
              <circle cx="130" cy="75" r="1.9" fill={S_MUTED} />
              {/* Hero layout skeleton */}
              <polygon points="120,88 184,120 184,136 120,104" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.05" />
              <polygon points="120,111 149,125.5 149,138 120,123.5" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.9" />
              <polygon points="155,128.5 184,143 184,155.5 155,141" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.9" />
            </g>
          </>
        )

      case 'mobile-apps':
        return (
          <>
            <line x1="48" y1="156" x2="274" y2="43" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Secondary device frame */}
            <polygon points="178,44 226,68 226,144 178,120" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1.05" />
            <line x1="196" y1="59" x2="208" y2="65" stroke={S_MUTED} strokeWidth="1.3" strokeLinecap="round" />
            {/* Primary device frame */}
            <g className="iso-lift">
              <polygon points="118,46 168,71 168,155 118,130" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <line x1="137" y1="62" x2="149" y2="68" stroke={S_INK} strokeWidth="1.2" strokeLinecap="round" />
              {/* Inner app cards */}
              <polygon points="128,74 158,89 158,113 128,98" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.15" />
              <line x1="128" y1="108" x2="156" y2="122" stroke={S_MUTED} strokeWidth="1.1" strokeLinecap="round" />
              <line x1="128" y1="116" x2="150" y2="127" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
              {/* Floating component card */}
              <polygon points="94,94 128,111 128,129 94,112" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
              <circle cx="104" cy="107" r="2.5" fill={ORANGE} />
              <line x1="110" y1="110" x2="122" y2="116" stroke={S_MUTED} strokeWidth="1.1" strokeLinecap="round" />
            </g>
          </>
        )

      case 'ui-ux-graphic-design':
        return (
          <>
            <line x1="46" y1="154" x2="276" y2="39" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Back UI wireframe panel */}
            <polygon points="168,32 238,67 238,131 168,96" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            <circle cx="192" cy="70" r="10" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <line x1="208" y1="74" x2="228" y2="84" stroke={S_MUTED} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="208" y1="84" x2="224" y2="92" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
            {/* Foreground swatch / token grid */}
            <g className="iso-lift">
              <polygon points="104,56 174,91 174,155 104,120" fill={F_TOP} fillOpacity="0.95" stroke={S_INK} strokeWidth="1.2" />
              <polygon points="116,74 134,83 134,101 116,92" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.15" />
              <polygon points="140,86 158,95 158,113 140,104" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.95" />
              <polygon points="116,98 134,107 134,125 116,116" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.95" />
              <polygon points="140,110 158,119 158,137 140,128" fill={F_SOFT} stroke={S_MUTED} strokeWidth="0.95" />
              {/* Bezier handles */}
              <circle cx="104" cy="56" r="2.5" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
              <circle cx="174" cy="155" r="2.5" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
            </g>
          </>
        )

      case 'devops-cloud':
        return (
          <>
            <line x1="28" y1="146" x2="292" y2="14" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="36" y1="54" x2="286" y2="179" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            {/* Infrastructure mesh base */}
            <polygon points="160,52 272,108 160,164 48,108" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            {/* Pipeline connectors */}
            <line x1="112" y1="98" x2="160" y2="74" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="160" y1="74" x2="208" y2="98" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="112" y1="98" x2="160" y2="122" stroke={S_MUTED} strokeWidth="1" />
            <line x1="208" y1="98" x2="160" y2="122" stroke={S_MUTED} strokeWidth="1" />
            {/* Left cluster node */}
            <polygon points="112,78 136,90 112,102 88,90" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="88,90 112,102 112,120 88,108" fill={F_SIDE} stroke={S_INK} strokeWidth="1.05" />
            <polygon points="112,102 136,90 136,108 112,120" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
            {/* Right cluster node */}
            <polygon points="208,78 232,90 208,102 184,90" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="184,90 208,102 208,120 184,108" fill={F_SIDE} stroke={S_INK} strokeWidth="1.05" />
            <polygon points="208,102 232,90 232,108 208,120" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
            {/* Central raised gateway / cloud node */}
            <g className="iso-lift">
              <polygon points="160,32 190,47 160,62 130,47" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.3" />
              <polygon points="130,47 160,62 160,86 130,71" fill={F_SIDE} stroke={S_INK} strokeWidth="1.15" />
              <polygon points="160,62 190,47 190,71 160,86" fill={F_TOP} stroke={S_INK} strokeWidth="1.15" />
              <circle cx="160" cy="47" r="2.8" fill={ORANGE} />
            </g>
            {/* Front monitor cube */}
            <polygon points="160,110 184,122 160,134 136,122" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
            <polygon points="136,122 160,134 160,148 136,136" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="160,134 184,122 184,136 160,148" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
          </>
        )

      default:
        return (
          <>
            <line x1="48" y1="152" x2="272" y2="40" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="160,64 236,102 160,140 84,102" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <g className="iso-lift">
              <polygon points="160,36 228,70 160,104 92,70" fill={F_TOP} stroke={S_INK} strokeWidth="1.2" />
              <circle cx="160" cy="70" r="3.2" fill={ORANGE} />
            </g>
          </>
        )
    }
  }

  return (
    <div className="cx-art" aria-hidden="true">
      <svg viewBox="0 0 320 184" fill="none" focusable="false">
        {renderArt()}
      </svg>
    </div>
  )
}

/** Light-theme service-line switcher with gliding active pill + directional bento transition. Deep links like /services#crm-systems switch to and highlight the matching card. */
export function ServicesExplorer({ groups }: { groups: Group[]; projects?: Record<string, ExplorerProject> }) {
  const [g, setG] = useState(0)
  const [displayed, setDisplayed] = useState(0)
  const [phase, setPhase] = useState<'idle' | 'leaving'>('idle')
  const [dir, setDir] = useState<1 | -1>(1)
  const [highlighted, setHighlighted] = useState<string | null>(null)
  const [thumb, setThumb] = useState<{ x: number; w: number; ready: boolean }>({ x: 0, w: 0, ready: false })

  const navRef = useRef<HTMLDivElement | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const timerRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => clearTimer, [clearTimer])

  const switchTo = useCallback((nextIdx: number, highlightSlug: string | null = null) => {
    clearTimer()
    setG(nextIdx)
    setHighlighted(highlightSlug)

    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (nextIdx === displayed) {
      setPhase('idle')
      return
    }
    const nextDir: 1 | -1 = nextIdx > displayed ? 1 : -1
    setDir(nextDir)

    if (reduced) {
      setDisplayed(nextIdx)
      setPhase('idle')
      return
    }

    setPhase('leaving')
    timerRef.current = window.setTimeout(() => {
      setDisplayed(nextIdx)
      setPhase('idle')
      timerRef.current = null
    }, 180)
  }, [clearTimer, displayed])

  const measureThumb = useCallback(() => {
    const btn = tabRefs.current[g]
    if (!btn) return
    setThumb({ x: btn.offsetLeft, w: btn.offsetWidth, ready: true })
  }, [g])

  useLayoutEffect(() => {
    measureThumb()
  }, [measureThumb, groups])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const ro = new ResizeObserver(measureThumb)
    ro.observe(nav)
    window.addEventListener('resize', measureThumb)
    document.fonts?.ready.then(measureThumb).catch(() => {})
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measureThumb)
    }
  }, [measureThumb])

  const fromHash = useCallback(() => {
    const h = decodeURIComponent(window.location.hash.slice(1))
    if (!h) return false
    for (let gi = 0; gi < groups.length; gi++) {
      const match = groups[gi].areas.find((x) => slugify(x.name) === h)
      if (match) {
        switchTo(gi, h)
        window.setTimeout(() => {
          const el = document.getElementById(h)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
          else document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 240)
        return true
      }
    }
    return false
  }, [groups, switchTo])

  useEffect(() => {
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [fromHash])

  const group = groups[displayed]
  if (!group) return null

  return (
    <div className="cx-wrap">
      <div className="cx-nav-scroll">
        <div className="cx-nav" role="tablist" aria-label="Service lines" ref={navRef}>
          <span
            className={`cx-thumb${thumb.ready ? ' ready' : ''}`}
            aria-hidden="true"
            style={{ width: thumb.w, transform: `translate3d(${thumb.x}px, 0, 0)` }}
          />
          {groups.map((x, i) => (
            <button
              key={x.title}
              ref={(el) => { tabRefs.current[i] = el }}
              type="button"
              role="tab"
              aria-selected={i === g}
              className={`cx-pill${i === g ? ' on' : ''}`}
              onClick={() => {
                switchTo(i, null)
                tabRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
              }}
            >
              <span>{x.title}</span>
              <span className="cx-count">{x.areas.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className={`cx-bento${phase === 'leaving' ? ' is-leaving' : ' is-entering'}`}
        role="tabpanel"
        aria-label={group.title}
        data-count={group.areas.length}
        data-dir={dir}
        key={displayed}
      >
        {group.areas.map((area, idx) => {
          const slug = slugify(area.name)
          const isSingle = group.areas.length === 1
          return (
            <article
              key={area.name}
              id={slug}
              className={`cx-card${isSingle ? ' is-single' : ''}${highlighted === slug ? ' is-target' : ''}`}
              style={{ ['--i' as string]: idx }}
            >
              {isSingle ? (
                <>
                  <div className="cx-card-body">
                    <h3>{area.name}</h3>
                    {area.line && <p className="cx-line">{area.line}</p>}
                    {(!!area.build.length || !!area.tools.length) && (
                      <ul className="cx-chips">
                        {area.build.map((b) => (
                          <li key={`b-${b}`} className="cx-chip is-build">{b}</li>
                        ))}
                        {area.tools.map((t) => (
                          <li key={`t-${t}`} className="cx-chip is-tool">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <CapabilityArt slug={slug} />
                </>
              ) : (
                <>
                  <h3>{area.name}</h3>
                  <CapabilityArt slug={slug} />
                  <div className="cx-card-foot">
                    {area.line && <p className="cx-line">{area.line}</p>}
                    {(!!area.build.length || !!area.tools.length) && (
                      <ul className="cx-chips">
                        {area.build.map((b) => (
                          <li key={`b-${b}`} className="cx-chip is-build">{b}</li>
                        ))}
                        {area.tools.map((t) => (
                          <li key={`t-${t}`} className="cx-chip is-tool">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
