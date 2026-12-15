import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  alternates: { canonical: '/privacidade' },
};

export default function Privacidade() {
  return (
    <main className="legal wrap">
      <a className="back" href="/">← Voltar ao Viajô</a>
      <p className="kicker"><span /> Documento oficial</p>
      <h1>Política de Privacidade</h1>
      <p className="lead">Esta Política explica como o Viajô trata dados pessoais no site <a href="https://somosviajo.com.br">somosviajo.com.br</a> e no aplicativo Viajô, de acordo com as informações atualmente confirmadas sobre o produto.</p>

      <h2>1. Quem somos</h2>
      <p>O Viajô é controlado por <strong>Rodrigo Marineli Moreira</strong>, CNPJ <strong>22.522.418/0001-00</strong>, com endereço na Rua Victor Hugo da Cunha Campos, 42, Ribeirão Preto/SP, CEP 14021-619. Para dúvidas, solicitações e assuntos de privacidade, fale conosco pelo e-mail <a href="mailto:suporte@somosviajo.com.br">suporte@somosviajo.com.br</a>.</p>

      <h2>2. Site e aplicativo</h2>
      <p>O site público atualmente é uma landing page informativa. No repositório auditado, ele não possui cadastro, login, formulário de contato, transação ou analytics/cookies implementados. Links de lojas podem permanecer como chamadas informativas enquanto as URLs oficiais não estiverem publicadas.</p>
      <p>O aplicativo Viajô possui recursos de conta, descoberta de destinos, registro de experiências, recursos sociais e planejamento de viagens. Esta Política descreve as categorias de dados que esses recursos podem tratar; a disponibilidade de cada integração ou funcionalidade pode variar por versão e configuração.</p>

      <h2>3. Dados que podem ser tratados no aplicativo</h2>
      <p>Conforme o recurso utilizado, podemos tratar:</p>
      <ul>
        <li><strong>Conta e acesso:</strong> nome, e-mail, telefone, senha armazenada em formato de hash, aceite dos termos e identificadores de login por Google ou Apple, quando essa opção for habilitada.</li>
        <li><strong>Perfil:</strong> username, biografia, gênero, data de nascimento, localização textual, interesses, visibilidade e preferências de notificações.</li>
        <li><strong>Viagens e experiências:</strong> município e código IBGE, datas, notas, avaliações, hotel e interesses associados a visitas ou check-ins.</li>
        <li><strong>Conteúdo social:</strong> destinos salvos, recomendações, progresso, conquistas, amizades, follows, publicações, curtidas, comentários e inspirações.</li>
        <li><strong>Fotos:</strong> imagens de perfil ou de visitas, legenda, visibilidade, status, tipo MIME, tamanho, data e chave interna de armazenamento. O envio pode usar câmera ou biblioteca do dispositivo e URL assinada para armazenamento compatível com S3.</li>
        <li><strong>Notificações:</strong> notificações registradas no aplicativo e, quando habilitado e autorizado no dispositivo, token e eventos necessários para push Expo.</li>
        <li><strong>Recuperação de acesso:</strong> código enviado por serviço de e-mail (SMTP) para confirmar a recuperação de senha, quando solicitado.</li>
        <li><strong>Planejamento financeiro:</strong> nome da viagem, moeda, orçamento, despesas, descrição, valor, categoria e data.</li>
      </ul>
      <p>Não é necessário enviar documento de identificação para os recursos descritos nesta Política.</p>

      <h2>4. Finalidades e fontes</h2>
      <p>Os dados podem ser usados para criar e proteger a conta, autenticar o acesso, permitir o funcionamento dos recursos escolhidos, registrar visitas e preferências, exibir conteúdo conforme a visibilidade definida, viabilizar interações sociais, enviar notificações solicitadas, recuperar a conta, organizar o orçamento de viagens, prevenir fraude e manter a segurança e a operação do serviço.</p>
      <p>Os dados vêm de você, do uso do aplicativo e do dispositivo, ou de provedores de login e serviços técnicos quando você escolhe ou aciona esses recursos. O tratamento poderá se apoiar em diferentes hipóteses legais previstas na LGPD conforme a finalidade, como execução de contrato, cumprimento de obrigação legal, exercício regular de direitos, legítimo interesse ou consentimento quando aplicável. A matriz jurídica será atualizada e informada quando necessário, sem presumir uma base única para todas as operações.</p>

      <h2>5. Compartilhamentos e provedores</h2>
      <p>Podemos compartilhar apenas o necessário para a finalidade correspondente com prestadores e provedores técnicos, quando habilitados: Google ou Apple para autenticação escolhida; Expo para notificações push; armazenamento compatível com S3 para fotos; SMTP para recuperação de senha; e lojas de aplicativos para distribuição e recursos necessários da loja. O Viajô também poderá compartilhar dados quando exigido por lei, ordem de autoridade competente ou para proteger direitos, segurança e funcionamento do serviço.</p>
      <p>O repositório auditado não comprova quais integrações estão habilitadas em produção, quais provedores são utilizados em cada ambiente, onde estão localizados, nem a existência de analytics ou cookies no futuro. Não afirmamos transferências internacionais específicas; quando houver transferência internacional ou fornecedor localizado fora do Brasil, serão observados os requisitos aplicáveis da LGPD e fornecidas as informações cabíveis.</p>

      <h2>6. Visibilidade, conteúdo e segurança</h2>
      <p>Alguns dados e conteúdos podem ser compartilhados com outros usuários conforme as configurações de visibilidade e a natureza dos recursos sociais. Você deve evitar publicar informações de terceiros sem autorização e revisar as opções de privacidade antes de compartilhar.</p>
      <p>Adotamos medidas técnicas e administrativas compatíveis com a operação, incluindo senha em hash, autenticação por provedores e URLs assinadas para upload quando esses recursos estão habilitados. Nenhuma transmissão ou armazenamento é absolutamente imune a riscos. A auditoria que fundamenta este documento foi estática e local; não comprova controles de produção, localização de backups, analytics/cookies ou SLA de exclusão externa.</p>

      <h2>7. Retenção e exclusão da conta</h2>
      <p>Reteremos dados pelo tempo necessário às finalidades informadas, à manutenção da conta e dos registros, ao cumprimento de obrigações legais e ao exercício regular de direitos. Prazos podem variar por categoria e exigência. Backups e cópias técnicas podem permanecer por seus ciclos de segurança, com acesso restrito, sem que isso signifique uso contínuo para novas finalidades.</p>
      <p>Uma conta autenticada pode solicitar exclusão pelo recurso disponível no aplicativo, que utiliza a operação <code>DELETE /me/account</code>. O fluxo tenta apagar dados relacionais, usuário, fotos, tokens e objetos externos relacionados. A auditoria não comprova o resultado de cada integração ou backup em produção; por isso, após solicitar a exclusão, você pode escrever para <a href="mailto:suporte@somosviajo.com.br">suporte@somosviajo.com.br</a> para acompanhamento e esclarecimentos. Alguns registros podem ser mantidos quando houver obrigação legal ou necessidade de defesa de direitos.</p>

      <h2>8. Seus direitos</h2>
      <p>Nos termos da LGPD e conforme aplicável, você pode solicitar confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade, portabilidade, informação sobre compartilhamentos, revisão de decisões automatizadas quando cabível, revogação do consentimento e oposição nos casos previstos em lei. Também pode peticionar à Autoridade Nacional de Proteção de Dados.</p>
      <p>Envie seu pedido para <a href="mailto:suporte@somosviajo.com.br">suporte@somosviajo.com.br</a>, informando o assunto e dados suficientes para localizarmos a solicitação. Poderemos pedir confirmação de identidade e responder dentro dos prazos legais aplicáveis. O atendimento não exige o envio de documento de identificação.</p>

      <h2>9. Menores de idade</h2>
      <p>O Viajô é destinado a pessoas com 18 anos ou mais e não é direcionado a menores. Se você entender que um menor forneceu dados pessoais, entre em contato pelo canal oficial para avaliarmos a situação e adotarmos as medidas cabíveis.</p>

      <h2>10. Alterações</h2>
      <p>Esta Política pode ser atualizada para refletir mudanças no site, aplicativo, integrações, requisitos legais ou práticas de segurança. Publicaremos a versão vigente nesta página e, quando a alteração for relevante, poderemos comunicar os usuários pelos canais disponíveis.</p>

      <p className="legal-note"><strong>Versão/data de vigência:</strong> 15 de dezembro de 2026. Este documento reflete a versão atual do site e as funcionalidades do aplicativo confirmadas na auditoria disponível; integrações, retenção de backups e configurações de produção podem exigir atualização desta Política.</p>
    </main>
  );
}
