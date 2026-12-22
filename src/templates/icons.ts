const SVG_NS = 'http://www.w3.org/2000/svg'

const ICON_PATHS = {
    previous: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    pause: 'M8 5v14M16 5v14',
    play: 'M7 5l12 7-12 7z',
    arrow: 'M4 12h15M13 6l6 6-6 6'
} as const

export type IconName = keyof typeof ICON_PATHS

export function createIcon(name: IconName): SVGSVGElement {
    const svg = document.createElementNS(SVG_NS, 'svg')
    const path = document.createElementNS(SVG_NS, 'path')

    svg.setAttribute('viewBox', '0 0 24 24')
    svg.setAttribute('aria-hidden', 'true')
    path.setAttribute('d', ICON_PATHS[name])
    svg.append(path)

    return svg
}

// Cambia el dibujo de un icono ya pintado sin crear nodos nuevos
export function setIcon(svg: SVGSVGElement, name: IconName): void {
    svg.firstElementChild?.setAttribute('d', ICON_PATHS[name])
}
