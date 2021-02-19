const NAME_COMPONENT = 'DUMASOFT-SLIDER'


describe('dumasoft-slider', () => {
    describe('element creation', () => {
        it('creates from document.createElement', () => {
            const el = document.createElement('dumasoft-slider')
            assert.equal(NAME_COMPONENT, el.nodeName)
        })
    })
})