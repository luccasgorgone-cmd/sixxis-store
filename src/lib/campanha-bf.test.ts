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

  it('está DESLIGADO (02/12/2026): cupom removido, banner fora do header em qualquer data', () => {
    // ordem do Luccas: remover o cupom e tudo de Black Friday → ativa=false.
    expect(CAMPANHA_CUPOM_BF.ativa).toBe(false)
    expect(campanhaCupomAtiva()).toBe(false)
    expect(campanhaCupomAtiva(new Date('2026-11-27T12:00:00-03:00'))).toBe(false)
    expect(campanhaCupomAtiva(new Date('2026-12-01T00:00:01-03:00'))).toBe(false)
    expect(campanhaCupomAtiva(new Date('2027-06-01T00:00:00-03:00'))).toBe(false)
  })
})
