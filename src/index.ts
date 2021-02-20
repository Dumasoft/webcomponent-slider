import { Slider } from './components/slider'
export { Slider as default }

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