import { Image, StyleSheet, Text, View } from 'react-native'
import { Buraco } from '@/database/buracos'

const STATUS_CORES: Record<string, string> = {
  pendente: '#f59e0b',
  em_andamento: '#2563eb',
  resolvido: '#16a34a',
}

const STATUS_LABEL: Record<string, string> = {
  pendente: 'Pendente',
  em_andamento: 'Em andamento',
  resolvido: 'Resolvido',
}

function formatarData(data: string) {
  const partes = data.split(/[- :]/).map(Number)
  const [ano, mes, dia] = partes
  return `${String(dia).padStart(2, '0')}/${String(mes).padStart(2, '0')}/${ano}`
}

export function BuracoItem({ buraco }: { buraco: Buraco }) {
  const cor = STATUS_CORES[buraco.status] ?? '#6b7280'
  const label = STATUS_LABEL[buraco.status] ?? buraco.status

  return (
    <View style={styles.container}>
      <Image source={{ uri: buraco.foto_uri }} style={styles.imagem} />

      <View style={styles.info}>
        <Text style={styles.endereco} numberOfLines={2}>
          {buraco.rua}
          {buraco.numero ? `, ${buraco.numero}` : ''} - {buraco.bairro}
        </Text>

        <Text style={styles.data}>{formatarData(buraco.criado_em)}</Text>

        <View style={[styles.badge, { backgroundColor: cor }]}>
          <Text style={styles.badgeTexto}>{label}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  imagem: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  endereco: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
  },
  data: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 6,
  },
  badgeTexto: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
})
