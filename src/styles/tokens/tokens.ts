import figmaTokens from './figmaTokens.json'

// Primitives
const primitives = figmaTokens[0]?.['00 Primitives']?.modes?.['Mode 1']

export const color = primitives?.color
export const font = primitives?.font
export const radius = primitives?.radius
export const spacing = primitives?.spacing

// Color Tokens
const colorTokensLight = figmaTokens[1]?.['01 Colors Tokens']?.modes?.['Light Mode']

export const background = colorTokensLight?.background
export const border = colorTokensLight?.border
export const feedback = colorTokensLight?.feedback
export const foreground = colorTokensLight?.foreground
export const interactive = colorTokensLight?.interactive
export const overlay = colorTokensLight?.overlay

// Typography Tokens
const typographyTokens = figmaTokens[2]?.['02 Typography Tokens']?.modes

export const typographyDesktopTokens = typographyTokens?.['Desktop']
export const typographyMobileTokens = typographyTokens?.['Mobile']
