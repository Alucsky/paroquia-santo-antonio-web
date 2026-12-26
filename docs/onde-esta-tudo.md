# Onde está tudo

Este documento diz onde ficam o domínio, o DNS, o e-mail, a hospedagem e o código do site da Paróquia Santo Antônio de Pádua, quem tem acesso a cada coisa e como a paróquia recupera o acesso se precisar.

Levantamento feito em 21/12/2026, só com consultas públicas (whois do Registro.br e consultas de DNS). Nada foi alterado. O que não deu para confirmar sem login está marcado como "falta confirmar".

Este repositório é público. Por isso o documento não traz nome de pessoa, CPF, e-mail, telefone, senha nem número de conta.

## Resumo

| O quê | Onde está | Quem controla |
|---|---|---|
| Domínio `paroquiasantoantoniodv.com.br` | Registro.br | A paróquia, pelo CNPJ |
| DNS do domínio | Cloudflare | Falta confirmar qual conta |
| E-mail do domínio | Servidores `correio.biz` | Falta confirmar o fornecedor |
| Site antigo | Mar Virtual | A Mar Virtual |
| Site novo | Cloudflare Workers | Conta pessoal do desenvolvedor do site |
| Cópia do site novo | Vercel | Conta pessoal do desenvolvedor do site |
| Código | GitHub, repositório público | Conta `Alucsky` |

## Domínio

- **Endereço:** `paroquiasantoantoniodv.com.br`
- **Onde está registrado:** Registro.br, o órgão que cuida dos domínios `.br`.
- **Titular:** Paroquia Santo Antonio de Padua, CNPJ 75.661.264/0022-10. O titular é a própria paróquia, e isso é o mais importante: quem é titular consegue recuperar todo o resto.
- **Representante legal e contatos:** o whois mostra um representante legal (pessoa física, ver whois) e um contato administrativo e técnico chamado Zion System. É esse contato que tem o login do domínio no Registro.br.
- **Registrado em:** 03/04/2012.
- **Vence em:** 03/04/2028. Se não for renovado, o domínio sai do ar e pode ser registrado por outra pessoa.
- **Última alteração:** 01/04/2026.
- **Situação:** ativo.
- **Nameservers:** `elliot.ns.cloudflare.com` e `romina.ns.cloudflare.com`.

