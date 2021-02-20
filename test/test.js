const NAME_COMPONENT = 'DUMASOFT-SLIDER'


describe('dumasoft-slider', () => {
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
    })

    describe('Probando componente', () => {
        beforeEach(() => {
            const container = document.createElement('div')
            container.innerHTML = `
            <dumasoft-slider
            timer="5000"
            content='[{"image": "https://www.civitatis.com/blog/archivos/montserrat-paraje-natural.jpg", "title": "Slider 1", "url": ""}, {"image": "https://www.asturebikes.com/wp-content/uploads/2020/03/Paisaje-asturias.jpg", "title": "Slider2", "url": ""}]'>
                <div class="item active">
                    <img src="https://www.civitatis.com/blog/archivos/montserrat-paraje-natural.jpg" alt="Slider 1">
                    <h1>Slider 1</h1>
                </div>
                <div class="item active" hidden>
                    <img src="https://www.civitatis.com/blog/archivos/montserrat-paraje-natural.jpg" alt="Slider 1">
                    <h1>Slider 2</h1>
                </div>
            </dumasoft-slider>
            `
            document.body.append(container)
        })

        afterEach(() => {
            document.body.innerHTML = ''
        })

        it('Existe el componente', () => {
            const webcomponent = document.querySelector('dumasoft-slider')
            assert.exists(webcomponent)
        })

        it('Tiene items', () => {
            const webcomponent = document.querySelector('dumasoft-slider')
            const items = webcomponent.querySelectorAll('.item')
            assert.isTrue(items.length > 0)
        })

        it('Los items tienen imagen y título', () => {
            const webcomponent = document.querySelector('dumasoft-slider')
            const items = webcomponent.querySelectorAll('.item')

            for (const item of items) {
                assert.exists(item.querySelector('img'))
                assert.exists(item.querySelector('h1'))
            }
        })
    })
})