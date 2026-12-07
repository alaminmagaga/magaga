/**
 * Hand-drawn line-art vignettes for research cards and illustrative device
 * mockups for project cards. These are decorative illustrations, not data:
 * no axes, values or results are drawn. Replace with real figures and
 * screenshots by adding `figures` / `cover` to a content entry.
 */

const O = '#F97316';

// ---- Research vignettes (viewBox 0 0 320 180) ----
const vignettes: Record<string, string> = {
  nutrition: `
    <rect x="66" y="26" width="28" height="128" rx="3" fill="#fff"/>
    <path d="M66 42h9M66 56h14M66 70h9M66 84h14M66 98h9M66 112h14M66 126h9M66 140h14" stroke-width="1.6"/>
    <path d="M102 70l-8 6 8 6z" fill="${O}" stroke-width="1.8"/>
    <path d="M140 112h96c0 22-20 38-48 38s-48-16-48-38z" fill="#fff"/>
    <path d="M150 112c4-14 18-22 38-22s34 8 38 22" fill="${O}"/>
    <path d="M166 102h0M180 96h0M196 96h0M210 102h0M174 106h0M204 106h0" stroke="#fff" stroke-width="4"/>
    <path d="M230 98l34-40" stroke-width="2.4"/><ellipse cx="268" cy="52" rx="7" ry="10" transform="rotate(40 268 52)" fill="#fff"/>
    <path d="M262 112c0-7 9-9 12-3 3-6 12-4 12 3 0 8-12 14-12 14s-12-6-12-14z" fill="#fff" stroke-width="2"/>
  `,
  shutdown: `
    <circle cx="100" cy="118" r="7" fill="${O}" stroke-width="2"/>
    <path d="M80 100c12-12 28-12 40 0M64 84c22-22 50-22 72 0M48 68c32-32 72-32 104 0" stroke-width="2.6"/>
    <path d="M52 140L150 46" stroke="${O}" stroke-width="4"/>
    <rect x="184" y="96" width="84" height="58" rx="4" fill="#fff"/>
    <path d="M206 96h40" stroke-width="5"/>
    <path d="M210 98l6-46 36 4-6 44" fill="#fff"/>
    <path d="M222 74l7 7 13-15" stroke="${O}" stroke-width="2.8"/>
    <path d="M196 120h60" stroke-width="1.6"/>
  `,
  geoai: `
    <rect x="112" y="58" width="176" height="104" rx="8" fill="#fff"/>
    <path d="M112 92h176M112 126h176M156 58v104M202 58v104M246 58v104" stroke-width="1.6"/>
    <rect x="160" y="96" width="38" height="26" rx="3" fill="${O}" stroke-width="1.8"/>
    <rect x="206" y="96" width="36" height="26" rx="3" fill="${O}" stroke-width="1.8"/>
    <rect x="206" y="130" width="36" height="28" rx="3" fill="#FFD2A8" stroke-width="1.8"/>
    <rect x="160" y="62" width="38" height="26" rx="3" fill="#FFD2A8" stroke-width="1.8"/>
    <ellipse cx="202" cy="112" rx="62" ry="38" stroke="${O}" stroke-width="2" stroke-dasharray="6 6"/>
    <g transform="rotate(-24 64 50)">
      <rect x="54" y="40" width="20" height="20" rx="3" fill="#fff"/>
      <rect x="22" y="44" width="28" height="12" rx="2" fill="#fff"/><path d="M36 44v12M50 50h4" stroke-width="1.6"/>
      <rect x="78" y="44" width="28" height="12" rx="2" fill="#fff"/><path d="M92 44v12M74 50h4" stroke-width="1.6"/>
    </g>
    <path d="M80 76l22 14M88 64l24 10" stroke="${O}" stroke-width="2" stroke-dasharray="3 6"/>
  `,
  cholera: `
    <path d="M104 28c-24 34-40 56-40 78a40 40 0 0 0 80 0c0-22-16-44-40-78z" fill="#fff"/>
    <path d="M74 112c10 6 20 6 30 0s20-6 30 0" stroke="${O}" stroke-width="2.4"/>
    <circle cx="170" cy="112" r="30" fill="#fff"/>
    <path d="M192 134l26 26" stroke-width="6"/>
    <rect x="156" y="104" width="22" height="10" rx="5" fill="${O}" stroke-width="1.8" transform="rotate(-25 167 109)"/>
    <path d="M154 116c-6 2-8 6-12 4M180 100c4-4 8-2 10-6" stroke-width="1.4"/>
    <circle cx="178" cy="124" r="4" fill="#fff" stroke-width="1.6"/>
    <rect x="226" y="34" width="70" height="64" rx="5" fill="#fff"/>
    <path d="M226 50h70M240 28v12M282 28v12" stroke-width="2"/>
    <path d="M238 62h8M254 62h8M270 62h8M238 76h8M254 76h8M286 62h0" stroke-width="2.4"/>
    <rect x="266" y="70" width="16" height="14" rx="2" fill="${O}" stroke-width="1.8"/>
  `,
  reservoir: `
    <path d="M40 112c20 0 30 46 70 46h110c40 0 50-46 70-46" fill="#fff"/>
    <path d="M58 126c10 4 18 4 28 0s18-4 28 0 18 4 28 0 18-4 28 0 18 4 28 0 18-4 28 0 18 4 28 0" stroke="${O}" stroke-width="2.4"/>
    <path d="M86 142c10 4 18 4 28 0s18-4 28 0 18 4 28 0 18-4 28 0 18 4 28 0" stroke-width="1.6"/>
    <path d="M150 70v80" stroke-width="2.6"/>
    <path d="M150 80h10M150 92h6M150 104h10M150 116h6M150 128h10" stroke-width="1.6"/>
    <path d="M140 118l10 0" stroke="${O}" stroke-width="3"/>
    <g transform="rotate(18 248 46)">
      <rect x="238" y="36" width="20" height="20" rx="3" fill="#fff"/>
      <rect x="206" y="40" width="28" height="12" rx="2" fill="#fff"/><path d="M220 40v12M234 46h4" stroke-width="1.6"/>
      <rect x="262" y="40" width="28" height="12" rx="2" fill="#fff"/><path d="M276 40v12M258 46h4" stroke-width="1.6"/>
    </g>
    <path d="M232 74l-30 34M246 76l-12 36" stroke="${O}" stroke-width="2" stroke-dasharray="3 6"/>
  `,
  compute: `
    <rect x="70" y="30" width="86" height="124" rx="6" fill="#fff"/>
    <rect x="80" y="42" width="66" height="26" rx="3" fill="#fff"/><rect x="80" y="78" width="66" height="26" rx="3" fill="#fff"/><rect x="80" y="114" width="66" height="26" rx="3" fill="#fff"/>
    <circle cx="134" cy="55" r="3.5" fill="${O}" stroke-width="1.4"/><circle cx="134" cy="91" r="3.5" fill="${O}" stroke-width="1.4"/><circle cx="134" cy="127" r="3.5" fill="#fff" stroke-width="1.4"/>
    <path d="M90 55h22M90 91h22M90 127h22" stroke-width="2"/>
    <path d="M188 40l-14 34h14l-10 32 30-42h-16l12-24z" fill="${O}"/>
    <circle cx="236" cy="128" r="9" fill="#fff"/><circle cx="276" cy="100" r="9" fill="#fff"/><circle cx="270" cy="148" r="9" fill="${O}"/><circle cx="214" cy="160" r="6" fill="#fff"/>
    <path d="M244 124l24-18M243 134l19 10M276 109l-4 30M229 134l-11 20" stroke-width="1.8"/>
    <path d="M156 128h70" stroke-width="1.8" stroke-dasharray="4 6"/>
  `,
  adaptation: `
    <circle cx="92" cy="62" r="20" fill="${O}" stroke-width="2.2"/>
    <path d="M92 28v-8M92 104v-8M58 62h-8M134 62h-8M68 38l-6-6M116 38l6-6" stroke="${O}" stroke-width="2.4"/>
    <path d="M70 92c0-10 10-16 18-12 4-12 22-14 28-2 12-2 18 10 12 18H70z" fill="#fff"/>
    <rect x="176" y="34" width="96" height="124" rx="6" fill="#fff"/>
    <rect x="204" y="28" width="40" height="14" rx="4" fill="#fff"/>
    <path d="M192 70l6 6 10-12M192 102l6 6 10-12M192 134l6 6 10-12" stroke="${O}" stroke-width="2.4"/>
    <path d="M218 70h38M218 102h38M218 134h26" stroke-width="2"/>
    <path d="M122 150c0-12 8-20 18-20s18 8 18 20c0 12-18 26-18 26s-18-14-18-26z" fill="#fff"/>
    <circle cx="140" cy="150" r="5" fill="${O}" stroke-width="1.8"/>
  `,
  conflict: `
    <circle cx="96" cy="58" r="22" fill="${O}" stroke-width="2.2"/>
    <path d="M96 22v-8M96 102v-8M60 58h-8M140 58h-8M70 32l-6-6M122 32l6-6M70 84l-6 6M122 84l6 6" stroke="${O}" stroke-width="2.4"/>
    <path d="M40 150h240" stroke-width="2.6"/>
    <path d="M90 150l10 10-8 8M160 150l-6 12 10 6M226 150l8 8" stroke-width="1.8"/>
    <path d="M176 150c0-30 6-56 22-76" stroke-width="2.4"/>
    <path d="M196 82c8-2 14 2 14 10-8 2-14-2-14-10zM188 98c-8-2-14 2-14 10 8 2 14-2 14-10zM192 114c8-2 14 2 14 10-8 2-14-2-14-10z" fill="#fff" stroke-width="2"/>
    <path d="M250 74l26 46h-52z" fill="#fff"/>
    <path d="M250 90v14M250 112v1" stroke="${O}" stroke-width="3.2"/>
  `,
  mental: `
    <path d="M128 156v-22c-18-8-30-26-30-48 0-32 24-56 56-56 30 0 52 22 52 52 0 6 6 14 10 20 2 4-2 6-6 6h-6v14c0 6-4 10-10 10h-14v24" fill="#fff"/>
    <path d="M146 78c0-8 11-10 14-3 3-7 14-5 14 3 0 10-14 17-14 17s-14-7-14-17z" fill="${O}" stroke-width="2"/>
    <path d="M232 132c14-24 24-18 34-40s18-30 30-30" stroke="${O}" stroke-width="2.2" stroke-dasharray="1 7"/>
    <circle cx="232" cy="132" r="5" fill="#fff" stroke-width="2"/><circle cx="266" cy="92" r="5" fill="${O}" stroke-width="2"/><circle cx="296" cy="62" r="5" fill="#fff" stroke-width="2"/>
  `,
  network: `
    <path d="M100 60l60-20M100 60l60 40M100 60l60 80M100 120l60-80M100 120l60-20M100 120l60 20M160 40l60 30M160 100l60-30M160 100l60 40M160 140l60 0" stroke-width="1.6"/>
    <circle cx="100" cy="60" r="10" fill="#fff"/><circle cx="100" cy="120" r="10" fill="${O}"/>
    <circle cx="160" cy="40" r="10" fill="#fff"/><circle cx="160" cy="100" r="10" fill="${O}"/><circle cx="160" cy="140" r="10" fill="#fff"/>
    <circle cx="220" cy="70" r="10" fill="#fff"/><circle cx="220" cy="140" r="10" fill="${O}"/>
  `,
};

