import { ItemSlider } from '../interfaces/item.slider'
export class Slider extends HTMLElement {
    private content: Array<ItemSlider> = []

    constructor() {
        super();
        this.attachShadow({mode: 'open'})
    }

    static get observedAttributes() {
        return ['content'];
    }

    getTemplate(): HTMLTemplateElement {
        const template = document.createElement('template')
        // @ts-ignore
        const algo = this['prop1']
        template.innerHTML = `
            <div class="slider">
                <div class="item">
                    <img src="" alt="">
                    <caption>${algo}</caption>
                </div>
            </div>
        `
        return template
    }

    render() {
        if (this.shadowRoot) {
            console.log('render')
            this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
        }
    }

    connectedCallback() {
        this.render()
    }

    attributeChangedCallback(attr: any, oldVal: any, newVal: any) {
        if (attr === 'content') {
            this.content = JSON.parse(newVal)

        }
    }
}

customElements.define('dumasoft-slider', Slider)