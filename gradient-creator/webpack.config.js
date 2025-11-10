const path = require('path')
const pkg = require('./package.json')

/**
 * Webpack configuration for Builder.io Gradient Creator Plugin
 *
 * This plugin provides a custom gradient editor component for Builder.io
 * using the react-best-gradient-color-picker library.
 */
module.exports = {
    entry: `./src/${pkg.entry}.tsx`,

    // External dependencies that should not be bundled
    // These will be provided by the host application
    externals: {
        react: {
            root: 'React',
            commonjs2: 'react',
            commonjs: 'react',
            amd: 'react'
        },
        'react-dom': {
            root: 'ReactDOM',
            commonjs2: 'react-dom',
            commonjs: 'react-dom',
            amd: 'react-dom'
        },
        '@builder.io/sdk': {
            root: 'BuilderSDK',
            commonjs2: '@builder.io/sdk',
            commonjs: '@builder.io/sdk',
            amd: '@builder.io/sdk'
        },
        '@emotion/core': {
            root: 'emotionCore',
            commonjs2: '@emotion/core',
            commonjs: '@emotion/core',
            amd: '@emotion/core'
        }
    },

    // Enable source maps for debugging
    devtool: 'source-map',

    // Output configuration
    output: {
        filename: pkg.output,
        path: path.resolve(__dirname, '../../../build/hec/builder-plugins/gradient-creator'),
        libraryTarget: 'system', // SystemJS module format for Builder.io
        publicPath: '/'
    },

    // Module resolution configuration
    resolve: {
        extensions: ['.ts', '.tsx', '.js', '.jsx']
    },

    // Development server configuration
    devServer: {
        port: 1269,
        static: {
            directory: path.resolve(__dirname, '../../../build/hec/builder-plugins/gradient-creator')
        },
        headers: {
            'Access-Control-Allow-Origin': '*' // Allow CORS for Builder.io editor
        },
        hot: false,
        liveReload: true
    },

    // Module rules for processing different file types
    module: {
        rules: [
            // CSS loader for styling
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader']
            },
            // TypeScript/TSX loader
            {
                test: /\.(ts|tsx)$/,
                exclude: /node_modules/,
                use: [
                    {
                        loader: 'ts-loader',
                        options: {
                            transpileOnly: true // Faster builds, type checking handled separately
                        }
                    }
                ]
            },
            // Source map loader for debugging
            {
                enforce: 'pre',
                test: /\.js$/,
                loader: 'source-map-loader',
                exclude: /node_modules/
            }
        ]
    }
}
