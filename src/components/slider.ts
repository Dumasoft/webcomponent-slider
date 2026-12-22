import {ItemSlider} from '../interfaces/item.slider'
import {setIcon} from '../templates/icons'
import {Controls, createControls, createSlide, pad, Slide} from '../templates/slide'
import {styles} from '../templates/styles'
import {format, parseTexts, SliderTexts} from '../texts'

const SWIPE_THRESHOLD = 40
const MIN_TIMER = 1000
const DEFAULT_TIMER = 5000
const MAX_TIMER = 2_147_483_647

let sharedSheet: CSSStyleSheet | undefined

function applyStyles(root: ShadowRoot): HTMLStyleElement | undefined {
    if ('adoptedStyleSheets' in root && 'replaceSync' in CSSStyleSheet.prototype) {
        if (!sharedSheet) {
            sharedSheet = new CSSStyleSheet()
            sharedSheet.replaceSync(styles)
        }
        root.adoptedStyleSheets = [sharedSheet]
        return undefined
    }

    const style = document.createElement('style')
    style.textContent = styles
    return style
}

export class Slider extends HTMLElement {
    static get observedAttributes(): string[] {
        return ['content', 'timer', 'texts']
    }

    private readonly root: ShadowRoot
    private readonly fallbackStyle?: HTMLStyleElement
    private data: ItemSlider[] = []
    private slides: Slide[] = []
    private controls?: Controls
    private texts: SliderTexts = parseTexts(null)
    private timer = DEFAULT_TIMER
    private interval?: ReturnType<typeof setInterval>
    private progress?: Animation
    private current = 0
    private readonly pauses = new Set<string>()
    private swipeStart?: number
    private connected = false
    private dirty = true

    constructor() {
        super()
        this.root = this.attachShadow({mode: 'open'})
        this.fallbackStyle = applyStyles(this.root)
        this.onVisibilityChange = this.onVisibilityChange.bind(this)

        this.root.addEventListener('click', event => this.onClick(event))
        this.addEventListener('mouseenter', () => this.pause('hover'))
        this.addEventListener('mouseleave', () => this.resume('hover'))
        this.addEventListener('focusin', (event: FocusEvent) => {
            const target = event.composedPath()[0] as Element
            if (target.matches?.(':focus-visible')) {
                this.pause('focus')
            }
        })
        this.addEventListener('focusout', (event: FocusEvent) => {
            const next = event.relatedTarget as Node | null
            if (!this.contains(next) && !this.root.contains(next)) {
                this.resume('focus')
            }
        })
        this.addEventListener('keydown', (event: KeyboardEvent) => this.onKeyDown(event))
        this.addEventListener('pointerdown', (event: PointerEvent) => {
            this.swipeStart = event.clientX
        })
        this.addEventListener('pointerup', (event: PointerEvent) => this.onSwipe(event))
    }

    connectedCallback(): void {
        this.connected = true
        this.setAttribute('role', 'region')
        document.addEventListener('visibilitychange', this.onVisibilityChange)

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.pauses.add('motion')
        }

