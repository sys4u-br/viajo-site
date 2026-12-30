import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Padrões de segurança infantil',
  alternates: { canonical: '/seguranca-infantil' },
  description: 'Padrões de segurança infantil do Viajô para prevenção e resposta a abuso e exploração sexual infantil.',
};

export default function SegurancaInfantil() {
  return (
    <main className="legal wrap">
      <a className="back" href="/">← Voltar ao Viajô</a>
      <p className="kicker"><span /> Documento oficial</p>
      <h1>Padrões de segurança infantil</h1>
      <p className="lead">O Viajô mantém tolerância zero a abuso e exploração sexual infantil (CSAE), incluindo material de abuso sexual infantil (CSAM), em qualquer conteúdo ou interação relacionada ao serviço.</p>
      <p className="legal-note"><strong>Última atualização:</strong> 30 de dezembro de 2026.</p>

      <h2>1. Escopo e compromisso</h2>
      <p>O Viajô é um aplicativo destinado a pessoas com 18 anos ou mais e não é direcionado a crianças. Ainda assim, denúncias relacionadas à segurança infantil são tratadas independentemente da idade da possível vítima.</p>
      <p>É proibido usar o Viajô para abuso ou exploração sexual de menores, aliciamento (grooming), sexualização ou solicitação sexual envolvendo menores, ou para facilitar qualquer forma de violência, exploração ou tráfico.</p>

      <h2>2. Padrões de conteúdo e conduta</h2>
      <p>Não permitimos, solicitamos nem toleramos:</p>
      <ul>
        <li>material sexual envolvendo menores, inclusive CSAM, ou a troca, armazenamento, publicação ou solicitação desse material;</li>
        <li>grooming, aliciamento, manipulação ou tentativa de estabelecer contato sexual com menores;</li>
        <li>solicitação, ameaça, chantagem, exploração ou tráfico de menores para finalidade sexual;</li>
        <li>qualquer conteúdo ou conduta que exponha dados pessoais de uma criança ou adolescente para facilitar abuso, exploração ou contato indevido.</li>
      </ul>
      <p>Esses padrões se aplicam ao conteúdo gerado por usuários e às interações sociais do Viajô, incluindo publicações, fotos, comentários, amizades e follows.</p>

      <h2>3. Como denunciar</h2>
      <p>Envie uma denúncia para <a href="mailto:suporte@somosviajo.com.br">suporte@somosviajo.com.br</a>. Esse é o canal oficial de segurança infantil e denúncias do Viajô.</p>
      <p>Para ajudar na apuração, informe, quando possível, a URL, o perfil ou ID envolvido, o contexto do ocorrido e uma forma de contato. Não é necessário — e você não deve — baixar, reenviar ou anexar material ilegal. Não envie material de abuso sexual infantil por e-mail.</p>
      <p>Não diga que existe um botão ou atalho de denúncia dentro do aplicativo: a existência de um mecanismo acessível dentro do app ainda precisa ser validada separadamente. O canal oficial confirmado nesta página é o e-mail acima.</p>

      <h2>4. Tratamento das denúncias</h2>
      <p>As denúncias são avaliadas de forma restrita. Quando necessário e conforme a apuração, podemos preservar evidências com acesso limitado, restringir ou remover conteúdo e contas e cooperar com autoridades. Havendo suspeita ou obrigação legal, encaminharemos o caso às autoridades competentes.</p>
      <p>Não expomos os dados de denunciantes além do necessário para tratar a ocorrência, cumprir a lei ou proteger pessoas. Consulte também a <a href="/privacidade">Política de Privacidade</a> para informações sobre o tratamento de dados pessoais.</p>

      <h2>5. Ponto de contato</h2>
      <p><strong>Responsável:</strong> Rodrigo Marineli Moreira<br /><strong>Produto:</strong> Viajô<br /><strong>CNPJ:</strong> 22.522.418/0001-00<br /><strong>E-mail de segurança infantil e denúncias:</strong> <a href="mailto:suporte@somosviajo.com.br">suporte@somosviajo.com.br</a></p>

      <h2>6. Emergências</h2>
      <p>Se houver risco imediato ou uma emergência, entre em contato imediatamente com as autoridades locais e os serviços de emergência disponíveis onde você estiver. Não aguarde a resposta deste canal para buscar ajuda urgente.</p>

      <h2>7. Referência oficial</h2>
      <p>Estes padrões consideram a orientação do Google Play sobre <a href="https://support.google.com/googleplay/android-developer/answer/14747720?hl=pt-BR" target="_blank" rel="noreferrer">Child Safety Standards / CSAE</a>, incluindo a publicação de padrões contra abuso e exploração sexual infantil, o tratamento de CSAM, o cumprimento das leis de segurança infantil, o feedback dos usuários e a disponibilização de um ponto de contato de segurança infantil.</p>

      <p className="legal-note"><strong>Limitação documentada:</strong> esta página registra o canal oficial por e-mail confirmado para o Viajô. A exigência do Google Play de um mecanismo de feedback acessível dentro do aplicativo deve ser validada separadamente; esta página não afirma que esse mecanismo já exista no app.</p>
    </main>
  );
}
