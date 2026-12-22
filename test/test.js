const NAME_COMPONENT = 'DUMASOFT-SLIDER'

const ITEMS = [
    {image: 'https://example.com/1.jpg', title: 'Slider 1', url: '/uno/', label: 'Edad Media'},
    {image: 'https://example.com/2.jpg', title: 'Slider 2', url: '/dos/'},
    {image: 'https://example.com/3.jpg', title: 'Slider 3', url: ''}
]

function create_slider(attributes = {}, items = ITEMS) {
    const element = document.createElement('dumasoft-slider')
    element.setAttribute('timer', '60000')
    for (const [name, value] of Object.entries(attributes)) {
        element.setAttribute(name, value)
    }
    element.setAttribute('content', JSON.stringify(items))
    document.body.append(element)
    return element
}

function active_index(element) {
    return Array.from(element.shadowRoot.querySelectorAll('.item')).findIndex(item => item.classList.contains('active'))
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

describe('dumasoft-slider', () => {
    afterEach(() => {
        document.body.innerHTML = ''
    })

    describe('Creación del elemento', () => {
        it('Creado desde document.createElement', () => {
            const element = document.createElement('dumasoft-slider')
            assert.equal(NAME_COMPONENT, element.nodeName)
            assert(element instanceof window.Slider)
        })

        it('Creado desde el constructor', () => {
            const element = new window.Slider()
            assert.equal(NAME_COMPONENT, element.nodeName)
        })

        it('Se presenta como carrusel a los lectores de pantalla', () => {
            const element = create_slider()

            assert.equal(element.getAttribute('role'), 'region')
            assert.equal(element.getAttribute('aria-roledescription'), 'carrusel')
            assert.equal(element.getAttribute('aria-label'), 'Destacados')
        })

        it('Respeta el aria-label del proyecto', () => {
            assert.equal(create_slider({'aria-label': 'Portada'}).getAttribute('aria-label'), 'Portada')
        })
    })

    describe('Diapositivas', () => {
        it('Pinta etiqueta, título, enlace y controles', () => {
            const root = create_slider().shadowRoot

            assert.equal(root.querySelectorAll('.item').length, ITEMS.length)
            assert.equal(root.querySelector('.label').textContent, 'Edad Media')
            assert.equal(root.querySelector('.title').textContent, 'Slider 1')
            assert.equal(root.querySelector('.link').getAttribute('href'), '/uno/')
            assert.equal(root.querySelectorAll('.dot').length, ITEMS.length)
        })

        it('Solo la primera diapositiva está activa y el resto es inerte', () => {
            const items = create_slider().shadowRoot.querySelectorAll('.item')

            assert.isTrue(items[0].classList.contains('active'))
            assert.isFalse(items[0].hasAttribute('inert'))
            assert.isTrue(items[1].hasAttribute('inert'))
            assert.equal(items[1].getAttribute('aria-hidden'), 'true')
        })

        it('No pinta enlace si la diapositiva no tiene url', () => {
            const items = create_slider().shadowRoot.querySelectorAll('.item')
            assert.notExists(items[2].querySelector('.link'))
        })

        it('Con una sola diapositiva no hay controles', () => {
            const root = create_slider({}, [ITEMS[0]]).shadowRoot
            assert.notExists(root.querySelector('.controls'))
        })

        it('Solo carga la imagen visible y las de sus vecinas', () => {
            const many = [...ITEMS, ...ITEMS].map((item, index) => ({...item, image: `https://example.com/${index}.jpg`}))
            const images = create_slider({}, many).shadowRoot.querySelectorAll('img')

            assert.isTrue(images[0].hasAttribute('src'))
            assert.isTrue(images[1].hasAttribute('src'))
            assert.isTrue(images[5].hasAttribute('src'))
            assert.isFalse(images[2].hasAttribute('src'))
        })

        it('Comparte una única hoja de estilos entre instancias', () => {
            const first = create_slider().shadowRoot
            const second = create_slider().shadowRoot

            assert.equal(first.adoptedStyleSheets.length, 1)
            assert.strictEqual(first.adoptedStyleSheets[0], second.adoptedStyleSheets[0])
        })

        it('Moverlo por el DOM no reconstruye las diapositivas', () => {
            const element = create_slider()
            const item = element.shadowRoot.querySelector('.item')
            document.body.prepend(element)

            assert.strictEqual(element.shadowRoot.querySelector('.item'), item)
        })

        it('El alt cae en el título si falta', () => {
            const root = create_slider().shadowRoot
            assert.equal(root.querySelector('img').getAttribute('alt'), 'Slider 1')
        })
    })

    describe('Navegación', () => {
        it('Las flechas avanzan y retroceden de forma circular', () => {
            const element = create_slider()
            const root = element.shadowRoot

            root.querySelector('[data-action="next"]').click()
            assert.equal(active_index(element), 1)

            root.querySelector('[data-action="previous"]').click()
            root.querySelector('[data-action="previous"]').click()
            assert.equal(active_index(element), 2)
        })

        it('Los puntos llevan a su diapositiva y la marcan como actual', () => {
            const element = create_slider()
            const dots = element.shadowRoot.querySelectorAll('.dot')

            dots[2].click()
            assert.equal(active_index(element), 2)
            assert.equal(dots[2].getAttribute('aria-current'), 'true')
            assert.equal(dots[0].getAttribute('aria-current'), 'false')
        })

        it('Los controles siguen funcionando después de volver a pintar', () => {
            const element = create_slider()
            element.setAttribute('timer', '30000')

            element.shadowRoot.querySelector('[data-action="next"]').click()
            assert.equal(active_index(element), 1)
        })

        it('Las flechas del teclado cambian de diapositiva', () => {
            const element = create_slider()

            element.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowRight', bubbles: true}))
            assert.equal(active_index(element), 1)
            element.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowLeft', bubbles: true}))
            assert.equal(active_index(element), 0)
        })

        it('El foco pasa al enlace de la nueva diapositiva al cambiar con el teclado', () => {
            const element = create_slider()
            element.shadowRoot.querySelector('.item.active .link').focus()

            element.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowRight', bubbles: true}))
            assert.equal(element.shadowRoot.activeElement.getAttribute('href'), '/dos/')
        })

        it('Deslizar con el dedo cambia de diapositiva; con el ratón no', () => {
            const element = create_slider()
            const swipe = (type, from, to) => {
                element.dispatchEvent(new PointerEvent('pointerdown', {pointerType: type, clientX: from}))
                element.dispatchEvent(new PointerEvent('pointerup', {pointerType: type, clientX: to}))
            }

            swipe('touch', 300, 100)
            assert.equal(active_index(element), 1)
            swipe('mouse', 300, 100)
            assert.equal(active_index(element), 1)
            swipe('touch', 100, 300)
            assert.equal(active_index(element), 0)
        })

        it('Los cambios pedidos por el usuario se anuncian', () => {
            const element = create_slider()
            element.shadowRoot.querySelector('[data-action="next"]').click()

            assert.equal(element.shadowRoot.querySelector('[aria-live]').textContent, 'Diapositiva 2 de 3: Slider 2')
        })
    })

    describe('Pase automático', () => {
        it('Avanza solo según el timer', async () => {
            const element = create_slider({}, ITEMS)
            element.setAttribute('timer', '1000')

            await wait(1100)
            assert.equal(active_index(element), 1)
        })

        it('El botón de pausa para el pase y cambia su etiqueta', () => {
            const element = create_slider()
            const button = element.shadowRoot.querySelector('[data-action="toggle"]')

            button.click()
            assert.equal(button.getAttribute('aria-label'), 'Reanudar')
            assert.isTrue(element.hasAttribute('data-paused'))

            button.click()
            assert.equal(button.getAttribute('aria-label'), 'Pausar')
            assert.isFalse(element.hasAttribute('data-paused'))
        })

        it('Se para con el ratón encima y sigue al salir', () => {
            const element = create_slider()

            element.dispatchEvent(new MouseEvent('mouseenter'))
            assert.isTrue(element.hasAttribute('data-paused'))
            element.dispatchEvent(new MouseEvent('mouseleave'))
            assert.isFalse(element.hasAttribute('data-paused'))
        })

        it('El timer tiene un mínimo de un segundo', () => {
            const element = create_slider()
            element.setAttribute('timer', '10')
            const [animation] = element.shadowRoot.querySelector('.progress').getAnimations()

            assert.equal(animation.effect.getTiming().duration, 1000)
        })

        it('El timer tiene un máximo que setInterval acepta', () => {
            const element = create_slider()
            element.setAttribute('timer', '99999999999')
            const [animation] = element.shadowRoot.querySelector('.progress').getAnimations()

            assert.equal(animation.effect.getTiming().duration, 2147483647)
        })

        it('La barra de progreso se para con el pase', () => {
            const element = create_slider()
            const progress = element.shadowRoot.querySelector('.progress')

            assert.equal(progress.getAnimations()[0].playState, 'running')
            element.dispatchEvent(new MouseEvent('mouseenter'))
            assert.equal(progress.getAnimations()[0].playState, 'paused')
        })
    })

    describe('Textos', () => {
        it('Se pueden cambiar con el atributo texts', () => {
            const element = create_slider({texts: JSON.stringify({previous: 'Previous', readMore: 'Read more', region: 'Featured'})})
            const root = element.shadowRoot

            assert.equal(root.querySelector('[data-action="previous"]').getAttribute('aria-label'), 'Previous')
            assert.include(root.querySelector('.link').textContent, 'Read more')
            assert.equal(element.getAttribute('aria-label'), 'Featured')
            // Los textos no indicados mantienen el valor por defecto
            assert.equal(root.querySelector('[data-action="next"]').getAttribute('aria-label'), 'Diapositiva siguiente')
        })

        it('El texto del enlace de cada diapositiva manda sobre readMore', () => {
            const root = create_slider({}, [{...ITEMS[0], link_text: 'Ver producto'}]).shadowRoot
            assert.include(root.querySelector('.link').textContent, 'Ver producto')
        })

        it('Solo sustituye los marcadores conocidos', () => {
            const root = create_slider({texts: JSON.stringify({goTo: '{constructor} {toString} {n}'})}).shadowRoot
            assert.equal(root.querySelector('.dot').getAttribute('aria-label'), '{constructor} {toString} 1')
        })

        it('Los textos personalizados no se interpretan como HTML', () => {
            const element = create_slider({texts: JSON.stringify({readMore: '<img src=x onerror=alert(1)>'})})
            assert.notExists(element.shadowRoot.querySelector('.link img'))
        })

        it('Un texts que no es JSON deja los textos por defecto', () => {
            const root = create_slider({texts: '{no es json'}).shadowRoot
            assert.equal(root.querySelector('[data-action="previous"]').getAttribute('aria-label'), 'Diapositiva anterior')
        })
    })

    describe('Contenido', () => {
        it('Escapa el HTML de los textos', () => {
            const root = create_slider({}, [
                {image: 'https://example.com/1.jpg', title: '<img src=x onerror=alert(1)>', url: '/', label: '<b>x</b>'}
            ]).shadowRoot

            assert.notExists(root.querySelector('.title img'))
            assert.equal(root.querySelector('.title').textContent, '<img src=x onerror=alert(1)>')
            assert.notExists(root.querySelector('.label b'))
        })

        it('Descarta enlaces javascript:, también camuflados', () => {
            for (const url of ['javascript:alert(1)', ' JavaScript:alert(1)', 'java\nscript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,x']) {
                const root = create_slider({}, [{image: 'https://example.com/1.jpg', title: 'A', url}]).shadowRoot
                assert.notExists(root.querySelector('.link'), url)
            }
        })

        it('Acepta enlaces http(s), relativos y anclas, con & sin escapar', () => {
            for (const url of ['https://example.com/?a=1&b=2', '/ruta/', 'ruta', '#ancla', '?q=1']) {
                const root = create_slider({}, [{image: 'https://example.com/1.jpg', title: 'A', url}]).shadowRoot
                assert.equal(root.querySelector('.link').getAttribute('href'), url)
            }
        })

        it('Descarta imágenes con esquemas no permitidos', () => {
            const root = create_slider({}, [{image: 'javascript:alert(1)', title: 'A'}]).shadowRoot
            assert.notExists(root.querySelector('img'))
        })

        it('Ignora elementos de content que no son objetos', () => {
            const root = create_slider({}, [null, 'texto', ITEMS[0]]).shadowRoot
            assert.equal(root.querySelectorAll('.item').length, 1)
        })

        it('Un content que no es JSON no rompe el componente', () => {
            const element = document.createElement('dumasoft-slider')
            element.setAttribute('content', '{no es json')
            document.body.append(element)

            assert.equal(element.shadowRoot.querySelectorAll('.item').length, 0)
        })

        it('El orden de los atributos no importa', () => {
            const element = document.createElement('dumasoft-slider')
            element.setAttribute('content', JSON.stringify(ITEMS))
            element.setAttribute('timer', '60000')
            document.body.append(element)

            assert.exists(element.shadowRoot.querySelector('.controls'))
        })
    })
})
