export interface SliderTexts {
    region: string
    carousel: string
    slide: string
    slideLabel: string
    announce: string
    goTo: string
    previous: string
    next: string
    pause: string
    play: string
    readMore: string
}

export const DEFAULT_TEXTS: Readonly<SliderTexts> = Object.freeze({
    region: 'Destacados',
    carousel: 'carrusel',
    slide: 'diapositiva',
    slideLabel: '{n} de {total}',
    announce: 'Diapositiva {n} de {total}: {title}',
    goTo: 'Ir a la diapositiva {n}',
    previous: 'Diapositiva anterior',
    next: 'Diapositiva siguiente',
    pause: 'Pausar',
    play: 'Reanudar',
    readMore: 'Leer más'
})

export function parseTexts(value: string | null): SliderTexts {
    const texts: SliderTexts = {...DEFAULT_TEXTS}

    if (!value) {
        return texts
    }

    try {
        const custom: unknown = JSON.parse(value)
        if (custom && typeof custom === 'object') {
            for (const key of Object.keys(DEFAULT_TEXTS) as Array<keyof SliderTexts>) {
                const text = (custom as Record<string, unknown>)[key]
                if (typeof text === 'string') {
                    texts[key] = text
                }
            }
        }
    } catch (error) {
        console.error('dumasoft-slider: el atributo texts no es un JSON válido', error)
    }

    return texts
}

export function format(template: string, values: Record<string, string | number>): string {
    return template.replace(/\{(\w+)\}/g, (match, key: string) =>
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
    )
}
