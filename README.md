# Trilha Backend

Site de estudos visual para backend: 41 módulos (Java, Spring, AWS, SQL/NoSQL, filas, IaC, CI/CD, observabilidade, system design, segurança, conceitos de nível sênior e cybersecurity), com perguntas de entrevista, painel de progresso e menu lateral.

## Como rodar no seu computador

Precisa de **Python 3** (só a biblioteca padrão, não instala nada) e do `git`.

```bash
git clone https://github.com/SchaideNunes/trilha-backend.git
cd trilha-backend
```

Depois, inicie o servidor local:

- **Windows:** dê dois cliques em `iniciar.bat`
- **Mac/Linux:** `./iniciar.sh`
- **Qualquer sistema:** `python server.py` (ou `python3 server.py`)

O navegador abre em `http://localhost:8000/`. Se a porta 8000 estiver ocupada, ele usa a próxima livre e mostra o endereço no terminal. Para parar, `Ctrl+C`.

## Onde fica o seu progresso

O que você marca (módulos estudados, seções, perguntas "Sei responder", dias de estudo) é salvo no arquivo **`progress.json`**, dentro da pasta do projeto. Por isso ele continua lá se você trocar de navegador, de porta ou limpar os dados do navegador.

- O `progress.json` não vai para o Git (está no `.gitignore`), então o seu progresso é só seu e o `git pull` nunca dá conflito.
- Para fazer backup ou levar o progresso para outro computador, copie esse arquivo.
- Para zerar, apague o `progress.json` com o servidor parado.

## Atualizar a trilha

```bash
git pull
```

## Observações

- O servidor só aceita conexões do próprio computador (`localhost`).
- Se o site for aberto sem o `server.py` (outra hospedagem, por exemplo), o progresso cai para o `localStorage` do navegador, como funcionava antes.
- O destaque de código usa highlight.js via CDN, então precisa de internet.
- O conteúdo foi pesquisado em fontes públicas; confira na documentação oficial antes de usar em produção.
