import { useState } from 'react'
import { Alert, Image, StyleSheet, View } from 'react-native'
import { useRouter } from 'expo-router'
import { useSQLiteContext } from 'expo-sqlite'
import * as ImagePicker from 'expo-image-picker'
import * as Location from 'expo-location'

import { criarBuraco } from '@/database/buracos'
import { useAuth } from '@/contexts/AuthContext'
import { Screen } from '@/components/Screen'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'

export default function CadastroBuraco() {
  const db = useSQLiteContext()
  const router = useRouter()
  const { usuario } = useAuth()

  const [fotoUri, setFotoUri] = useState('')
  const [rua, setRua] = useState('')
  const [numero, setNumero] = useState('')
  const [bairro, setBairro] = useState('')
  const [cidade, setCidade] = useState('')
  const [estado, setEstado] = useState('')
  const [observacoes, setObservacoes] = useState('')
  const [latitude, setLatitude] = useState<number>()
  const [longitude, setLongitude] = useState<number>()
  const [carregando, setCarregando] = useState(false)
  const [buscandoLocalizacao, setBuscandoLocalizacao] = useState(false)

  async function tirarFoto() {
    const permissao = await ImagePicker.requestCameraPermissionsAsync()

    if (!permissao.granted) {
      Alert.alert('Atenção', 'Permissão de câmera negada.')
      return
    }

    const resultado = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    })

    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri)
    }
  }

  async function escolherDaGaleria() {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!permissao.granted) {
      Alert.alert('Atenção', 'Permissão de galeria negada.')
      return
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    })

    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri)
    }
  }

  async function usarLocalizacaoAtual() {
    setBuscandoLocalizacao(true)
    try {
      const servicoAtivo = await Location.hasServicesEnabledAsync()

      if (!servicoAtivo) {
        Alert.alert(
          'Atenção',
          'Ative a localização (GPS) do dispositivo para continuar.'
        )
        return
      }

      const permissao = await Location.requestForegroundPermissionsAsync()

      if (!permissao.granted) {
        Alert.alert(
          'Atenção',
          permissao.canAskAgain
            ? 'Permissão de localização negada.'
            : 'Permissão de localização bloqueada. Habilite nas configurações do dispositivo.'
        )
        return
      }

      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        mayShowUserSettingsDialog: true,
      }).catch(async () => {
        const ultimaPosicao = await Location.getLastKnownPositionAsync()

        if (!ultimaPosicao) {
          throw new Error(
            'Não foi possível obter a localização. Verifique se o GPS está ativado e tente novamente ao ar livre.'
          )
        }

        return ultimaPosicao
      })

      setLatitude(posicao.coords.latitude)
      setLongitude(posicao.coords.longitude)

      const [endereco] = await Location.reverseGeocodeAsync({
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
      })

      if (endereco) {
        setRua(endereco.street ?? '')
        setNumero(endereco.streetNumber ?? '')
        setBairro(endereco.district ?? endereco.subregion ?? '')
        setCidade(endereco.city ?? endereco.subregion ?? '')
        setEstado(endereco.region ?? '')
      }
    } catch (erro) {
      const mensagem = erro instanceof Error ? erro.message : String(erro)
      Alert.alert('Erro', `Não foi possível obter a localização atual.\n${mensagem}`)
    } finally {
      setBuscandoLocalizacao(false)
    }
  }

  async function handleSalvar() {
    if (!rua.trim() || !bairro.trim() || !cidade.trim() || !estado.trim()) {
      Alert.alert('Atenção', 'Preencha rua, bairro, cidade e estado.')
      return
    }

    if (!fotoUri) {
      Alert.alert('Atenção', 'Adicione uma foto do buraco.')
      return
    }

    if (!usuario) {
      Alert.alert('Erro', 'Você precisa estar logado.')
      return
    }

    setCarregando(true)
    try {
      await criarBuraco(db, usuario.id, {
        rua,
        numero,
        bairro,
        cidade,
        estado,
        observacoes,
        fotoUri,
        latitude,
        longitude,
      })

      Alert.alert('Sucesso', 'Buraco registrado com sucesso!')
      router.back()
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível registrar o buraco.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <Screen titulo="Registrar buraco" aoVoltar={() => router.back()}>
      {fotoUri ? (
        <Image source={{ uri: fotoUri }} style={styles.preview} />
      ) : null}

      <View style={styles.linhaBotoes}>
        <Button
          title="Tirar foto"
          onPress={tirarFoto}
          style={styles.botaoMetade}
        />
        <Button
          title="Escolher da galeria"
          onPress={escolherDaGaleria}
          style={styles.botaoMetade}
        />
      </View>

      <Button
        title="Localização atual"
        loading={buscandoLocalizacao}
        onPress={usarLocalizacaoAtual}
        style={styles.botaoSecundario}
      />

      <Input placeholder="Rua" value={rua} onChangeText={setRua} />
      <Input placeholder="Número" value={numero} onChangeText={setNumero} />
      <Input placeholder="Bairro" value={bairro} onChangeText={setBairro} />
      <Input placeholder="Cidade" value={cidade} onChangeText={setCidade} />
      <Input placeholder="Estado" value={estado} onChangeText={setEstado} />
      <Input
        placeholder="Observações"
        value={observacoes}
        onChangeText={setObservacoes}
        multiline
      />

      <Button title="Salvar" loading={carregando} onPress={handleSalvar} />
    </Screen>
  )
}

const styles = StyleSheet.create({
  preview: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#eee',
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  botaoMetade: {
    flex: 1,
  },
  botaoSecundario: {
    backgroundColor: '#6b7280',
    marginBottom: 16,
  },
})
