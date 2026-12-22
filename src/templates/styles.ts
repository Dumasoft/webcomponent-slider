export const styles: string = `
        :host {
            --slider-height: clamp(20rem, 60vh, 36rem);
            --slider-background: #171717;
            --slider-color: #fff;
            --slider-accent: #990000;
            --slider-accent-hover: #700000;
            --slider-font: inherit;
            --slider-max-width: 75rem;
            --slider-gutter: 1.5rem;
            --slider-overlay: linear-gradient(to top, rgb(0 0 0 / .9) 0%, rgb(0 0 0 / .55) 38%, rgb(0 0 0 / 0) 72%);
            --slider-image-fit: cover;
            --slider-title-size: clamp(2rem, 1.1rem + 3.2vw, 3.75rem);
            --slider-transition: .9s;
            display: block;
            position: relative;
            width: 100%;
            height: var(--slider-height);
            overflow: hidden;
            background: var(--slider-background);
            color: var(--slider-color);
            font-family: var(--slider-font);
        }
        :host([hidden]) {
            display: none;
        }
        svg {
            fill: none;
            stroke: currentColor;
            stroke-width: 2;
            stroke-linecap: round;
            stroke-linejoin: round;
        }
        :focus-visible {
            outline: 2px solid currentColor;
            outline-offset: 3px;
        }

        .item {
            position: absolute;
            inset: 0;
            opacity: 0;
            visibility: hidden;
            transition: opacity var(--slider-transition) ease, visibility 0s linear var(--slider-transition);
        }
        .item.active {
            opacity: 1;
            visibility: visible;
            transition: opacity var(--slider-transition) ease;
        }
        .item img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: var(--slider-image-fit);
            transform: scale(1.06);
            transition: transform 9s linear;
        }
        .item.active img {
            transform: scale(1);
        }
        .item::after {
            content: '';
            position: absolute;
            inset: 0;
            background: var(--slider-overlay);
        }
        .caption {
            position: absolute;
            z-index: 1;
            left: 0;
            right: 0;
            bottom: 0;
            max-width: var(--slider-max-width);
            margin: 0 auto;
            padding: 0 var(--slider-gutter) 6rem;
            box-sizing: border-box;
        }
        .label {
            display: inline-flex;
            align-items: center;
            gap: .625rem;
            font-size: .8125rem;
            font-weight: 700;
            letter-spacing: .16em;
            text-transform: uppercase;
        }
        .label::before {
            content: '';
            width: 2rem;
            height: 3px;
            background: var(--slider-accent);
        }
        .title {
            max-width: 20ch;
            margin: .875rem 0 1.5rem;
            font-size: var(--slider-title-size);
            font-weight: 900;
            line-height: 1.02;
            text-wrap: balance;
        }
        .link {
            display: inline-flex;
            align-items: center;
            gap: .625rem;
            padding: .8125rem 1.375rem;
            background: var(--slider-accent);
            color: inherit;
            font-size: .8125rem;
            font-weight: 700;
            letter-spacing: .12em;
            text-decoration: none;
            text-transform: uppercase;
            transition: background .2s;
        }
        .link:hover {
            background: var(--slider-accent-hover);
        }
        .link svg {
            width: 1rem;
            height: 1rem;
            transition: transform .2s;
        }
        .link:hover svg {
            transform: translateX(3px);
        }

        .controls {
            position: absolute;
            z-index: 2;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            max-width: var(--slider-max-width);
            margin: 0 auto;
            padding: 0 var(--slider-gutter) 1.75rem;
            box-sizing: border-box;
        }
        .dots {
            display: flex;
            gap: .25rem;
            margin: 0;
            padding: 0;
            list-style: none;
        }
        .dot {
            display: block;
            width: 2.25rem;
            height: 1.5rem;
            padding: 0;
            border: 0;
            background: none;
            color: inherit;
            cursor: pointer;
        }
        .dot::before {
            content: '';
            display: block;
            height: 3px;
            background: currentColor;
            opacity: .4;
            transition: opacity .2s;
        }
        .dot:hover::before {
            opacity: .8;
        }
        .dot[aria-current="true"]::before {
            opacity: 1;
        }
        .actions {
            display: flex;
            align-items: center;
            gap: .5rem;
        }
        .counter {
            margin-right: .75rem;
            font-size: .875rem;
            font-variant-numeric: tabular-nums;
            letter-spacing: .08em;
            opacity: .8;
        }
        .button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 2.75rem;
            height: 2.75rem;
            padding: 0;
            border: 1px solid color-mix(in srgb, currentColor 50%, transparent);
            background: rgb(0 0 0 / .3);
            color: inherit;
            cursor: pointer;
            transition: background .2s, border-color .2s;
        }
        .button:hover {
            border-color: currentColor;
            background: var(--slider-accent);
        }
        .button svg {
            width: 1.125rem;
            height: 1.125rem;
        }
        .progress {
            position: absolute;
            z-index: 2;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 4px;
            background: var(--slider-accent);
            transform: scaleX(0);
            transform-origin: left;
        }
        .hidden-text {
            position: absolute;
            width: 1px;
            height: 1px;
            margin: 0;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
        }

        @media (max-width: 47.5rem) {
            .caption {
                padding-bottom: 5rem;
            }
            .counter {
                display: none;
            }
            .dots {
                gap: .125rem;
            }
            .dot {
                width: 1.25rem;
            }
            .actions {
                gap: .375rem;
            }
            .button {
                width: 2.5rem;
                height: 2.5rem;
            }
        }
        @media (prefers-reduced-motion: reduce) {
            .item, .item.active, .item img, .link svg {
                transition: none;
            }
            .item img {
                transform: none;
            }
        }
`
