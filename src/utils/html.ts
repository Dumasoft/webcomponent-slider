const SAFE_PROTOCOLS = new Set(['http:', 'https:'])

export function h<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    attributes: Record<string, string> = {},
    ...children: Array<Node | string>
): HTMLElementTagNameMap[K] {
    const element = document.createElement(tag)

    for (const [name, value] of Object.entries(attributes)) {
        element.setAttribute(name, value)
    }
    element.append(...children)

    return element
}

export function safeUrl(value: unknown): string {
    const url = typeof value === 'string' ? value.trim() : ''

    if (url === '') {
        return ''
    }

    try {
        const {protocol} = new URL(url, document.baseURI)
        return SAFE_PROTOCOLS.has(protocol) || (protocol === location.protocol && !hasScheme(url)) ? url : ''
    } catch {
        return ''
    }
}

function hasScheme(url: string): boolean {
    return /^[a-z][a-z0-9+.-]*:/i.test(url.replace(/[\t\n\r]/g, ''))
}
