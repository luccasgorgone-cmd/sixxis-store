// ─── Comunicação do cupom 10% (BLACKFRIDAY10) ────────────────────────────────
// Benefício evergreen, INDEPENDENTE da promo da 2ª unidade (desligada em
// 30/11/2026, ordem do Luccas: "tirar a promoção, deixar só os 10% do cupom").
// A validação autoritativa do cupom vive em lib/cupom.ts (DB-driven); aqui mora
// só a comunicação do header (código, % e elegibilidade) e o flag que liga/
// desliga o anúncio na barra superior. Sem janela de data e sem branding BF.

export const CAMPANHA_CUPOM_BF = {
  codigo: 'BLACKFRIDAY10',
  percentual: 10,
  /** Liga/desliga o anúncio do cupom no header (independente da promo/janela). */
  ativa: false, // ← DESLIGADO (02/12/2026, ordem do Luccas: "remover o cupom e tudo de Black Friday"). Banner do BLACKFRIDAY10 sai do header; o cupom foi inativado no banco (Cupom.ativo=false).
  textoCurto: '10% OFF · BLACKFRIDAY10',
  detalhesHeader: 'em 1 produto elegível',
  textoHeaderMobile: '1 item elegível',
} as const

/**
 * O cupom fica anunciado enquanto `ativa` for true — sem depender da promo da 2ª
 * unidade nem de janela de data (evergreen). O parâmetro `agora` é aceito só por
 * compatibilidade de assinatura com os chamadores.
 */
export function campanhaCupomAtiva(_agora: Date = new Date()): boolean {
  return CAMPANHA_CUPOM_BF.ativa
}
