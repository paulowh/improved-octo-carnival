import AsyncStorage from '@react-native-async-storage/async-storage'
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'

const CHAVE_SESSAO = '@desvia-ai:usuario'

export type UsuarioLogado = {
  id: number
  nome: string
  email: string
}

type AuthContextData = {
  usuario: UsuarioLogado | null
  carregando: boolean
  login: (usuario: UsuarioLogado) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioLogado | null>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    AsyncStorage.getItem(CHAVE_SESSAO)
      .then((dados) => {
        if (dados) {
          setUsuario(JSON.parse(dados))
        }
      })
      .finally(() => setCarregando(false))
  }, [])

  async function login(novoUsuario: UsuarioLogado) {
    setUsuario(novoUsuario)
    await AsyncStorage.setItem(CHAVE_SESSAO, JSON.stringify(novoUsuario))
  }

  async function logout() {
    setUsuario(null)
    await AsyncStorage.removeItem(CHAVE_SESSAO)
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
