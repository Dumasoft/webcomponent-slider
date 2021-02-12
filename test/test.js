describe('dumasoft-slider', () => {
    describe('element creation', () => {
        it('creates from document.createElement', () => {
            const el = document.createElement('dumasoft-slider')
            assert.equal('DUMASOFT-SLIDER', el.nodeName)
        })
    })
})