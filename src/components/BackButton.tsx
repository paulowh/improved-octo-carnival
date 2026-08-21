import { Text, TouchableOpacity, TouchableOpacityProps, StyleSheet } from 'react-native'
import { FontAwesome } from '@expo/vector-icons';


export function BackButton(props: TouchableOpacityProps) {
  return (
    <TouchableOpacity style={styles.botao} activeOpacity={0.7} {...props}>
      <FontAwesome name="arrow-left" size={12} color={'black'} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  botao: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
  },
  seta: {
    fontSize: 20,
    color: '#111',
  },
})
