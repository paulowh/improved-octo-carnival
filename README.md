# Desvia AI

Aplicativo mobile (Expo + React Native) para registro e acompanhamento de buracos em vias públicas. Usuários se cadastram, fazem login e podem registrar ocorrências com foto, endereço (manual ou via localização atual) e status.

## Tecnologias

- [Expo](https://expo.dev) 54 + [Expo Router](https://docs.expo.dev/router/introduction/) (rotas baseadas em arquivos)
- React Native 0.81 / React 19
- TypeScript
- `expo-sqlite` — banco de dados local
- `expo-crypto` — hash de senha (SHA256)
- `expo-image-picker` — captura de foto (câmera/galeria)
- `expo-location` — localização atual e geocodificação reversa
- `@react-native-async-storage/async-storage` — persistência da sessão de login
- `react-native-safe-area-context` — respeito à área segura do dispositivo (notch/status bar)

## Estrutura do projeto

```
src/
  app/                    rotas (expo-router)
    _layout.tsx            layout raiz: providers (SQLite, Auth, SafeArea) e proteção de rotas
    login.tsx               tela de login
    cadastro.tsx             tela de cadastro de usuário
    index.tsx                tela inicial: listagem de buracos
    buracos/
      cadastro.tsx            tela de registro de um novo buraco
  components/             componentes reutilizáveis de UI
    Screen.tsx               wrapper de tela (SafeAreaView + KeyboardAvoidingView + ScrollView)
    Input.tsx                campo de texto padrão
    Button.tsx                botão com estado de carregamento
    LinkText.tsx              texto clicável (links)
    BackButton.tsx             botão circular de voltar
    FloatingButton.tsx         botão redondo flutuante (canto inferior direito)
    BuracoItem.tsx             item de linha da listagem de buracos
  contexts/
    AuthContext.tsx           contexto de autenticação (sessão persistida)
  database/
    migrate.ts                migrações do banco (SQLite)
    usuarios.ts                 funções de criação/autenticação de usuário
    buracos.ts                   funções de criação/listagem de buracos
```

## Funcionalidades implementadas

- **Autenticação**: cadastro de usuário (nome, email, telefone, senha) e login, com senha armazenada como hash (SHA256).
- **Sessão persistida**: o usuário logado é mantido entre reinicializações do app (`AsyncStorage`), com proteção de rotas (redireciona para `/login` quando não autenticado).
- **Listagem de buracos**: tela inicial com lista (imagem, endereço, data de registro e status) e botão flutuante para adicionar um novo registro.
- **Cadastro de buraco**:
  - Foto via câmera ou galeria (`expo-image-picker`).
  - Preenchimento manual do endereço (rua, número, bairro, cidade, estado, observações).
  - Botão "Localização atual" que obtém latitude/longitude do dispositivo e preenche o endereço automaticamente via geocodificação reversa.

## Banco de dados

Tabelas principais (SQLite, migradas em [`src/database/migrate.ts`](src/database/migrate.ts)):

- `usuarios` — id, nome, email (único), telefone, senha_hash, criado_em.
- `buracos` — id, usuario_id (FK), rua, bairro, número, cidade, estado, observações, latitude, longitude, foto_uri, status, criado_em.

## Como rodar

```bash
npm install
npx expo start
```

Scripts disponíveis: `npm run android`, `npm run ios`, `npm run web`.

## Próximos passos

- Atualizar status do buraco (pendente / em andamento / resolvido).
- Tela de detalhes do buraco.
- Edição/exclusão de registros.
