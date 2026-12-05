# Book Store

Projeto final de Front-end: site de uma livraria fictícia, desenvolvido com HTML, CSS e JavaScript puro.

**Site publicado:** https://projetofinalfrontend-nine.vercel.app/

## Sobre o projeto

A Book Store apresenta os benefícios da livraria, mostra quem já confia nela e permite que novos leitores entrem no clube por um formulário de cadastro.

## Funcionalidades

- **Formulário sem envio duplo:** ao clicar em enviar, o botão fica desabilitado e o texto muda para "Aguarde..." enquanto o envio é simulado.
- **Quem já confia em nós:** seção que busca usuários na API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) usando `fetch` e mostra nome e empresa de 6 clientes.
- **Feedback de carregamento e erro:** enquanto a API não responde aparece "Buscando clientes..." com um indicador de carregamento. Se a requisição falhar ou o usuário estiver sem internet, aparece uma mensagem amigável e o botão "Tentar novamente".
- **Novos membros:** quem se cadastra no formulário aparece na seção "Quem já confia em nós". Os nomes ficam salvos no navegador com `localStorage`.

## Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla)
- API JSONPlaceholder
- Git e GitHub
- Vercel (deploy)

## Estrutura de pastas

```
projeto_final_front_end/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── Biblioteca.jpg
└── js/
    ├── membros.js
    ├── formulario.js
    └── clientes.js
```

- `membros.js`: guarda e mostra as pessoas que se cadastram no formulário.
- `formulario.js`: controla o botão de envio e a mensagem de sucesso.
- `clientes.js`: busca os clientes na API e trata carregamento e erro.

## Autor

Vinícius Vatte de Lima

- GitHub: https://github.com/Vvatte
- LinkedIn: https://www.linkedin.com/in/vinicius-vatte/
