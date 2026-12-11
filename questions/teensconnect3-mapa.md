# Teens Connect 3: mapa para o index.html

Fonte: seção "Teens Connect 3" de `docs/tabelas-de-conteudo.md` no repositório do portal (transcrita das fotos da página de conteúdo em 10/12/2026).
Banco: `questions/teensconnect3.json`, 120 questões (60 midterm + 60 final), 38 tópicos.

O Connect 3 é A2, para alunos de 11 a 12 anos, e é o primeiro livro da trilha que ensina o simple past de verdade (short answers na L3, verbos regulares na L4, irregulares na L5). Em 2027 ele substitui o Teens Elementary 1 no 1º semestre.

## 1. Bloco LESSON_MAP (já colado em `const LESSON_MAP = { … }`)

```js
  teensconnect3: {
    /* Intro Lesson */ 'Review – Simple Present': 0, 'Review – Was / Were': 0,
    /* Lesson 1 */ 'One / Ones': 1, 'Questions with Which': 1, 'Agreeing & Disagreeing': 1,
    'Body Language & Emotions': 1,
    /* Lesson 2 */ 'Like / Love / Can\'t Stand + -ing': 2, 'Could – Suggestions': 2,
    'Suggestions & Group Decisions': 2, 'Weather': 2,
    /* Lesson 3 */ 'Simple Past – Short Answers': 3, 'Good At / Bad At / Well': 3, 'Expressing Frequency': 3,
    'Weekend Activities': 3,
    /* Lesson 4 */ 'Simple Past – Regular Verbs': 4, 'Foods & Cooking': 4, 'Opinions About Food': 4,
    /* Lesson 5 */ 'Simple Past – Irregular Verbs': 5, 'Numbers – Thousand / Million': 5, 'Expressing Doubts': 5,
    'Natural Disasters': 5,
    /* Lesson 6 */ 'Questions with How': 6, 'Positive & Negative Opinions': 6, 'Points of Interest': 6,
    /* Lesson 7 */ 'Would': 7, 'Me Too / Me Neither': 7, 'Degrees of Opinion': 7, 'Movies': 7,
    /* Lesson 8 */ 'Prepositions + -ing': 8, 'Personality Traits': 8,
    /* Lesson 9 */ 'Had Better': 9, 'As + Adjective + As': 9, 'Instead Of': 9, 'Environment Protection': 9,
    /* Lesson 10 */ 'More + Adjective + Than': 10, 'Too + Adjective': 10, 'Would / Wouldn\'t – Reasons': 10,
    'Homes & Changes': 10,
  },
```

Atenção: o traço dos tópicos é meia-risca `–`. O Portal compara letra por letra.

## 2. Blurb do card

`One/Ones, Simple Past, Had Better, More...Than`, e o que o livro cobre por trás dele:

- One / Ones e perguntas com Which
- Like / love / can't stand + -ing e Could para sugestões
- Simple past: short answers, verbos regulares (grafia do -ed) e irregulares
- Good at / bad at / well, million / thousand
- Questions with How (tall, long, far, old, deep, often, much)
- Would, Me too / Me neither, preposição + -ing
- Had better, as + adjetivo + as, instead of, more + adjetivo + than, too + adjetivo

## 3. Contagem por lição

| Lição | Tópicos | Questões |
|---|---|---|
| Intro | Review – Simple Present (3), Review – Was / Were (2) | 5 |
| 1 | One / Ones (4), Questions with Which (3), Agreeing & Disagreeing (2), Body Language & Emotions (2) | 11 |
| 2 | Like / Love / Can't Stand + -ing (4), Could – Suggestions (3), Suggestions & Group Decisions (2), Weather (2) | 11 |
| 3 | Simple Past – Short Answers (4), Good At / Bad At / Well (4), Expressing Frequency (2), Weekend Activities (1) | 11 |
| 4 | Simple Past – Regular Verbs (6), Foods & Cooking (3), Opinions About Food (2) | 11 |
| 5 | Simple Past – Irregular Verbs (6), Numbers – Thousand / Million (2), Natural Disasters (2), Expressing Doubts (1) | 11 |
| **Midterm** | | **60** |
| 6 | Questions with How (7), Points of Interest (3), Positive & Negative Opinions (2) | 12 |
| 7 | Would (4), Me Too / Me Neither (4), Degrees of Opinion (2), Movies (2) | 12 |
| 8 | Prepositions + -ing (7), Personality Traits (5) | 12 |
| 9 | Had Better (4), As + Adjective + As (3), Instead Of (3), Environment Protection (2) | 12 |
| 10 | More + Adjective + Than (4), Too + Adjective (4), Would / Wouldn't – Reasons (2), Homes & Changes (2) | 12 |
| **Final** | | **60** |

A resposta certa está distribuída por igual: 30 questões em cada posição (15 em cada no midterm e 15 em cada no final). Ela é a alternativa mais longa, sozinha, em 24 das 120 (20%).

## 4. Decisões e o que ficou de fora

- **Intro Lesson:** a tabela do livro não traz conteúdo nela. Por analogia com o Connect 2 (cuja Intro revisa o Connect 1), a Intro do 3 revisa o Connect 2: simple present com he/she/it e was/were. Se o livro mostrar outra coisa na Intro, é só trocar esses dois tópicos.
- **More + adjective + than (L10):** o livro só ensina o comparativo de adjetivo curto (-er) no Connect 4, L7. Por isso as questões usam só adjetivos longos (comfortable, exciting, expensive, beautiful), e nenhum distrator com -er poderia estar certo.
- **Like / love + -ing (L2):** "like to + verbo" também é correto em inglês, então nenhum distrator usa "to + verbo" com like, love ou can't stand.
- **Comunicação:** "Giving reasons" entrou dentro de Agreeing & Disagreeing (L1); "Relating personality and abilities" (L8) entrou como uma questão de Prepositions + -ing (creative, so good at drawing); "Saying what is advisable or not" (L9) é o próprio Had Better.
- **Pronúncia de todas as lições** (initial s, /ʌ/, final endings, final -ed, th, gh mudo, l mudo, similar words, /dʒ/, final m): não se testa em múltipla escolha escrita.
- **Special activities** (QR Code Challenge e Scan & Discover, Video 1 e Video 2) e as Reviews 1 e 2: não são conteúdo novo de prova.
- **Vocabulário só onde há escolha testável:** body language (gestos), weather, weekend activities (go + -ing), cooking verbs, natural disasters, points of interest, movie genres, personality traits, environment (recycle, save water) e homes (move, yard). O resto dos campos semânticos ficaria adivinhação de tradução.
