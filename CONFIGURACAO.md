# 🔧 CONFIGURAÇÃO RÁPIDA - jsonbin.io

## Passo a Passo para Configurar a API

### 1. Criar Conta no jsonbin.io
- Acesse: https://jsonbin.io/
- Clique em "Sign Up" (cadastro gratuito)
- Confirme seu email

### 2. Criar um Bin (banco de dados JSON)
1. Após login, clique em "Create Bin"
2. Cole este JSON:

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
    },
    {
      "id": 6,
      "nome": "Mochila Escolar",
      "preco": 119.90,
      "imagem": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    }
  ]
}
```

3. Clique em "Create"

### 3. Copiar Bin ID
- Após criar, você verá algo como: `https://jsonbin.io/675exxxxxxxxx`
- Copie apenas o código: `675exxxxxxxxx` (este é seu Bin ID)

### 4. Copiar API Key
1. Clique em "API Keys" no menu lateral
2. Copie a "Master Key" (algo como: `$2a$10$abc123...`)

### 5. Configurar no Projeto
Abra: `screens/ProductListScreen.js`

Linha 15-16, substitua:
```javascript
const API_URL = 'https://api.jsonbin.io/v3/b/SEU_BIN_ID_AQUI/latest';
const API_KEY = '$2a$10$SUA_API_KEY_AQUI';
```

**EXEMPLO REAL:**
```javascript
const API_URL = 'https://api.jsonbin.io/v3/b/675e12a3ad19ca34f8d8f2b9/latest';
const API_KEY = '$2a$10$abcdefghijklmnopqrstuvwxyz1234567890';
```

### 6. Testar a API
Abra no navegador:
```
https://api.jsonbin.io/v3/b/SEU_BIN_ID/latest
```

Adicione o header (pode usar Postman ou Insomnia):
```
X-Master-Key: SUA_API_KEY
```

Se retornar o JSON com produtos, está funcionando! ✅

---

## ⚡ Comandos para Executar

```powershell
# 1. Instalar dependências
npm install

# 2. Iniciar o Expo
npx expo start

# 3. Escanear QR Code com app Expo Go no celular
```

---

## 📱 Alternativa: Testar Sem jsonbin.io

Se quiser testar antes de configurar o jsonbin.io, substitua em `ProductListScreen.js`:

```javascript
// Comentar estas linhas:
// const response = await axios.get(API_URL, {
//   headers: { 'X-Master-Key': API_KEY },
// });
// setProducts(response.data.record.produtos || []);

// Adicionar produtos mockados:
const produtosMock = [
  {
    id: 1,
    nome: "Camiseta Azul",
    preco: 49.90,
    imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
  },
  {
    id: 2,
    nome: "Boné Vermelho",
    preco: 29.50,
    imagem: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400"
  }
];
setProducts(produtosMock);
```

---

## ✅ Checklist de Configuração

- [ ] Conta criada no jsonbin.io
- [ ] Bin criado com JSON de produtos
- [ ] Bin ID copiado
- [ ] API Key copiada
- [ ] Valores substituídos em ProductListScreen.js
- [ ] npm install executado
- [ ] npx expo start funcionando
- [ ] App abrindo no Expo Go

---

**Pronto! Seu projeto está configurado!** 🚀
