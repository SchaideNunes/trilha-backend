# Trilha Backend

Site de estudos visual para backend: 41 módulos (Java, Spring, AWS, SQL/NoSQL, filas, IaC, CI/CD, observabilidade, system design, segurança, conceitos de nível sênior e cybersecurity), com perguntas de entrevista, painel de progresso e menu lateral.

## Como abrir

1. Clone o repositório (precisa de convite como colaborador):

   ```bash
   git clone https://github.com/SchaideNunes/trilha-backend.git
   cd trilha-backend
   ```

2. Suba um servidor local. O painel de perguntas (`painel.html`) e o menu lateral carregam os módulos com `fetch`, o que **não funciona** abrindo o arquivo direto (`file://`).

   ```bash
   # Python
   python -m http.server 8000
   # ou Node
   npx serve .
   ```

   Se preferir, use a extensão Live Server do VS Code.

3. Abra `http://localhost:8000/` no navegador.

Para atualizar depois: `git pull`.

## Observações

- O progresso de estudo fica salvo no `localStorage` do seu navegador (cada pessoa tem o seu; trocar de navegador ou limpar os dados zera o progresso).
- O destaque de código usa highlight.js via CDN, então precisa de internet.
- O conteúdo foi pesquisado em fontes públicas; confira na documentação oficial antes de usar em produção.
