import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import AvisoUltimasUnidades, { EXIBIR_CONTAGEM_LOTE_BF } from './AvisoUltimasUnidades'

describe('AvisoUltimasUnidades', () => {
  // Wind-down da Black Friday (28/11/2026, ordem do Luccas): a "contagem de
  // produto" do lote promocional está DESLIGADA (EXIBIR_CONTAGEM_LOTE_BF=false).
  // O componente não renderiza nada, mesmo com saldo cheio. O cupom
  // BLACKFRIDAY10 e a promo de 2ª unidade seguem ativos por gates próprios.
  it('está desligado no wind-down da BF', () => {
    expect(EXIBIR_CONTAGEM_LOTE_BF).toBe(false)
  })

  it('não renderiza a contagem quando desligado, mesmo com saldo cheio', () => {
    expect(renderToStaticMarkup(
      <AvisoUltimasUnidades saldo={{ loteInicial: 12, restantes: 12 }} modo="card" />,
    )).toBe('')
  })

  it('não renderiza a contagem por cor quando desligado', () => {
    expect(renderToStaticMarkup(
      <AvisoUltimasUnidades
        saldo={{ loteInicial: 24, restantes: 24 }}
        modo="card"
        variacoes={[
          { nome: 'Preta', estoquePromocional: { loteInicial: 14, restantes: 14 } },
          { nome: 'Branca', estoquePromocional: { loteInicial: 10, restantes: 10 } },
        ]}
      />,
    )).toBe('')
  })

  it('não renderiza alerta quando o lote acabou', () => {
    expect(renderToStaticMarkup(
      <AvisoUltimasUnidades saldo={{ loteInicial: 10, restantes: 0 }} />,
    )).toBe('')
  })
})
