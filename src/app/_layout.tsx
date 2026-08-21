import React, { useEffect } from 'react'
import { Stack, useRouter, useSegments } from 'expo-router'
import { SQLiteProvider } from 'expo-sqlite'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { migrarBanco } from '@/database/migrate'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'

function RotasProtegidas() {
  const { usuario, carregando } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (carregando) return

    const telaPublica = segments[0] === 'login' || segments[0] === 'cadastro'

    if (!usuario && !telaPublica) {
      router.replace('/login')
    } else if (usuario && telaPublica) {
      router.replace('/')
    }
  }, [usuario, carregando, segments])

  if (carregando) return null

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