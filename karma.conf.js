module.exports = function(config) {
    config.set({
        // 1. CORRECCIÓN: Es 'frameworks' (plural)
        frameworks: ['jasmine', 'webpack'],

        // 2. CORRECCIÓN: Patrón unificado para JS, JSX, TS, TSX
        files: [
            'src/**/*.test.js',
            'src/**/*.test.jsx',
            'src/**/*.test.ts',
            'src/**/*.test.tsx'
        ],

        // 3. CORRECCIÓN: Las llaves aquí deben coincidir EXACTAMENTE con las de 'files'
        preprocessors: {
            'src/**/*.test.js': ['webpack'],
            'src/**/*.test.jsx': ['webpack'],
            'src/**/*.test.ts': ['webpack'],
            'src/**/*.test.tsx': ['webpack']
        },

        // Configuración de Webpack
        webpack: {
            mode: 'development',
            module: {
                rules: [
                    {
                        // 4. CORRECCIÓN: Aceptar ts, tsx y jsx
                        test: /\.(js|jsx|ts|tsx)$/,
                        exclude: /node_modules/,
                        use: {
                            loader: 'babel-loader',
                            options: {
                                // Asegúrate de tener instalados estos presets si usas React/TS
                                presets: [
                                    '@babel/preset-env', 
                                    '@babel/preset-react', 
                                    '@babel/preset-typescript'
                                ]
                            }
                        }
                        
                    },
                    {
                        test: /\.css$/,
                        use: ['style-loader', 'css-loader']
                    }
                ]
            },
            resolve: {
                // 5. CORRECCIÓN: Resolver extensiones de React y TS
                extensions: ['.js', '.jsx', '.ts', '.tsx']
            }
        },

        reporters: ['spec'], // Usamos 'spec' para ver mejor los resultados en consola

        // Configuración del reporter
        specReporter: {
            maxLogLines: 5,
            suppressErrorSummary: false,
            suppressFailed: false,
            suppressPassed: false,
            suppressSkipped: false,
            showSpecTiming: true
        },

        port: 9876,
        colors: true,
        logLevel: config.LOG_INFO,
        autoWatch: true,
        browsers: ['Chrome'],
        singleRun: false, // Ponlo en true si es para CI/CD
        concurrency: Infinity,

        // Plugins
        plugins: [
            'karma-jasmine',
            'karma-chrome-launcher',
            'karma-webpack',
            'karma-spec-reporter'
            // 'karma-jasmine-html-reporter' // Descomenta si quieres debug en navegador
        ],

        browserNoActivityTimeout: 30000
    }); // 2. Cierra Secundario

};