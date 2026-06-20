const size = {
    xl: '1600px',
    lg: '1200px',
    md: '900px',
    sm: '755px',
    xs: '380px'
}

const device = {
    xl: `(max-width: ${size.xl})`,
    lg: `(max-width: ${size.lg})`,
    md: `(max-width: ${size.md})`,
    sm: `(max-width: ${size.sm})`,
    xs: `(max-width: ${size.xs})`
}

export default {size, device};