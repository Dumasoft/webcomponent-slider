import { ItemSlider } from '../interfaces/item.slider'
import { slider_template } from '../templates/slider.template'

export class Slider extends HTMLElement {
    private content?: Node
    private template: HTMLTemplateElement
    private root: ShadowRoot
    private listItems: Array<ItemSlider>;

    constructor() {
        super();
        this.root = this.attachShadow({mode: 'closed'})
        this.template = document.createElement('template')
        this.listItems = []
    }

    static get observedAttributes() {
        return ['content']
    }

    connectedCallback() {
        this.render()
    }

    render() {
        this.resetRoot()
        let content_template = slider_template

        for (const item of this.listItems) {
            content_template += `
                <div class="item">
                    <img src="${item.image}" alt="${item.title}">
                    <h1>${item.title}</h1>
                </div>
            `
        }

        this.template.innerHTML = content_template
        this.content = document.importNode(this.template.content, true)
        this.root.innerHTML = ''
        this.root.appendChild(this.content)

        this.prepareSlides();
    }

    prepareSlides() {
        const items: NodeListOf<HTMLDivElement> = this.root.querySelectorAll('.item');
        for (const item of items) {
            item.hidden = true;
        }
        console.log(items);
    }

    resetRoot() {
        if (this.root.childElementCount > 0) {
            for (const element of this.root.children) {
                console.log(element)
                element.remove()
            }
        }
    }

    attributeChangedCallback(attr: any, oldVal: any, newVal: any) {
        if (attr === 'content') {
            if (oldVal !== newVal) {
                this.listItems = JSON.parse(newVal)
                this.render()
            }
        }
    }
}

customElements.define('dumasoft-slider', Slider)