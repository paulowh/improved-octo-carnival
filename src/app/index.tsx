import { useCallback, useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect, useRouter } from 'expo-router'
import { useSQLiteContext } from 'expo-sqlite'

import { Buraco, listarBuracos } from '@/database/buracos'
import { useAuth } from '@/contexts/AuthContext'
import { BuracoItem } from '@/components/BuracoItem'
import { FloatingButton } from '@/components/FloatingButton'
import { BackButton } from '@/components/BackButton'

export default function Home() {
  const db = useSQLiteContext()
  const router = useRouter()
  const { usuario, logout } = useAuth()

  const [buracos, setBuracos] = useState<Buraco[]>([])

  useFocusEffect(
    useCallback(() => {
      listarBuracos(db).then(setBuracos)
    }, [db])
  )

  async function handleSair() {
    await logout()
    router.replace('/login')
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.cabecalho}>
        <BackButton onPress={handleSair} />
        <Text style={styles.saudacao}>Olá, {usuario?.nome}</Text>
      </View>

      <FlatList
        data={buracos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <BuracoItem buraco={item} />}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum buraco registrado ainda.</Text>
        }
      />

      <FloatingButton onPress={() => router.push('/buracos/cadastro')} />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  saudacao: {
    fontSize: 16,
    fontWeight: '600',
  },
  vazio: {
    textAlign: 'center',
    color: '#666',
    marginTop: 32,
  },
})