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
                violet: {
                    50: '#F5F3FF',
                    100: '#EDE9FE',
                    200: '#DDD6FE',
                    300: '#C4B5FD',
                    400: '#A78BFA',
                    500: '#8B5CF6',
                    600: '#7C3AED',
                    700: '#6D28D9',
                    800: '#5B21B6',
                    900: '#4C1D95',
                },
                cyan: {
                    400: '#22D3EE',
                    500: '#06B6D4',
                    600: '#0891B2',
                },
                amber: {
                    400: '#FBBF24',
                    500: '#F59E0B',
                },
                dark: {
                    abyss: '#050208',
                    primary: '#0A0612',
                    secondary: '#110B1A',
                    elevated: '#1A1025',
                    surface: '#241832',
                    border: '#2D1F3D',
                }
            }
        }
    }
}
