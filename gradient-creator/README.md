# Builder.io Gradient Creator Plugin

A custom editor plugin for Builder.io that provides an intuitive visual interface for creating and managing CSS gradients.

## Features

- Visual gradient editor powered by `react-best-gradient-color-picker`
- Live preview of the gradient
- Real-time CSS output display
- Configurable options for showing/hiding preview and CSS output
- Support for all CSS gradient types (linear, radial, conic)
- Multiple color stops with easy manipulation

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm start
```

This will start a webpack dev server on port 1269 with hot reloading enabled.

## Building

Build the plugin for production:

```bash
npm run build
```

The compiled plugin will be output to `../../../build/hec/builder-plugins/gradient-creator/plugin.system.js`

## Usage in Builder.io

### Loading the Plugin

Add the plugin to your Builder.io space by loading it from your build output:

```html
<script src="https://your-domain.com/build/hec/builder-plugins/gradient-creator/plugin.system.js"></script>
```

### Using the Gradient Editor

Once loaded, the plugin registers a custom editor named `gradientCreator` that can be used in your Builder.io components:

```javascript
Builder.registerComponent(MyComponent, {
  name: 'MyComponent',
  inputs: [
    {
      name: 'backgroundGradient',
      type: 'gradientCreator',
      defaultValue: 'linear-gradient(90deg, rgba(255,0,0,1) 0%, rgba(0,0,255,1) 100%)'
    }
  ]
});
```

### Configuration Options

The gradient editor supports the following configuration options:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `defaultValue` | string | `'linear-gradient(90deg, rgba(255,0,0,1) 0%, rgba(0,0,255,1) 100%)'` | Default gradient value if none is provided |
| `showPreview` | boolean | `true` | Show a live preview of the gradient |
| `showCssOutput` | boolean | `true` | Show the CSS output of the gradient |

### Example with Options

```javascript
Builder.registerComponent(MyComponent, {
  name: 'MyComponent',
  inputs: [
    {
      name: 'backgroundGradient',
      type: 'gradientCreator',
      defaultValue: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
      showPreview: true,
      showCssOutput: true
    }
  ]
});
```

## Plugin Structure

```
gradient-creator/
├── src/
│   └── plugin.tsx          # Main plugin source file
├── package.json            # Package configuration
├── tsconfig.json           # TypeScript configuration
├── tslint.json            # TSLint configuration
├── webpack.config.js      # Webpack build configuration
└── README.md              # This file
```

## Dependencies

- `@builder.io/sdk` - Builder.io SDK for plugin registration
- `react` - React library
- `react-best-gradient-color-picker` - Visual gradient picker component
- `@emotion/core` - CSS-in-JS styling

## Development Dependencies

- `webpack` - Module bundler
- `typescript` - TypeScript compiler
- `ts-loader` - TypeScript loader for webpack

## License

MIT

## Author

Ed Medina
