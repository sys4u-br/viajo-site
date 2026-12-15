import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  alternates: { canonical: '/termos' },
};

export default function Termos() {
  return (
    <main className="legal wrap">
      <a className="back" href="/">← Voltar ao Viajô</a>
      <p className="kicker"><span /> Documento oficial</p>
      <h1>Termos de Uso</h1>
      <p className="lead">Estes Termos regulam o acesso ao site <a href="https://somosviajo.com.br">somosviajo.com.br</a> e o uso do aplicativo Viajô. Ao usar o aplicativo ou o site, você declara que leu e aceita estes Termos.</p>

      <h2>1. Quem oferece o Viajô</h2>
      <p>O Viajô é controlado por <strong>Rodrigo Marineli Moreira</strong>, CNPJ <strong>22.522.418/0001-00</strong>, com endereço na Rua Victor Hugo da Cunha Campos, 42, Ribeirão Preto/SP, CEP 14021-619. O canal oficial para suporte e dúvidas é <a href="mailto:suporte@somosviajo.com.br">suporte@somosviajo.com.br</a>.</p>

      <h2>2. Site e aplicativo</h2>
      <p>O site é uma página pública de apresentação do Viajô. Na versão atual, não há cadastro, login, formulário, transação ou analytics implementados no site. O aplicativo oferece, conforme a versão e as configurações disponíveis, recursos para descobrir lugares, registrar visitas e experiências, organizar viagens, interagir com outros usuários e acompanhar progresso.</p>
      <p>Os Termos não garantem que toda funcionalidade, integração, conteúdo, cidade, recomendação ou recurso estará disponível para todas as pessoas, regiões, dispositivos ou versões.</p>

      <h2>3. Aceitação e idade mínima</h2>
      <p>Você deve ter 18 anos ou mais para criar ou usar uma conta. O Viajô não é direcionado a menores. Se você não concordar com estes Termos, não use o aplicativo ou os recursos que dependam de aceite.</p>

      <h2>4. Conta e credenciais</h2>
      <p>O cadastro pode usar e-mail e senha ou login por Google e Apple, quando essas opções estiverem habilitadas. Você deve fornecer informações verdadeiras, manter seus dados atualizados, proteger suas credenciais e avisar imediatamente pelo canal de suporte sobre uso não autorizado. Você é responsável pelas atividades realizadas com sua conta, salvo quando comprovada falha atribuível ao Viajô.</p>
      <p>Não compartilhe senha, códigos de recuperação ou tokens. Podemos solicitar confirmação adicional para proteger a conta e podemos limitar o acesso quando houver indícios de fraude, comprometimento ou violação destes Termos.</p>

      <h2>5. Uso aceitável</h2>
      <p>Você deve usar o Viajô de forma lícita, respeitosa e compatível com sua finalidade. É proibido:</p>
      <ul>
        <li>violar leis, direitos de terceiros, privacidade ou propriedade intelectual;</li>
        <li>publicar conteúdo falso, fraudulento, discriminatório, ameaçador, abusivo, ilegal ou que exponha dados de terceiros sem autorização;</li>
        <li>assediar, perseguir, manipular, impersonar ou tentar obter credenciais de outras pessoas;</li>
        <li>introduzir código malicioso, explorar vulnerabilidades, sobrecarregar o serviço ou acessar áreas e dados sem autorização;</li>
        <li>usar automação, raspagem ou qualquer meio para copiar, revender ou explorar o serviço sem autorização escrita;</li>
        <li>usar o Viajô para criar risco à segurança de pessoas, lugares ou comunidades.</li>
      </ul>

      <h2>6. Conteúdo do usuário e visibilidade</h2>
      <p>Você mantém os direitos sobre as fotos, textos, avaliações, comentários e demais conteúdos que publicar, desde que tenha autorização para utilizá-los. Ao publicar conteúdo, concede ao Viajô uma licença não exclusiva, mundial, gratuita e limitada ao tempo de disponibilidade do conteúdo para hospedar, armazenar, reproduzir, adaptar tecnicamente, exibir e distribuir esse conteúdo dentro dos recursos do serviço, conforme a visibilidade escolhida e para operar, divulgar e melhorar o Viajô. A licença termina quando o conteúdo é removido, ressalvadas cópias técnicas, backups, registros legais e conteúdos que já tenham sido compartilhados por outros usuários.
      </p>
      <p>Você é responsável pelo conteúdo que publica e não deve incluir dados pessoais sensíveis ou informações de terceiros sem base legítima. Recursos sociais como publicações, curtidas, comentários, amizades e follows podem tornar o conteúdo visível a outras pessoas conforme suas configurações. Podemos remover, restringir ou preservar conteúdo quando necessário para cumprir a lei, proteger usuários, investigar abuso ou aplicar estes Termos.</p>

      <h2>7. Propriedade intelectual</h2>
      <p>O nome Viajô, sua identidade visual, software, textos próprios, interfaces, marcas, gráficos e demais elementos do serviço pertencem ao Viajô ou a seus licenciadores e são protegidos pela legislação aplicável. Estes Termos concedem apenas uma autorização pessoal, limitada, revogável e não transferível para usar o serviço conforme sua finalidade. Não é permitido copiar, modificar, distribuir, vender, realizar engenharia reversa ou criar obras derivadas dos elementos do Viajô, exceto quando a lei autorizar ou houver autorização expressa.</p>

      <h2>8. Lugares, recomendações e conteúdo de terceiros</h2>
      <p>Informações sobre municípios, destinos, hotéis, interesses, recomendações e experiências podem vir de usuários, fontes de terceiros ou integrações que variam conforme a versão. Elas são apresentadas para apoiar a descoberta e não constituem garantia de qualidade, segurança, disponibilidade, preço, funcionamento ou adequação de um lugar ou serviço. Confirme informações importantes diretamente com o estabelecimento ou fonte responsável antes de viajar.</p>
      <p>O Viajô não é responsável por atos, ofertas, serviços, links ou conteúdos de terceiros, sem prejuízo dos direitos que a lei assegure ao usuário.</p>

      <h2>9. Disponibilidade, mudanças e ausência de cobrança</h2>
      <p>Faremos esforços razoáveis para manter o serviço disponível e seguro, mas podem ocorrer interrupções, manutenção, atualizações, falhas de rede, indisponibilidade de provedores ou eventos fora do nosso controle. Podemos alterar, suspender ou encerrar recursos, desde que respeitados os direitos aplicáveis e, quando necessário, comunicações razoáveis.</p>
      <p>Não há cobrança, compra ou transação do usuário comprovadamente implementada no site atual. Se algum recurso pago ou cobrança for disponibilizado no futuro, suas condições, preço, forma de contratação, cancelamento e informações obrigatórias serão apresentados antes da contratação e poderão exigir atualização destes Termos.</p>

      <h2>10. Suspensão e encerramento</h2>
      <p>Você pode deixar de usar o serviço e solicitar a exclusão da conta pelo recurso autenticado disponível no aplicativo ou pelo suporte. Poderemos suspender ou encerrar uma conta, limitar conteúdo ou bloquear acesso quando necessário para cumprir lei, proteger pessoas e sistemas, investigar fraude ou aplicar estes Termos, levando em conta a gravidade e os direitos de defesa cabíveis. A Política de Privacidade explica o tratamento e a retenção de dados após o encerramento.</p>

      <h2>11. Privacidade</h2>
      <p>O tratamento de dados pessoais é descrito na <a href="/privacidade">Política de Privacidade do Viajô</a>. Ao usar recursos que dependem de dados, você reconhece que a Política vigente integra estes Termos.</p>

      <h2>12. Responsabilidade</h2>
      <p>O Viajô não garante que o serviço será ininterrupto, livre de erros ou adequado a uma finalidade específica. Na extensão permitida pela lei, não somos responsáveis por danos decorrentes de uso indevido, decisões tomadas exclusivamente com base em recomendações ou conteúdo de terceiros, indisponibilidade de serviços externos, falhas de dispositivo ou rede, ou conteúdo publicado por usuários.</p>
      <p>Nada nestes Termos exclui ou limita direitos assegurados por normas de proteção ao consumidor, responsabilidade civil ou outras normas imperativas aplicáveis, nem responsabilidade que não possa ser excluída por lei. As limitações serão interpretadas somente na medida permitida pela legislação brasileira.</p>

      <h2>13. Suporte, lei e foro</h2>
      <p>Para suporte, dúvidas ou comunicações sobre estes Termos, escreva para <a href="mailto:suporte@somosviajo.com.br">suporte@somosviajo.com.br</a>. Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da comarca de Ribeirão Preto/SP, ressalvada a competência de foro que a legislação de proteção ao consumidor ou outra norma aplicável assegure ao usuário.</p>

      <h2>14. Alterações</h2>
      <p>Podemos atualizar estes Termos para refletir mudanças no serviço, integrações, legislação ou práticas de segurança. A versão vigente estará publicada nesta página. Quando a alteração for relevante, poderemos comunicar os usuários pelos canais disponíveis; o uso continuado após a vigência da nova versão representa aceitação, sem prejuízo dos direitos legais.</p>

      <p className="legal-note"><strong>Versão/data de vigência:</strong> 15 de dezembro de 2026. Estes Termos refletem a versão atual do site e as funcionalidades do aplicativo confirmadas na auditoria disponível.</p>
    </main>
  );
}
