import { describe, expect, it } from 'vitest'
import { CAMPANHA_CUPOM_BF, campanhaCupomAtiva } from './campanha-bf'

describe('comunicação do cupom 10% (BLACKFRIDAY10)', () => {
  it('expõe código, percentual e elegibilidade sem referência à promo da 2ª unidade', () => {
    expect(CAMPANHA_CUPOM_BF.codigo).toBe('BLACKFRIDAY10')
    expect(CAMPANHA_CUPOM_BF.percentual).toBe(10)
    expect(CAMPANHA_CUPOM_BF.detalhesHeader).toBe('em 1 produto elegível')
    expect(CAMPANHA_CUPOM_BF.textoHeaderMobile).toBe('1 item elegível')
    // de-branding: a copy do header não cita "Black Friday", "2ª unidade" nem "50%"
    expect(CAMPANHA_CUPOM_BF.detalhesHeader).not.toMatch(/black ?friday|2ª unidade|50%/i)
    expect(CAMPANHA_CUPOM_BF.textoHeaderMobile).not.toMatch(/black ?friday|2ª un|50%/i)
  })

  it('fica ativo de forma independente da promo da 2ª unidade e de qualquer janela de data', () => {
    expect(campanhaCupomAtiva()).toBe(true)
    // antes, durante e depois da antiga janela BF → sempre ativo (evergreen)
    expect(campanhaCupomAtiva(new Date('2026-11-27T12:00:00-03:00'))).toBe(true)
    expect(campanhaCupomAtiva(new Date('2026-12-01T00:00:01-03:00'))).toBe(true)
    expect(campanhaCupomAtiva(new Date('2027-06-01T00:00:00-03:00'))).toBe(true)
  })
})
