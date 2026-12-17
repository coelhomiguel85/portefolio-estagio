# Portefólio de Estágio

Site estático (HTML, CSS e JavaScript) publicado no GitHub Pages.

## Ficheiros

| Ficheiro | O que contém |
|---|---|
| `index.html` | Todas as páginas e textos: Início, Sobre Nós, O Estágio, Objetivos, Fundamentação, Diário de Bordo, Calendário, Atualidade |
| `estilo.css` | Cores, fontes e disposição. As cores estão no topo, em `:root` |
| `site.js` | Navegação entre páginas e contador de tarefas (não é preciso mexer) |
| `calendario.js` | Calendário interativo. Editar só os blocos `CONFIG` e `DADOS` |
| `planos/` | Os PDF dos planos de aula (`aula-01.pdf` e `aula-02.pdf` são exemplos) |

## Como editar sem instalar nada

1. Abrir o repositório no GitHub e clicar no ficheiro (por exemplo `index.html`).
2. Clicar no ícone do lápis (Edit this file), alterar o texto e clicar em **Commit changes**.
3. Ao fim de um a dois minutos a alteração aparece no site (no navegador, `Cmd + Shift + R`).

Em cada página, os comentários `<!-- ... -->` do `index.html` dizem onde escrever e o que copiar para acrescentar mais itens. Os textos "A preencher" são para substituir.

## O que preencher em cada página

- **Sobre Nós:** a tabela "Contexto do estágio" (escola, professor cooperante, orientador, turmas, horário).
- **O Estágio:** mudar o estado de cada tarefa trocando `data-estado="porfazer"` por `curso` ou `feito`. O contador de tarefas concluídas atualiza-se sozinho.
- **Objetivos:** um `<li>` por objetivo em cada uma das três áreas, indicando se é de curto, médio ou longo prazo.
- **Diário de Bordo:** copiar o bloco `<li class="entrada">` para cada nova entrada (o que aconteceu, o que aprendi, o que vou mudar). A mais recente em primeiro lugar.
- **Atualidade:** copiar um bloco `<article class="recurso">` por recurso.

## Calendário

Os dados vêm de uma folha do Google Sheets com três separadores (Macro, Meso, Micro), publicados na web em CSV. Colar os três links em `CONFIG.sheets` no `calendario.js`. Enquanto estiverem vazios, aparecem os dados de exemplo de `DADOS`. Quando o planeamento real estiver lá, apagar o parágrafo `<p class="aviso">` da secção Calendário no `index.html`.

### Planos de aula e reflexões

Cada aula tem um botão "Descarregar plano de aula". Para o ativar:
1. No repositório, carregue o PDF para a pasta `planos` (por exemplo `aula-01.pdf`).
2. No `calendario.js`, na linha da aula, escreva `plano:"planos/aula-01.pdf"`. Pode também usar o link de um ficheiro do Google Drive (partilhado com "Qualquer pessoa com o link").
3. No Google Sheets, a mesma informação vai na coluna `plano` do separador Micro.

Os dois planos que já lá estão (`planos/aula-01.pdf` e `aula-02.pdf`) são exemplos simples, para substituir pelos vossos (basta carregar um PDF com o mesmo nome).

Para mostrar também a reflexão de uma aula, use o campo `reflexao` com o link do ficheiro. O botão "Ver reflexão da aula" só aparece quando o campo está preenchido.

## Fotografias

As fotografias das pessoas estão na pasta `imagens/` (440×550 px). Para trocar uma, carregue outra com o mesmo nome. A fotografia da página Início ainda aponta para o Webnode.

## Boas práticas (de acordo com o Regulamento e as Normas)

- Citar sempre as fontes: o plágio, parcial ou total, comprovado em qualquer documento é motivo de reprovação.
- Não publicar nomes, fotografias ou dados de alunos, nem avaliações individuais.
- As Normas Orientadoras usadas são as de 2015/2016, confirmadas como em vigor.
