# Portefólio de Estágio

Site estático (HTML, CSS e JavaScript) publicado no GitHub Pages.

## Ficheiros

| Ficheiro | O que contém |
|---|---|
| `index.html` | Todas as páginas e textos (Início, Sobre Nós, Objetivos, Diário de Bordo, Calendário, Atualidade) |
| `estilo.css` | Cores, fontes e disposição. As cores estão no topo, em `:root` |
| `site.js` | Navegação entre páginas (não é preciso mexer) |
| `calendario.js` | Calendário interativo. Editar só os blocos `CONFIG` e `DADOS` |

## Como editar sem instalar nada

1. Abrir o repositório no GitHub e clicar no ficheiro (por exemplo `index.html`).
2. Clicar no ícone do lápis (Edit this file), alterar o texto e clicar em **Commit changes**.
3. Ao fim de um a dois minutos a alteração aparece no site.

Para cada página, os comentários `<!-- ... -->` no `index.html` dizem onde escrever e o que copiar para acrescentar mais itens (semanas do diário, recursos de Atualidade, objetivos).

## Calendário

Os dados vêm de uma folha do Google Sheets com três separadores (Macro, Meso, Micro), publicados na web em CSV. Colar os três links em `CONFIG.sheets` no `calendario.js`. Enquanto estiverem vazios, aparecem os dados de exemplo de `DADOS`. Quando o planeamento real estiver lá, apagar o parágrafo `<p class="aviso">` da secção Calendário no `index.html`.

## Fotografias

As fotografias ainda apontam para o site antigo no Webnode. Descarregá-las, guardá-las numa pasta `imagens` neste repositório e trocar os endereços `https://...` por `imagens/nome-do-ficheiro.jpeg`.

## Planos de aula (botão de descarregar)

Cada aula tem um botão "Descarregar plano de aula". Para o ativar:
1. No repositório, clique em **Add file → Upload files**, escreva `planos/` antes do nome do ficheiro ou crie a pasta `planos` e carregue o PDF (por exemplo `aula-01.pdf`).
2. No `calendario.js`, na linha da aula, escreva `plano:"planos/aula-01.pdf"`. Pode também usar o link de um ficheiro do Google Drive (partilhado com "Qualquer pessoa com o link").
3. No Google Sheets, a mesma informação vai na coluna `plano` do separador Micro.

Os cinco planos que já lá estão (`planos/aula-01.pdf` a `aula-05.pdf`) são exemplos simples, para substituir pelos vossos (basta carregar um PDF com o mesmo nome).

Enquanto o campo estiver vazio, aparece "Plano de aula por adicionar".
