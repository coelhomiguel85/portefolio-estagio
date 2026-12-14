# Portefólio de Estágio

Site estático (HTML, CSS e JavaScript) publicado no GitHub Pages.

## Ficheiros

| Ficheiro | O que contém |
|---|---|
| `index.html` | Todas as páginas e textos (Início, Sobre Nós, Objetivos, Diário de Bordo, Calendário, Atualidade, Contacto) |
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
