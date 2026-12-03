// Brand mark — a hexagon badge: Camelback Mountain's two humps above a green desert glen, with a saguaro and a pale desert sun.
/** Logo mark SVG. `id` must be unique per page instance. */
export function markSvg(id = 'cg', cls = 'brand__mark') {
  return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4B183"/><stop offset=".6" stop-color="#F8D2A8"/><stop offset="1" stop-color="#F6E3C8"/></linearGradient><clipPath id="${id}c"><path d="M14 4.5h20L45 24 34 43.5H14L3 24Z"/></clipPath></defs><path d="M14 4.5h20L45 24 34 43.5H14L3 24Z" fill="url(#${id})"/><g clip-path="url(#${id}c)"><circle cx="15" cy="17" r="4.4" fill="#FFF3DF"/><path d="M0 32c4-2 7-6 10.6-9.6 2-2 4-2 5.6.2 1.4 1.8 2.6 3 4.6 3s3-2.6 5.4-5.2c2.6-2.8 5.6-3 8.6.4 3 3.4 6 7 13.2 9.2V48H0Z" fill="#9C4A2C"/><path d="M0 36c10-3 20-3.6 30-2.4 7 .8 12 1.4 18 0V48H0Z" fill="#6E7F4A"/><g stroke="#3E4D2A" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M33 44V28.6"/><path d="M33 36.6h-2.6a1.4 1.4 0 0 1-1.4-1.4v-3.4M33 34.6h2.6a1.4 1.4 0 0 0 1.4-1.4V30"/></g></g><path d="M14 4.5h20L45 24 34 43.5H14L3 24Z" fill="none" stroke="#3B2A24" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

export const markFile = () =>
  markSvg('g', 'mark').replace('<svg class="mark"', '<svg xmlns="http://www.w3.org/2000/svg"').replace(' aria-hidden="true" focusable="false"', '');
