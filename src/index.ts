import {Slider} from './components/slider'

export {Slider}
export {Slider as default}
export type {ItemSlider} from './interfaces/item.slider'
export type {SliderTexts} from './texts'
export {DEFAULT_TEXTS} from './texts'

declare global {
    interface Window {
        Slider: typeof Slider
    }

    interface HTMLElementTagNameMap {
        'dumasoft-slider': Slider
    }
}

if (!window.customElements.get('dumasoft-slider')) {
    window.Slider = Slider
    window.customElements.define('dumasoft-slider', Slider)
}
