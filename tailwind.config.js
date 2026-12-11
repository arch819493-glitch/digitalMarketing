tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif']
                    },
                    colors: {
                        slate: {
                            950: '#080E1A',
                            900: '#0F172A',
                            850: '#162033',
                            800: '#1E293B',
                            700: '#334155',
                            600: '#475569',
                            400: '#94A3B8',
                            200: '#E2E8F0',
                            100: '#F1F5F9',
                            50: '#F8FAFC'
                        },
                        indigo: {
                            600: '#4F46E5',
                            500: '#6366F1',
                            400: '#818CF8'
                        },
                        teal: {
                            500: '#14B8A6',
                            400: '#2DD4BF',
                            600: '#0D9488'
                        }
                    },
                    boxShadow: {
                        card: '0 10px 30px -12px rgba(15, 23, 42, 0.10)',
                        glow: '0 14px 34px -10px rgba(79, 70, 229, 0.35)'
                    }
                }
            }
        };
