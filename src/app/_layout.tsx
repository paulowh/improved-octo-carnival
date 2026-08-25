import React, { useEffect } from 'react'
import { Stack, useRouter, useSegments } from 'expo-router'
import { SQLiteProvider } from 'expo-sqlite'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { View, ActivityIndicator } from 'react-native'

import { migrarBanco } from '@/database/migrate'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'

function RotasProtegidas() {
  const { usuario, carregando } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (carregando) return

    // Pega o grupo/rota principal (ex: '(auth)', 'login', 'cadastro')
    const emGrupoPublico = segments[0] === 'login' || segments[0] === 'cadastro'

    // Usa setTimeout de 0ms para adiar o redirecionamento para o próximo ciclo de render
    // evitando conflito de navegação durante a montagem do layout.
    const timer = setTimeout(() => {
      if (!usuario && !emGrupoPublico) {
        router.replace('/login')
      } else if (usuario && emGrupoPublico) {
        router.replace('/')
      }
    }, 0)

    return () => clearTimeout(timer)
  }, [usuario, carregando, segments])

  if (carregando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return <Stack screenOptions={{ headerShown: false }} />
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider databaseName="desvia-ai.db" onInit={migrarBanco}>
        <AuthProvider>
          <RotasProtegidas />
        </AuthProvider>
      </SQLiteProvider>
    </SafeAreaProvider>
  )
}