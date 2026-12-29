// Displacement map for the 56px play buttons: red pushes sideways, green pushes
// up and down, and the grey middle leaves the picture alone.
const MAP = `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56">
<defs>
<linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="y" x2="0" y2="1"><stop stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient>
<radialGradient id="m"><stop offset=".55" stop-color="#808000"/><stop offset="1" stop-color="#808000" stop-opacity="0"/></radialGradient>
</defs>
<rect width="56" height="56" fill="url(#x)"/>
<rect width="56" height="56" fill="url(#y)" style="mix-blend-mode:screen"/>
<circle cx="28" cy="28" r="28" fill="url(#m)"/>
</svg>`;

export function LiquidLensFilter() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="pointer-events-none absolute"
    >
      <filter
        id="liquid-lens"
        x="0"
        y="0"
        width="56"
        height="56"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={`data:image/svg+xml,${encodeURIComponent(MAP)}`}
          x="0"
          y="0"
          width="56"
          height="56"
          result="map"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale="34"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
