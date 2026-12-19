# ADR 0008: Três ambientes na Cloudflare Workers

- **Status:** Aceito
- **Data:** 2026-12-19
- **Complementa:** [ADR 0005](0005-hospedagem-vercel-e-protecao-da-main.md) e [ADR 0006](0006-deploy-somente-da-main.md). A Vercel continua no ar e continua publicando a `main`.

## Contexto

Mudanças visuais maiores (vídeo de fundo, rolagem suave, animações) precisam ser vistas no celular antes de irem para a produção. Na Vercel só a `main` gera deploy, então não existe um endereço de teste.

## Decisão

- O site também roda na Cloudflare Workers, com o adaptador `@opennextjs/cloudflare`.
- São três Workers, um por ambiente, definidos em `wrangler.json`:

| Branch | Ambiente | Worker |
|---|---|---|
| `develop` | development | `paroquia-santo-antonio-dev` |
| `staging` | staging | `paroquia-santo-antonio-staging` |
| `main` | production | `paroquia-santo-antonio` |

- O caminho de uma mudança é PR para `develop`, depois PR de `develop` para `staging`, depois PR de `staging` para `main`.
- Development e staging nunca são indexados: `robots.txt` com `Disallow: /`, cabeçalho `X-Robots-Tag: noindex, nofollow` e metatag `robots` com `noindex, nofollow`. O que decide é a variável `NEXT_PUBLIC_DEPLOY_ENV`.
- O site é estático, então as páginas pré-renderizadas são lidas dos arquivos estáticos do Worker. Não há KV, R2 nem D1.
- O Worker de produção está só configurado. O deploy dele é manual e fica travado até o mantenedor liberar (variável `PRODUCTION_DEPLOY_ENABLED` no GitHub, `ALLOW_PRODUCTION_DEPLOY` no script local).

## Consequências

- Cada ambiente precisa do seu próprio build, porque as variáveis `NEXT_PUBLIC_*` entram no código na hora do build.
- A otimização de imagens usa o binding `IMAGES` da Cloudflare, que tem cota mensal gratuita de transformações.
- DNS, domínio e a saída da Vercel ficam para uma decisão futura, em outro ADR.
