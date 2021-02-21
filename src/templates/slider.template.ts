export const slider_template = `
    <style>
        :host {
            background: #2b2e3b;
            display: block;
            width: 100%;
        }
        p {
            color: #990000;
            font-weight: bold;
        }
        .item {
            width: 100%;
            // animation: 12s ani-opacity infinite linear;
            height: 300px;
            position: relative;
        }
        .item img {
            width: 100%;
            object-fit: cover;
            height: 300px;
        }
        .item h1 {
            position: absolute;
            color: white;
            background: rgba(153, 0, 0, 0.8);
            width: 100%;
            text-align: center;
            bottom: 0;
            margin: 0;
            text-transform: uppercase;
            padding: 5px 0;
        }
        @keyframes ani-opacity {
            0% { opacity: 0.0 }
            4% { opacity: 1.0 }
            33.33% { opacity: 1.0 }
            37.33% { opacity: 0.0 }
            100% { opacity: 0.0 }
        }
    </style>
`