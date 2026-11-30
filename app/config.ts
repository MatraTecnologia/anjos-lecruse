// Ajuste aqui os dados da campanha — tudo na página lê deste arquivo.

/** Número do WhatsApp da loja, só dígitos com DDI + DDD (ex.: "5511999999999"). */
export const WHATSAPP_NUMERO = "";

/** Mensagem que já vem escrita quando o cliente abre o WhatsApp. */
export const WHATSAPP_MENSAGEM =
  "Olá! Vi a parceria Anjos & Le Creuset e quero saber mais sobre a promoção da caneca.";

/** Desconto máximo exibido na página ("Até X% OFF"). */
export const DESCONTO_MAXIMO = 40;

/** Data final da promoção, como aparece no regulamento. */
export const VALIDADE = "31/12/2026";

export function linkWhatsApp() {
  const texto = encodeURIComponent(WHATSAPP_MENSAGEM);
  return WHATSAPP_NUMERO
    ? `https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`
    : `https://wa.me/?text=${texto}`;
}

export type Produto = {
  slug: string;
  tipo: string;
  nome: string;
  medida: string;
};

export const PRODUTOS: Produto[] = [
  { slug: "segretto", tipo: "Colchão", nome: "Segretto", medida: "King" },
  { slug: "positano", tipo: "Colchão", nome: "Positano", medida: "King" },
  { slug: "genialle", tipo: "Colchão", nome: "Genialle", medida: "Queen" },
  { slug: "suavitta", tipo: "Colchão", nome: "Suavitta", medida: "Queen" },
  { slug: "lopera", tipo: "Sofá", nome: "Lopera", medida: "244 cm" },
  { slug: "marsala", tipo: "Sofá", nome: "Marsala", medida: "252 cm" },
  { slug: "milano", tipo: "Sofá", nome: "Milano", medida: "220 cm" },
  { slug: "petri", tipo: "Sofá", nome: "Petri", medida: "220 cm" },
  { slug: "lungo", tipo: "Sofá cama", nome: "Lungo", medida: "150 cm" },
];
