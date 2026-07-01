# Conteúdo do jogo (`data/`)

Todo o conteúdo é JSON, sem tocar em código.

- `contextos/` — pontos de decisão consumidos pela engine (`GameContext`). **Fonte de verdade do loop atual.** Registre novos arquivos em `lib/loadContent.ts`.
- `problemas/`, `cartas/`, `eventos/`, `personas/` — buckets previstos na arquitetura v0.2 para quando o conteúdo real for escrito. Vazios por enquanto.

Contextos atuais são **placeholders** só para validar o loop — substituir pelos 8–12 reais.
