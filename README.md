# Portfólio | Vinícius Silva Lopes

Portfólio acadêmico e profissional, em português e inglês. Feito com HTML, CSS e JavaScript puro, sem build e sem dependências.

## Estrutura

```
index.html            página única com todas as seções
css/style.css         estilos
css/fonts.css         fontes locais (Manrope e JetBrains Mono)
js/main.js            renderização, troca de idioma, filtros e modal dos projetos
content/data.js       dados que não mudam com o idioma: links, imagens, stacks, certificados
content/pt.js         textos em português
content/en.js         textos em inglês
assets/cv/            currículos em PDF (português e inglês)
assets/docs/          PDFs dos certificados
assets/img/           foto, imagens dos projetos e dos certificados
assets/fonts/         arquivos de fonte
assets/icons/         ícones das tecnologias (Devicon, licença MIT)
```

## Como atualizar

- **Novo projeto:** adicione um item em `projects` no `content/data.js` e os textos com o mesmo `id` em `content/pt.js` e `content/en.js`.
- **Nova tecnologia com ícone:** coloque o SVG em `assets/icons/` e adicione o nome em `icons` no `content/data.js`. Sem ícone, ela aparece só com o nome.
- **Novo certificado:** coloque a imagem em `assets/img/certificates/`, o PDF em `assets/docs/` e adicione o item em `certificates` nos três arquivos de conteúdo.
- **Foto:** coloque a foto em `assets/img/` e troque o caminho em `photo` no `content/data.js`.
- **Currículos:** substitua os PDFs em `assets/cv/` mantendo os nomes.

## Idioma

O site abre no idioma do navegador e guarda a escolha do visitante. Para enviar um link já em inglês, use `?lang=en` no final do endereço.

## Rodando localmente

Basta abrir o `index.html` no navegador. Se preferir um servidor:

```bash
python -m http.server 8000
```

## Publicação

Publicado pelo GitHub Pages a partir da branch `main`, pasta raiz.
