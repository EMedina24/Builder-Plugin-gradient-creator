/** @jsx jsx */
import {jsx} from '@emotion/core'
import {Builder} from '@builder.io/sdk'
import ColorPicker from 'react-best-gradient-color-picker'

interface GradientCreatorProps {
    value: string
    onChange: (value: string) => void
    defaultValue?: string
    showPreview?: boolean
    showCssOutput?: boolean
}

function GradientCreator(props: GradientCreatorProps) {
    const {
        value,
        onChange,
        defaultValue = 'linear-gradient(90deg, rgba(255,0,0,1) 0%, rgba(0,0,255,1) 100%)',
        showPreview = true,
        showCssOutput = true
    } = props

    const currentValue = value || defaultValue

    return (
        <div
            css={{
                padding: '16px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                backgroundColor: '#fff'
            }}
        >
            <div
                css={{
                    marginBottom: '16px'
                }}
            >
                <label
                    css={{
                        display: 'block',
                        marginBottom: '8px',
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#333'
                    }}
                >
                    Gradient Editor
                </label>
                <ColorPicker value={currentValue} onChange={onChange} />
            </div>

            {showPreview && (
                <div
                    css={{
                        marginTop: '16px',
                        height: '60px',
                        borderRadius: '4px',
                        background: currentValue,
                        border: '1px solid #ddd'
                    }}
                    title="Gradient Preview"
                />
            )}

            {showCssOutput && (
                <div
                    css={{
                        marginTop: '16px',
                        padding: '12px',
                        backgroundColor: '#f5f5f5',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontFamily: 'monospace',
                        wordBreak: 'break-all'
                    }}
                >
                    <div
                        css={{
                            marginBottom: '8px',
                            fontSize: '11px',
                            fontWeight: 600,
                            color: '#666'
                        }}
                    >
                        CSS Output:
                    </div>
                    <code css={{color: '#333'}}>{currentValue}</code>
                </div>
            )}
        </div>
    )
}

Builder.registerEditor({
    name: 'gradientCreator',
    component: (props: GradientCreatorProps) => <GradientCreator {...props} />,
    inputs: [
        {
            name: 'defaultValue',
            type: 'string',
            defaultValue: 'linear-gradient(90deg, rgba(255,0,0,1) 0%, rgba(0,0,255,1) 100%)',
            helperText: 'Default gradient value if none is provided'
        },
        {
            name: 'showPreview',
            type: 'boolean',
            defaultValue: true,
            helperText: 'Show a preview of the gradient'
        },
        {
            name: 'showCssOutput',
            type: 'boolean',
            defaultValue: true,
            helperText: 'Show the CSS output of the gradient'
        }
    ]
})
