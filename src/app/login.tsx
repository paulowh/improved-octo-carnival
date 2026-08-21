import { useState } from 'react'
import { Alert } from 'react-native'
import { useRouter } from 'expo-router'
import { useSQLiteContext } from 'expo-sqlite'

import { autenticarUsuario } from '@/database/usuarios'
import { useAuth } from '@/contexts/AuthContext'
import { Screen } from '@/components/Screen'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { LinkText } from '@/components/LinkText'

export default function Login() {
  const db = useSQLiteContext()
  const router = useRouter()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function handleLogin() {
    if (!email.trim() || !senha) {
      Alert.alert('Atenção', 'Preencha email e senha.')
      return
    }

    setCarregando(true)
    try {
      const usuario = await autenticarUsuario(db, email, senha)

      if (!usuario) {
        Alert.alert('Erro', 'Email ou senha inválidos.')
        return
      }

      await login(usuario)
      router.replace('/')
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível fazer login.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <Screen titulo="Entrar">
      <Input
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Input
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Button
        title="Entrar"
        loading={carregando}
        onPress={handleLogin}
      />

      <LinkText
        title="Criar usuário"
        onPress={() => router.push('/cadastro')}
      />
    </Screen>
  )
}
