# 🛒 Carrinho de Compras - React Native

Projeto de carrinho de compras desenvolvido com React Native (Expo) consumindo dados do jsonbin.io.

## 📋 Funcionalidades

### 🛍️ Vitrine de Produtos
✅ **Listagem enriquecida** com imagem, nome, preço, categoria e avaliações  
✅ **Sistema de categorias** com filtros em chips horizontais  
✅ **Busca em tempo real** por nome de produto  
✅ **Badges de destaque** (Mais Vendido, Oferta, Novidade)  
✅ **Indicador de desconto** com preço original riscado  
✅ **Avaliações com estrelas** e número de reviews  
✅ **Status de estoque** (em estoque / estoque baixo)  
✅ **Contador de resultados** dinâmico  

### 🛒 Carrinho de Compras
✅ **Header com contador** de itens no carrinho  
✅ **Cards animados** com entrada suave  
✅ **Controles de quantidade** com botões + e -  
✅ **Subtotal por item** calculado automaticamente  
✅ **Total geral** com destaque visual  
✅ **Remover itens** com modal de confirmação  
✅ **Tela vazia** estilizada quando carrinho está vazio  

### 🎨 Experiência do Usuário
✅ **Navegação entre telas** (Produtos e Carrinho)  
✅ **Badge flutuante** com quantidade total de itens  
✅ **Toast notifications** ao adicionar produtos  
✅ **Modal de detalhes** do produto  
✅ **Skeleton loader** durante carregamento  
✅ **Checkout completo** com resumo de pedido  
✅ **Modal de sucesso** após finalizar compra  
✅ **Animações suaves** em todos os componentes  
✅ **Layout responsivo** para web e mobile  

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js instalado (versão 14 ou superior)
- Expo CLI instalado globalmente: `npm install -g expo-cli`
- Aplicativo Expo Go no celular (Android/iOS) ou emulador configurado

### Passo 1: Instalar Dependências

```powershell
cd "c:\Users\LAB\Desktop\Trab. Final Boer"
npm install
```

### Passo 2: Configurar jsonbin.io

1. Acesse: https://jsonbin.io/
2. Crie uma conta gratuita
3. Clique em "Create Bin"
4. Cole o seguinte JSON:

```json
{
  "produtos": [
    {
      "id": 1,
      "nome": "Camiseta Azul",
      "preco": 49.90,
      "imagem": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
      "id": 2,
      "nome": "Boné Vermelho",
      "preco": 29.50,
      "imagem": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400"
    },
    {
      "id": 3,
      "nome": "Tênis Esportivo",
      "preco": 159.90,
      "imagem": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
      "id": 4,
      "nome": "Jaqueta Jeans",
      "preco": 199.00,
      "imagem": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400"
    },
    {
      "id": 5,
      "nome": "Relógio Digital",
      "preco": 89.90,
      "imagem": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    }
  ]
}
```

5. Clique em "Create"
6. Copie o **Bin ID** (exemplo: `675exxxxxxxxxxxxxx`)
7. Na aba "API Keys", copie sua **Master Key** (começa com `$2a$10$...`)

### Passo 3: Configurar a API no Projeto

Abra o arquivo `screens/ProductListScreen.js` e substitua:

```javascript
const API_URL = 'https://api.jsonbin.io/v3/b/SEU_BIN_ID/latest';
const API_KEY = '$2a$10$SUA_API_KEY';
```

**Exemplo real:**
```javascript
const API_URL = 'https://api.jsonbin.io/v3/b/675e12a3ad19ca34f8d8f2b9/latest';
const API_KEY = '$2a$10$abcdefghijklmnopqrstuvwxyz1234567890';
```

### Passo 4: Executar o Aplicativo

```powershell
npx expo start
```

Opções para visualizar:
- **No celular**: Escaneie o QR Code com o app Expo Go
- **Android**: Pressione `a` no terminal
- **iOS**: Pressione `i` no terminal (apenas macOS)
- **Web**: Pressione `w` no terminal

## 📱 Estrutura do Projeto

```
Trab. Final Boer/
├── App.js                      # Configuração de navegação e Context
├── package.json                # Dependências do projeto
├── app.json                    # Configuração do Expo
├── context/
│   └── CartContext.js          # Context API para gerenciar carrinho
└── screens/
    ├── ProductListScreen.js    # Tela de listagem de produtos
    └── CartScreen.js            # Tela do carrinho de compras
```

## 🎯 Tecnologias Utilizadas

- **React Native** - Framework para apps mobile
- **Expo** - Plataforma de desenvolvimento
- **React Navigation** - Navegação entre telas
- **Context API** - Gerenciamento de estado global
- **Axios** - Requisições HTTP
- **jsonbin.io** - API para armazenar dados
- **Expo Vector Icons** - Ícones (Feather)

## 💡 Funcionalidades Detalhadas

### Tela de Produtos
- Busca produtos da API jsonbin.io
- Exibe cards com imagem, nome e preço
- Botão "Adicionar ao Carrinho"
- Botão flutuante com badge mostrando total de itens
- Loading indicator durante carregamento

### Tela do Carrinho
- Lista todos os produtos adicionados
- Botões + e - para ajustar quantidade (mínimo 1)
- Subtotal por item (preço × quantidade)
- Botão remover com confirmação
- Total geral atualizado automaticamente
- Tela vazia estilizada quando não há itens

## 🐛 Possíveis Problemas e Soluções

### Erro ao buscar produtos
- Verifique se o Bin ID está correto
- Confirme que a API Key está configurada
- Teste a URL no navegador

### Imagens não aparecem
- Use URLs públicas (ex: Unsplash, Imgur)
- Evite URLs que exigem autenticação

### App não inicia
```powershell
# Limpar cache
npx expo start -c

# Reinstalar dependências
rm -rf node_modules
npm install
```

## 📝 Observações Importantes

1. **API Key**: Mantenha sua API Key segura. Em produção, use variáveis de ambiente.
2. **jsonbin.io**: O plano gratuito tem limite de requisições. Para testes, isso é suficiente.
3. **Imagens**: Use URLs de serviços como Unsplash para imagens de alta qualidade.

## 🎓 Requisitos do Projeto Atendidos

✅ API jsonbin.io para armazenar produtos  
✅ Tela de listagem com nome, preço e imagem  
✅ Botão "Adicionar ao carrinho"  
✅ Context API para gerenciar estado  
✅ Tela do carrinho completa  
✅ Incrementar/Decrementar quantidade  
✅ Remover itens individualmente  
✅ Total geral calculado automaticamente  
✅ Interface responsiva e moderna  

## 📧 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação do Expo: https://docs.expo.dev/
2. Documentação do jsonbin.io: https://jsonbin.io/api-reference

---

**Desenvolvido para o Projeto Final de React Native** 🚀
