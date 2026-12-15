# HANDOFF — Viajô site

## Sessão atual
- Inicializada a primeira landing page pública em Next.js + TypeScript, na branch `dev`.
- Criadas seções de hero, proposta, benefícios, como funciona, preview visual do app, CTA de download, FAQ e footer.
- Adicionadas páginas `/privacidade` e `/termos` com conteúdo provisório identificado.
- Reutilizados somente tokens e assets de branding disponíveis em `/Users/irene/projects/porai`.
- Adicionados metadata/Open Graph, favicon, `robots.txt` e sitemap.
- Canonicals foram gerados para `/`, `/privacidade` e `/termos`; o `robots.txt` agora permite as páginas legais listadas no sitemap.
- Adicionado fallback `favicon.ico` mantendo o `favicon.svg`, e imagens de branding migradas para `next/image` sem alterar suas dimensões visuais.

## Decisões
- CSS global foi usado no lugar de Tailwind para manter a inicialização simples e reduzir dependências.
- CTAs de loja apontam para `#download`; não foram simulados links reais.
- O domínio `https://viajo.app` em metadata/canonicals/sitemap é placeholder e precisa ser substituído pelo domínio confirmado antes do lançamento.
- Não foram criados backend, login, formulário, analytics ou integração API.

## Pendências
- Confirmar domínio público, URLs da App Store/Google Play e textos jurídicos definitivos.
- Validar conteúdo e identidade visual com produto/design.
- Substituir placeholders e revisar SEO social antes do lançamento.
