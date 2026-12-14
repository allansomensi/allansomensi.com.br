export interface FaqItem {
  id: string;
  title: string;
  content: string;
}

export const FAQ: FaqItem[] = [
  {
    id: "agendamento",
    title: "Como funciona o agendamento das aulas?",
    content:
      "Clique em “Agendar aula” para me chamar no WhatsApp e combinamos o melhor dia e horário. Se preferir, é só mandar um e-mail.",
  },
  {
    id: "cancelamento",
    title: "Qual é a política de cancelamento ou remarcação?",
    content:
      "Peço que cancelamentos ou remarcações sejam feitos com, no mínimo, 24 horas de antecedência. Aulas canceladas com menos de 24h de aviso prévio são cobradas normalmente.",
  },
  {
    id: "local",
    title: "Onde as aulas presenciais acontecem?",
    content:
      "As aulas presenciais acontecem a domicílio, na casa do aluno, ou na minha casa, em Bento Gonçalves (RS). As aulas online são realizadas pelo Google Meet.",
  },
  {
    id: "entrega",
    title: "Como recebo os produtos digitais após a compra?",
    content:
      "Assim que o pagamento é confirmado, chega um e-mail com o link para baixar os arquivos. Se não aparecer, dá uma olhada no spam.",
  },
  {
    id: "pagamento",
    title: "Quais formas de pagamento são aceitas?",
    content: "Cartão de crédito e Pix, tanto para as aulas quanto para a loja.",
  },
  {
    id: "formatos",
    title: "Em quais formatos os arquivos da loja são entregues?",
    content:
      "As backing tracks vêm em MP3 ou WAV. As tablaturas vêm em PDF e, na maioria dos casos, também em Guitar Pro (.gpx ou .gp5). Cada produto informa os formatos na descrição.",
  },
];
