import { useState } from 'react'
import { Alert } from 'react-native'
import { useRouter } from 'expo-router'
import { useSQLiteContext } from 'expo-sqlite'

import { buscarUsuarioPorEmail, criarUsuario } from '@/database/usuarios'
import { Screen } from '@/components/Screen'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { LinkText } from '@/components/LinkText'

export default function Cadastro() {
  const db = useSQLiteContext()
  const router = useRouter()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [senha, setSenha] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function handleCadastro() {
    if (!nome.trim() || !email.trim() || !senha || !telefone.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.')
      return
    }

    if (senha.length < 6) {
      Alert.alert('Atenção', 'A senha deve ter no mínimo 6 caracteres.')
      return
    }

    setCarregando(true)
    try {
      const usuarioExistente = await buscarUsuarioPorEmail(db, email)

      if (usuarioExistente) {
        Alert.alert('Erro', 'Já existe uma conta com este email.')
        return
      }

      await criarUsuario(db, nome, email, telefone, senha)
      Alert.alert('Sucesso', 'Usuário criado com sucesso!')
      router.replace('/login')
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível criar o usuário.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <Screen titulo="Criar usuário" aoVoltar={() => router.back()}>
      <Input placeholder="Nome" value={nome} onChangeText={setNome} />

      <Input
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Input
        placeholder="Telefone"
        autoCapitalize="none"
        keyboardType="phone-pad"
        value={telefone}
        onChangeText={setTelefone}
      />

      <Input
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Button
        title="Criar conta"
        loading={carregando}
        onPress={handleCadastro}
      />

      <LinkText title="Já tenho uma conta" onPress={() => router.back()} />
    </Screen>
  )
}