export function vignette(name: string): string {
  return vignettes[name] ?? vignettes.network;
}

// ---- Device mockups (viewBox 0 0 320 180) ----
function screen(type: string, x: number, y: number, w: number, h: number, title: string): string {
  const t = title.length > 16 ? title.slice(0, 15) + '…' : title;
  const header = `<rect x="${x}" y="${y}" width="${w}" height="${Math.round(h * 0.16)}" fill="#111" stroke="none"/>
    <text x="${x + 6}" y="${y + Math.round(h * 0.11)}" fill="#fff" stroke="none" font-size="${w > 90 ? 8 : 6.5}" font-weight="700" font-family="Plus Jakarta Sans Variable, sans-serif">${t}</text>
    <circle cx="${x + w - 8}" cy="${y + Math.round(h * 0.08)}" r="2.4" fill="${O}" stroke="none"/>`;
  const top = y + Math.round(h * 0.16);
  const ih = h - Math.round(h * 0.16);
  switch (type) {
    case 'chat': {
      const bw = w * 0.62;
      return `${header}
        <rect x="${x + 6}" y="${top + ih * 0.1}" width="${bw}" height="${ih * 0.16}" rx="${ih * 0.08}" fill="#F1F1F1" stroke="none"/>
        <rect x="${x + w - 6 - bw * 0.8}" y="${top + ih * 0.32}" width="${bw * 0.8}" height="${ih * 0.16}" rx="${ih * 0.08}" fill="${O}" stroke="none"/>
        <rect x="${x + 6}" y="${top + ih * 0.54}" width="${bw * 0.9}" height="${ih * 0.16}" rx="${ih * 0.08}" fill="#F1F1F1" stroke="none"/>
        <rect x="${x + 5}" y="${top + ih * 0.78}" width="${w - 10}" height="${ih * 0.14}" rx="${ih * 0.07}" fill="#fff" stroke-width="1.3"/>
        <circle cx="${x + w - 11}" cy="${top + ih * 0.85}" r="${ih * 0.045}" fill="${O}" stroke="none"/>`;
    }
    case 'dashboard':
      return `${header}
        <rect x="${x}" y="${top}" width="${w * 0.2}" height="${ih}" fill="#F4F4F3" stroke="none"/>
        <path d="M${x + w * 0.05} ${top + ih * 0.18}h${w * 0.1}M${x + w * 0.05} ${top + ih * 0.32}h${w * 0.1}M${x + w * 0.05} ${top + ih * 0.46}h${w * 0.1}" stroke-width="1.6" stroke="#bbb"/>
        <rect x="${x + w * 0.26}" y="${top + ih * 0.1}" width="${w * 0.3}" height="${ih * 0.26}" rx="3" fill="#fff" stroke-width="1.2"/>
        <rect x="${x + w * 0.62}" y="${top + ih * 0.1}" width="${w * 0.32}" height="${ih * 0.26}" rx="3" fill="#FFF4E8" stroke-width="1.2"/>
        <path d="M${x + w * 0.3} ${top + ih * 0.24}h${w * 0.18}M${x + w * 0.66} ${top + ih * 0.24}h${w * 0.18}" stroke-width="2"/>
        <rect x="${x + w * 0.26}" y="${top + ih * 0.44}" width="${w * 0.68}" height="${ih * 0.48}" rx="3" fill="#fff" stroke-width="1.2"/>
        <path d="M${x + w * 0.34} ${top + ih * 0.84}v-${ih * 0.16}M${x + w * 0.44} ${top + ih * 0.84}v-${ih * 0.26}M${x + w * 0.54} ${top + ih * 0.84}v-${ih * 0.2}M${x + w * 0.64} ${top + ih * 0.84}v-${ih * 0.3}" stroke-width="${w * 0.045}" stroke="#d6d6d6"/>
        <path d="M${x + w * 0.74} ${top + ih * 0.84}v-${ih * 0.32}" stroke-width="${w * 0.045}" stroke="${O}"/>`;
    case 'map':
      return `${header}
        <rect x="${x}" y="${top}" width="${w}" height="${ih}" fill="#FFF4E8" stroke="none"/>
        <path d="M${x} ${top + ih * 0.3}c${w * 0.3} ${ih * 0.1} ${w * 0.5} -${ih * 0.1} ${w} ${ih * 0.15}M${x + w * 0.35} ${top}c${w * 0.05} ${ih * 0.4} -${w * 0.1} ${ih * 0.6} ${w * 0.05} ${ih}M${x} ${top + ih * 0.75}h${w}" stroke="#fff" stroke-width="3.5"/>
        <path d="M${x + w * 0.6} ${top + ih * 0.52}c0-${ih * 0.12} ${w * 0.12}-${ih * 0.12} ${w * 0.12} 0 0 ${ih * 0.1}-${w * 0.06} ${ih * 0.2}-${w * 0.06} ${ih * 0.2}s-${w * 0.06}-${ih * 0.1}-${w * 0.06}-${ih * 0.2}z" fill="${O}" stroke-width="1.4"/>
        <circle cx="${x + w * 0.22}" cy="${top + ih * 0.55}" r="${w * 0.03}" fill="#111" stroke="none"/>
        <circle cx="${x + w * 0.8}" cy="${top + ih * 0.25}" r="${w * 0.03}" fill="#111" stroke="none"/>`;
    case 'voice':
      return `${header}
        <circle cx="${x + w / 2}" cy="${top + ih * 0.42}" r="${w * 0.2}" fill="${O}" stroke-width="1.6"/>
        <rect x="${x + w / 2 - w * 0.05}" y="${top + ih * 0.3}" width="${w * 0.1}" height="${ih * 0.18}" rx="${w * 0.05}" fill="#fff" stroke-width="1.4"/>
        <path d="M${x + w * 0.2} ${top + ih * 0.8}v-${ih * 0.06}M${x + w * 0.3} ${top + ih * 0.84}v-${ih * 0.14}M${x + w * 0.4} ${top + ih * 0.82}v-${ih * 0.1}M${x + w * 0.5} ${top + ih * 0.86}v-${ih * 0.18}M${x + w * 0.6} ${top + ih * 0.82}v-${ih * 0.1}M${x + w * 0.7} ${top + ih * 0.84}v-${ih * 0.14}M${x + w * 0.8} ${top + ih * 0.8}v-${ih * 0.06}" stroke-width="2.2"/>`;
    case 'list':
    default: {
      let rows = '';
      for (let i = 0; i < 4; i++) {
        const ry = top + ih * (0.1 + i * 0.22);
        rows += `<rect x="${x + 6}" y="${ry}" width="${ih * 0.14}" height="${ih * 0.14}" rx="2" fill="${i === 1 ? O : '#F1F1F1'}" stroke="none"/>
          <path d="M${x + 10 + ih * 0.14} ${ry + ih * 0.05}h${w * 0.5}M${x + 10 + ih * 0.14} ${ry + ih * 0.11}h${w * 0.32}" stroke="${i === 1 ? '#111' : '#cfcfcf'}" stroke-width="1.8"/>`;
      }
      return header + rows;
    }
  }
}

