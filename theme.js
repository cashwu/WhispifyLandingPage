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
