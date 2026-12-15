# HANDOFF — Viajô site

## Sessão atual
- Inicializada a primeira landing page pública em Next.js + TypeScript, na branch `dev`.
- Criadas seções de hero, proposta, benefícios, como funciona, preview visual do app, CTA de download, FAQ e footer.
- Substituídas as páginas `/privacidade` e `/termos` por documentos oficiais em pt-BR, com versão/data de vigência de 15 de dezembro de 2026.
- Reutilizados somente tokens e assets de branding disponíveis em `/Users/irene/projects/porai`.
- Adicionados metadata/Open Graph, favicon, `robots.txt` e sitemap.
- Canonicals foram gerados para `/`, `/privacidade` e `/termos`; o `robots.txt` agora permite as páginas legais listadas no sitemap.
- Adicionado fallback `favicon.ico` mantendo o `favicon.svg`, e imagens de branding migradas para `next/image` sem alterar suas dimensões visuais.

## Decisões
- CSS global foi usado no lugar de Tailwind para manter a inicialização simples e reduzir dependências.
- CTAs de loja apontam para `#download`; não foram simulados links reais.
- O domínio público confirmado para metadata/canonicals/sitemap/robots é `https://somosviajo.com.br`.
- Não foram criados backend, login, formulário, analytics ou integração API.

## Pendências
- Confirmar URLs da App Store/Google Play quando forem publicadas.
- Validar conteúdo e identidade visual com produto/design.
- Substituir placeholders e revisar SEO social antes do lançamento.

## Base e limites dos documentos legais
- A Política e os Termos usam os dados oficiais fornecidos: Rodrigo Marineli Moreira, CNPJ 22.522.418/0001-00, endereço em Ribeirão Preto/SP e suporte@somosviajo.com.br.
- A redação foi baseada na auditoria estática/local do código do app/API e separa o site atual, sem cadastro, formulário, analytics ou transação no repositório, do aplicativo.
- Foram descritos com linguagem condicional os recursos e provedores confirmados no código: Google, Apple, Expo, armazenamento compatível com S3, SMTP e lojas quando aplicável.
- A auditoria não comprova integrações habilitadas em produção, localização dos provedores, retenção de backups, analytics/cookies, transferências internacionais ou SLA de exclusão externa; os documentos não afirmam esses fatos.
- Revisão jurídica especializada continua recomendada antes de tratar os documentos como conclusão jurídica definitiva.
- O QA encontrou duas ocorrências literais de “CPF” na Política; ambas foram reformuladas como “documento de identificação”, sem alterar o CNPJ oficial.
- Retenção, bases legais e fornecedores continuam sujeitos à revisão jurídica especializada antes do lançamento.
