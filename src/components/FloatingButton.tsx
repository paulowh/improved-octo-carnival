import { Text, TouchableOpacity, TouchableOpacityProps, StyleSheet } from 'react-native'

type FloatingButtonProps = TouchableOpacityProps & {
  icon?: string
}

export function FloatingButton({ icon = '+', style, ...rest }: FloatingButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.botao, style]}
      activeOpacity={0.8}
      {...rest}
    >
      <Text style={styles.icone}>{icon}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  botao: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  icone: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 30,
    fontWeight: 'bold',
  },
})