        // Al mover el elemento por el DOM se reutiliza lo ya pintado
        if (this.dirty) {
            this.render()
        } else {
            this.goTo(this.current, false)
            this.start()
        }
    }

    disconnectedCallback(): void {
        this.connected = false
        this.stop()
        this.progress?.cancel()
        document.removeEventListener('visibilitychange', this.onVisibilityChange)
    }

    attributeChangedCallback(attr: string, oldVal: string | null, newVal: string | null): void {
        if (oldVal === newVal) {
            return
        }

        switch (attr) {
            case 'timer':
                // Cambiar el tiempo no necesita volver a pintar
                this.timer = Math.min(Math.max(parseInt(newVal ?? '', 10) || DEFAULT_TIMER, MIN_TIMER), MAX_TIMER)
                if (this.connected) {
                    this.restartProgress()
                    this.start()
                }
                return
            case 'content':
                this.data = parseContent(newVal)
                break
            case 'texts':
                this.texts = parseTexts(newVal)
                break
        }

        this.dirty = true
        // Mientras el navegador procesa los atributos iniciales no se pinta: lo hace connectedCallback una sola vez
        if (this.connected) {
            this.render()
        }
    }

    get currentIndex(): number {
        return this.current
    }

    goTo(position: number, announce = true): void {
        const total = this.slides.length

        if (total === 0) {
            return
        }

        this.current = ((position % total) + total) % total
        const focused = this.root.activeElement as HTMLElement | null
        const lose_focus = Boolean(focused?.closest('.item'))

        for (const [index, {element}] of this.slides.entries()) {
            const active = index === this.current
            element.classList.toggle('active', active)
            element.toggleAttribute('inert', !active)
            element.setAttribute('aria-hidden', String(!active))
        }

        this.loadImage(this.current)
        this.loadImage(this.current + 1)
        this.loadImage(this.current - 1)

        if (lose_focus) {
            const link = this.slides[this.current].element.querySelector('a')
            const target = link ?? this.root.querySelector<HTMLElement>('[data-action="next"]')
            target?.focus()
        }

        if (this.controls) {
            for (const [index, dot] of this.controls.dots.entries()) {
                dot.setAttribute('aria-current', String(index === this.current))
            }
            this.controls.current.textContent = pad(this.current + 1)

            if (announce) {
                this.controls.live.textContent = format(this.texts.announce, {
                    n: this.current + 1,
                    total,
                    title: String(this.data[this.current].title ?? '')
                })
            }
        }

        this.restartProgress()
    }

    next(): void {
        this.goTo(this.current + 1)
        this.start()
    }

    previous(): void {
        this.goTo(this.current - 1)
        this.start()
    }

    private get userPaused(): boolean {
        return this.pauses.has('user') || this.pauses.has('motion')
    }

    private render(): void {
        this.stop()
        this.progress?.cancel()
        this.dirty = false

        if (!this.hasAttribute('aria-label')) {
            this.setAttribute('aria-label', this.texts.region)
        }
        this.setAttribute('aria-roledescription', this.texts.carousel)

        const total = this.data.length
        this.slides = this.data.map((item, index) => createSlide(item, index, total, this.texts))
        this.controls = total > 1 ? createControls(total, this.userPaused, this.texts) : undefined

        const nodes: Node[] = this.slides.map(slide => slide.element)
        if (this.fallbackStyle) {
            nodes.unshift(this.fallbackStyle)
        }
        if (this.controls) {
            nodes.push(...this.controls.nodes)
        }
        this.root.replaceChildren(...nodes)

        this.current = Math.min(this.current, Math.max(total - 1, 0))
        this.goTo(this.current, false)
        this.start()
    }

    private loadImage(position: number): void {
        const total = this.slides.length
        const {image, source} = this.slides[((position % total) + total) % total]

        if (image && !image.hasAttribute('src')) {
            image.src = source
        }
    }

    private start(): void {
        this.stop()

        if (this.slides.length < 2 || this.pauses.size > 0) {
            this.toggleAttribute('data-paused', this.pauses.size > 0)
            return
        }

        this.removeAttribute('data-paused')
        this.interval = setInterval(() => this.goTo(this.current + 1, false), this.timer)
    }

    private stop(): void {
        clearInterval(this.interval)
        this.interval = undefined
    }

    private pause(reason: string): void {
        this.pauses.add(reason)
        this.stop()
        this.progress?.pause()
        this.setAttribute('data-paused', '')
    }

    private resume(reason: string): void {
        this.pauses.delete(reason)
        if (this.pauses.size === 0) {
            this.restartProgress()
            this.start()
        }
    }

    private toggleUserPause(): void {
        if (this.userPaused) {
            this.pauses.delete('motion')
            this.resume('user')
        } else {
            this.pause('user')
        }

        if (this.controls) {
            const paused = this.userPaused
            this.controls.toggle.setAttribute('aria-label', paused ? this.texts.play : this.texts.pause)
            setIcon(this.controls.toggleIcon, paused ? 'play' : 'pause')
        }
    }

    private restartProgress(): void {
        this.progress?.cancel()
        this.progress = undefined

        if (!this.controls || this.userPaused || this.slides.length < 2) {
            return
        }

        this.progress = this.controls.progress.animate([{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {
            duration: this.timer,
            easing: 'linear',
            fill: 'forwards'
        })
        if (this.pauses.size > 0) {
            this.progress.pause()
        }
    }

    private onClick(event: Event): void {
        const control = (event.target as Element).closest('[data-action], [data-go]')

        if (!control) {
            return
        }

        if (control.hasAttribute('data-go')) {
            this.goTo(Number(control.getAttribute('data-go')))
            this.start()
            return
        }

        switch (control.getAttribute('data-action')) {
            case 'previous':
                this.previous()
                break
            case 'next':
                this.next()
                break
            case 'toggle':
                this.toggleUserPause()
                break
        }
    }

    private onKeyDown(event: KeyboardEvent): void {
        if (event.key === 'ArrowRight') {
            event.preventDefault()
            this.next()
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            this.previous()
        }
    }

    private onSwipe(event: PointerEvent): void {
        const start = this.swipeStart
        this.swipeStart = undefined

        if (start === undefined || event.pointerType === 'mouse') {
            return
        }

        const distance = event.clientX - start
        if (Math.abs(distance) >= SWIPE_THRESHOLD) {
            if (distance < 0) {
                this.next()
            } else {
                this.previous()
            }
        }
    }

    private onVisibilityChange(): void {
        if (document.hidden) {
            this.pause('hidden')
        } else {
            this.resume('hidden')
        }
    }
}

function parseContent(value: string | null): ItemSlider[] {
    try {
        const items: unknown = JSON.parse(value || '[]')
        if (!Array.isArray(items)) {
            return []
        }
        return items.filter((item): item is ItemSlider => Boolean(item) && typeof item === 'object')
    } catch (error) {
        console.error('dumasoft-slider: el atributo content no es un JSON válido', error)
        return []
    }
}
