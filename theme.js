// Shared Tailwind CDN config for all pages. Load right after cdn.tailwindcss.com.
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                display: ['Outfit', 'Noto Sans TC', 'sans-serif'],
                body: ['Inter', 'Noto Sans TC', 'sans-serif'],
                mono: ['Geist Mono', 'JetBrains Mono', 'monospace'],
            },
            colors: {
                // Catppuccin Latte (https://catppuccin.com/palette/)
                // *-ink: accent mixed with Text, for small text on light backgrounds
                ctp: {
                    rosewater: '#dc8a78',
                    flamingo: '#dd7878',
                    pink: '#ea76cb',
                    mauve: '#8839ef',
                    red: '#d20f39',
                    maroon: '#e64553',
                    peach: '#fe640b',
                    'peach-ink': '#b75c31',
                    yellow: '#df8e1d',
                    'yellow-ink': '#966e43',
                    green: '#40a02b',
                    'green-ink': '#448441',
                    teal: '#179299',
                    sky: '#04a5e5',
                    sapphire: '#209fb5',
                    'sapphire-ink': '#327f97',
                    blue: '#1e66f5',
                    lavender: '#7287fd',
                    text: '#4c4f69',
                    subtext1: '#5c5f77',
                    subtext0: '#6c6f85',
                    overlay2: '#7c7f93',
                    overlay1: '#8c8fa1',
                    overlay0: '#9ca0b0',
                    surface2: '#acb0be',
                    surface1: '#bcc0cc',
                    surface0: '#ccd0da',
                    base: '#eff1f5',
                    mantle: '#e6e9ef',
                    crust: '#dce0e8',
                },
            }
        }
    }
}
