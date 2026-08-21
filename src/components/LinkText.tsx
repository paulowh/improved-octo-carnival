import { Text, TouchableOpacity, TouchableOpacityProps, StyleSheet } from 'react-native'

type LinkTextProps = TouchableOpacityProps & {
  title: string
}

export function LinkText({ title, style, ...rest }: LinkTextProps) {
  return (
    <TouchableOpacity {...rest}>
      <Text style={[styles.link, style as any]}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  link: {
    color: '#2563eb',
    textAlign: 'center',
    marginTop: 16,
  },
})
