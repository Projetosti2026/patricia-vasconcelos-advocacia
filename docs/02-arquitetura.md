# 02 — Arquitetura e páginas

## Direção técnica

Site institucional responsivo em Next.js com App Router, TypeScript e Tailwind CSS 4. Conteúdo inicialmente estático no projeto, sem painel administrativo, banco de dados ou Supabase. Publicação futura no GitHub/Vercel existentes.

## Mapa de páginas e seções

1. **Página inicial** — cabeçalho com logo de símbolo feminino, navegação, botão WhatsApp; apresentação principal com foto original ao lado do texto, título “ADVOCACIA ESTRATÉGICA”, frase “Atuação em todo o Brasil.” e botão WhatsApp; texto institucional; resumo das áreas; trecho Sobre; contatos oficiais; aviso de segurança; rodapé com logo somente com nome.
2. **Sobre a Dra. Patricia** — fotografia profissional original, biografia fornecida, formação informada e destaques da trajetória em TJDFT, CADE e AGU/STF, sujeitos à aprovação final.
3. **Áreas de atuação** — visão geral com Direito Previdenciário, Direito Civil e fraudes bancárias; a página inicial deve manter os serviços resumidos.
4. **Direito Previdenciário** — página própria com serviços agrupados pelas categorias definidas no documento de conteúdo.
5. **Direito Civil** — página/seção própria; serviços específicos pendentes de informação.
6. **Fraudes bancárias** — página/seção própria; serviços específicos pendentes. A qualificação da atuação fornecida pelo cliente requer revisão da forma de divulgação antes da publicação.
7. **Depoimentos** — seção planejada, sem conteúdo até recebimento de textos e autorizações.
8. **Contato** — telefone/WhatsApp, e-mail, Instagram e botão que abre conversa diretamente no número confirmado.
9. **Aviso de segurança e canais oficiais** — aviso próximo aos contatos, reproduzido em [Conteúdo institucional](04-conteudo-institucional.md).

## Organização da área previdenciária

Agrupar em página própria: aposentadorias e planejamento; regras de transição; benefícios por incapacidade; BPC/LOAS; pensões e outros benefícios; atuação administrativa e judicial contra o INSS. A relação detalhada e fornecida pela cliente encontra-se em [Conteúdo institucional](04-conteudo-institucional.md).

## Ativos visuais

- Cabeçalho: `public/assets/logo-patricia-cabecalho-original.png`.
- Rodapé: `public/assets/logo-patricia-rodape-original.png`.
- Apresentação principal e Sobre: `public/assets/foto-dra-patricia-original.jpeg`.

Usar exclusivamente estes arquivos oficiais. Preservar as fontes; apenas dimensões, posição e enquadramento na apresentação poderão ser ajustados.

## Referência de experiência

https://alvesrodriguesadv.com.br/ pode orientar estrutura, organização, navegação e experiência visual. Não copiar textos, identidade visual ou elementos exclusivos; não atribuir à Dra. Patricia a localização do escritório de referência.

## Itens a definir na implementação

Rotas finais, componentes reutilizáveis, comportamento de navegação em telas menores, valores da paleta e regras de contraste, metadados e estratégia de renderização. Esta arquitetura não representa aplicação implementada.
