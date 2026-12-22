import {ItemSlider} from '../interfaces/item.slider'
import {format, SliderTexts} from '../texts'
import {h, safeUrl} from '../utils/html'
import {createIcon} from './icons'

export interface Slide {
    element: HTMLElement
    image?: HTMLImageElement
    source: string
}

export interface Controls {
    nodes: Node[]
    dots: HTMLButtonElement[]
    current: HTMLElement
    toggle: HTMLButtonElement
    toggleIcon: SVGSVGElement
    progress: HTMLElement
    live: HTMLElement
}

function text(value: unknown): string {
    return value === undefined || value === null ? '' : String(value)
}

export function createSlide(slide: ItemSlider, index: number, total: number, texts: SliderTexts): Slide {
    const source = safeUrl(slide.image)
    const url = safeUrl(slide.url)
    const element = h('div', {
        class: 'item',
        part: 'item',
        role: 'group',
        'aria-roledescription': texts.slide,
        'aria-label': format(texts.slideLabel, {n: index + 1, total})
    })
    const caption = h('div', {class: 'caption', part: 'caption'})
    let image: HTMLImageElement | undefined

    if (source) {
        image = h('img', {part: 'image', alt: text(slide.alt ?? slide.title), decoding: 'async'})
        element.append(image)
    }

    if (slide.label) {
        caption.append(h('span', {class: 'label', part: 'label'}, text(slide.label)))
    }
    caption.append(h('h2', {class: 'title', part: 'title'}, text(slide.title)))
    if (url) {
        caption.append(
            h(
                'a',
                {class: 'link', part: 'link', href: url},
                text(slide.link_text ?? texts.readMore),
                createIcon('arrow')
            )
        )
    }
    element.append(caption)

    return {element, image, source}
}

function createButton(action: 'previous' | 'next', label: string): HTMLButtonElement {
    return h(
        'button',
        {type: 'button', class: 'button', part: 'button', 'data-action': action, 'aria-label': label},
        createIcon(action)
    )
}

export function createControls(total: number, paused: boolean, texts: SliderTexts): Controls {
    const dots = Array.from({length: total}, (_, index) =>
        h('button', {
            type: 'button',
            class: 'dot',
            part: 'dot',
            'data-go': String(index),
            'aria-label': format(texts.goTo, {n: index + 1, total})
        })
    )
    const current = h('strong', {class: 'current'}, '01')
    const toggleIcon = createIcon(paused ? 'play' : 'pause')
    const toggle = h(
        'button',
        {
            type: 'button',
            class: 'button',
            part: 'button',
            'data-action': 'toggle',
            'aria-label': paused ? texts.play : texts.pause
        },
        toggleIcon
    )
    const controls = h(
        'div',
        {class: 'controls', part: 'controls'},
        h('ul', {class: 'dots'}, ...dots.map(dot => h('li', {}, dot))),
        h(
            'div',
            {class: 'actions'},
            h('span', {class: 'counter', part: 'counter', 'aria-hidden': 'true'}, current, ` / ${pad(total)}`),
            createButton('previous', texts.previous),
            toggle,
            createButton('next', texts.next)
        )
    )
    const progress = h('div', {class: 'progress', part: 'progress', 'aria-hidden': 'true'})
    const live = h('p', {class: 'hidden-text', 'aria-live': 'polite', 'aria-atomic': 'true'})

    return {nodes: [controls, progress, live], dots, current, toggle, toggleIcon, progress, live}
}

export function pad(value: number): string {
    return String(value).padStart(2, '0')
}
