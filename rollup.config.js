import terser from '@rollup/plugin-terser'
import {dts} from 'rollup-plugin-dts'

function minifyCss() {
    const minify = css =>
        css
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\s+/g, ' ')
            .replace(/\s*([{};,])\s*/g, '$1')
            .replace(/:\s+/g, ':')
            .replace(/;}/g, '}')
            .trim()

    return {
        name: 'minify-css',
        transform(code, id) {
            if (!/templates[\\/]styles\.js$/.test(id)) {
                return null
            }
            return {code: code.replace(/`([^`]*)`/, (_, css) => `\`${minify(css)}\``), map: null}
        }
    }
}

export default [
    {
        input: 'build/index.js',
        plugins: [minifyCss()],
        output: [
            {file: 'dist/index.js', format: 'es'},
            {file: 'dist/index.min.js', format: 'es', plugins: [terser()]}
        ]
    },
    {
        input: 'build/index.d.ts',
        output: {file: 'dist/index.d.ts', format: 'es'},
        plugins: [dts()]
    }
]