Para conferir de novo: abra [registro.br/tecnologia/ferramentas/whois](https://registro.br/tecnologia/ferramentas/whois/) e pesquise o domínio.

## DNS

O DNS é a lista que diz para onde o domínio aponta (site, e-mail). Ele está na Cloudflare, nos nameservers `elliot` e `romina`.

**Falta confirmar:** em qual conta da Cloudflare a zona está. Isso só aparece para quem tem login. Não é possível descobrir de fora.

Como descobrir:

1. Perguntar ao contato técnico do domínio (Zion System, no whois). É o caminho mais provável.
2. Perguntar na secretaria quem recebe e-mails da Cloudflare sobre o domínio.
3. Quem tiver login na Cloudflare entra em [dash.cloudflare.com](https://dash.cloudflare.com) e procura o domínio na lista de sites. Os nameservers mostrados lá precisam ser `elliot` e `romina`.

O que o DNS aponta hoje:

| Endereço | Aponta para |
|---|---|
| `paroquiasantoantoniodv.com.br` (sem www) | Servidor `200.71.78.35`. O nome do servidor indica o provedor EAI Telecom |
| `www.paroquiasantoantoniodv.com.br` | Passa pela Cloudflare e mostra o site antigo |

## E-mail do domínio

O domínio tem e-mail configurado. Os registros MX são:

| Prioridade | Servidor |
|---|---|
| 10 | `mx.a.correio.biz` |
| 10 | `mx.b.correio.biz` |
| 20 | `mx.jk.correio.biz` |

**Falta confirmar:** qual empresa fornece esse e-mail e quem paga. Quem usa um e-mail `@paroquiasantoantoniodv.com.br` consegue ver isso na tela de login do webmail ou no boleto.

Dois cuidados:

- Existem dois registros SPF no DNS. O certo é ter um só. Isso pode fazer mensagens da paróquia caírem no spam. Vale pedir a quem cuida do DNS para juntar os dois.
- Qualquer mudança no DNS precisa manter os registros MX. Se eles forem apagados, o e-mail para de chegar.

## Hospedagem

### Site antigo (Mar Virtual)

- Endereço real: `https://paroquias.marvirtual.com.br/santoantoniodv`
- O domínio da paróquia só abre uma moldura que mostra esse endereço.
- É uma plataforma do Grupo Mar Virtual, usada por várias paróquias. O acesso para editar é o login do painel deles.
- **Falta confirmar:** quem na paróquia tem esse login e se há mensalidade.

### Site novo (Cloudflare Workers)

O site novo roda na Cloudflare, na conta pessoal do desenvolvedor do site (o nome dele está no rodapé do site). São três ambientes:

| Ambiente | Nome do Worker | Endereço |
|---|---|---|
| Desenvolvimento | `paroquia-santo-antonio-dev` | https://paroquia-santo-antonio-dev.samuelmolinari8.workers.dev |
| Homologação (staging) | `paroquia-santo-antonio-staging` | https://paroquia-santo-antonio-staging.samuelmolinari8.workers.dev |
| Produção | `paroquia-santo-antonio` | https://paroquia-santo-antonio.samuelmolinari8.workers.dev |

O domínio da paróquia ainda não aponta para o site novo. Enquanto isso, a produção fica fora do Google de propósito. O passo a passo dos ambientes está no [ADR 0008](adr/0008-tres-ambientes-na-cloudflare.md).

Essa conta da Cloudflare não é a mesma do DNS, até que se confirme o contrário.

### Cópia na Vercel

- Endereço: https://paroquia-santo-antonio-web.vercel.app
- Projeto `paroquia-santo-antonio-web`, na conta pessoal do desenvolvedor do site.
- Publica sozinho a cada mudança na branch `main` do repositório.

### Código (GitHub)

- Repositório público: https://github.com/Alucsky/paroquia-santo-antonio-web
- Dono: conta `Alucsky`, do desenvolvedor do site.
- Tudo o que o site mostra (textos, horários, fotos) está nesse repositório. Como ele é público, qualquer pessoa pode baixar uma cópia completa.

## Quem tem acesso e como recuperar

| Item | Quem tem acesso hoje | Como a paróquia recupera |
|---|---|---|
| Domínio (Registro.br) | O contato Zion System | Pedir o login ao contato. Se não for possível, o titular (a paróquia, pelo CNPJ) pede ao Registro.br a troca do contato, com os documentos do CNPJ e do representante legal. O atendimento do Registro.br explica quais documentos enviar. |
| DNS (Cloudflare) | Falta confirmar | Pedir o login a quem criou a conta. Se ninguém tiver, a paróquia cria uma conta nova na Cloudflare, copia os registros atuais (principalmente os MX) e troca os nameservers no Registro.br. Quem controla o Registro.br sempre consegue retomar o DNS. |
| E-mail | Falta confirmar | Falar com o fornecedor do e-mail, com o CNPJ da paróquia em mãos. |
| Site antigo | Mar Virtual e quem tem o login do painel | Falar com a Mar Virtual, com o CNPJ da paróquia em mãos. |
| Site novo (Cloudflare Workers) | O desenvolvedor do site | Pedir a ele. Sem ele, o site pode ser publicado de novo em outra conta a partir do repositório, seguindo o README. |
| Cópia na Vercel | O desenvolvedor do site | O mesmo caminho do item acima. |
| Código (GitHub) | O desenvolvedor do site | O repositório é público. A paróquia pode criar uma conta no GitHub e fazer uma cópia (fork) a qualquer momento. |

## O que vale fazer logo

1. Guardar na secretaria, em papel ou em um cofre de senhas, o login do Registro.br. É a chave de tudo.
2. Anotar na agenda da secretaria a data de vencimento do domínio: 03/04/2028.
3. Descobrir quem tem o login da Cloudflare do DNS e quem fornece o e-mail, e completar este documento.
4. Antes de apontar o domínio para o site novo, copiar os registros de e-mail (MX e SPF) para não derrubar o e-mail da paróquia.
