import { theme } from '@/styles'

export function Footer() {
  return (
    <footer
      style={{
        width: '100%',
        padding: theme.spacing[3],
        marginTop: theme.spacing[6],
        backgroundColor: theme.color.blue300,
        textAlign: 'center',
        fontSize: theme.typography.baseFontSize * 0.9,
      }}
    >
      <p style={{ margin: 0 }}>© 2025 Hackathon Project - Powered by island.is Theme</p>
    </footer>
  )
}