export function mockup(device: string, type: string, title: string): string {
  if (device === 'phone') {
    return `<rect x="124" y="12" width="72" height="156" rx="12" fill="#fff" stroke-width="2.6"/>
      <rect x="130" y="24" width="60" height="132" rx="3" fill="#fff" stroke-width="1.6"/>
      ${screen(type, 130, 24, 60, 132, title)}
      <path d="M152 18h16" stroke-width="2.6"/>`;
  }
  if (device === 'laptop') {
    return `<rect x="92" y="22" width="136" height="98" rx="6" fill="#fff" stroke-width="2.6"/>
      <rect x="100" y="30" width="120" height="82" rx="2" fill="#fff" stroke-width="1.6"/>
      ${screen(type, 100, 30, 120, 82, title)}
      <path d="M74 120h172l-10 16H84z" fill="#fff" stroke-width="2.6"/><path d="M146 126h28" stroke-width="2"/>`;
  }
  // monitor
  return `<rect x="84" y="14" width="152" height="108" rx="6" fill="#fff" stroke-width="2.6"/>
    <rect x="92" y="22" width="136" height="88" rx="2" fill="#fff" stroke-width="1.6"/>
    ${screen(type, 92, 22, 136, 88, title)}
    <path d="M150 122l-4 22h28l-4-22" fill="#fff" stroke-width="2.4"/><path d="M128 146h64" stroke-width="2.8"/>`;
}
