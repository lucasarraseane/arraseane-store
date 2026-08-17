# Arraseane Store — Site Oficial

Site profissional da Loja Arraseane, desenvolvido em Next.js, pronto para hospedar gratuitamente no Vercel.

## Como colocar no ar (passo a passo)

### 1. Crie uma conta no GitHub
Acesse https://github.com e crie uma conta gratuita.

### 2. Crie um repositório
- Clique em "New repository"
- Nome: `arraseane-store`
- Deixe público
- Clique em "Create repository"

### 3. Faça upload dos arquivos
- Clique em "uploading an existing file"
- Arraste toda a pasta do projeto
- Clique em "Commit changes"

### 4. Conecte ao Vercel
- Acesse https://vercel.com
- Clique em "Sign up" e entre com sua conta do GitHub
- Clique em "Add New Project"
- Selecione o repositório `arraseane-store`
- Clique em "Deploy"

Pronto! Em 2 minutos o site estará no ar com um link `arraseane-store.vercel.app`.

### 5. Domínio personalizado (opcional)
Se quiser um domínio como `arraseane.com.br`, registre em https://registro.br (~R$40/ano) e configure no painel do Vercel em "Settings > Domains".

## Como atualizar produtos

Edite o arquivo `pages/index.js`, na lista `produtos` no topo do arquivo. Cada produto tem:
- `nome`: nome da peça
- `categoria`: categoria para filtro
- `preco`: preço em texto
- `tamanhos`: array com tamanhos disponíveis

Após editar, suba o arquivo atualizado no GitHub. O Vercel atualiza o site automaticamente em ~1 minuto.

## Suporte

Dúvidas? Entre em contato via WhatsApp da loja.
