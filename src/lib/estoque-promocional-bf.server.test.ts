import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { groupBy } = vi.hoisted(() => ({ groupBy: vi.fn() }))
vi.mock('@/lib/prisma', () => ({ prisma: { itemPedido: { groupBy } } }))
vi.mock('@/lib/pedido-status', () => ({
  STATUS_PAGO_TODOS: ['pago', 'enviado', 'entregue'],
}))

import { buscarQuantidadesPagasLoteBF } from './estoque-promocional-bf.server'
import { PROMO_BF } from './promo-segunda-unidade'

describe('consulta de unidades pagas do lote BF', () => {
  // A consulta do lote só roda com a promo ligada (OFF em produção desde
  // 30/11/2026). Forçamos ON + janela aberta (fim=null) para o teste provar o
  // formato da query independentemente da data real em que ele roda.
  const PROMO_ORIG = { ativa: PROMO_BF.ativa, fim: PROMO_BF.fim }
  beforeEach(() => {
    groupBy.mockReset()
    PROMO_BF.ativa = true
    PROMO_BF.fim = null
  })
  afterEach(() => {
    PROMO_BF.ativa = PROMO_ORIG.ativa
    PROMO_BF.fim = PROMO_ORIG.fim
  })

  it('consulta só pedidos pagos da campanha e agrupa produto + variação', async () => {
    groupBy.mockResolvedValue([
      { produtoId: 'p1', variacaoId: null, _sum: { quantidade: 3 } },
    ])

    const result = await buscarQuantidadesPagasLoteBF()

    expect(groupBy).toHaveBeenCalledWith(expect.objectContaining({
      by: ['produtoId', 'variacaoId'],
      where: expect.objectContaining({
        produto: { slug: { in: expect.arrayContaining(['sx100-trend', 'spinning-sixxis-life']) } },
        pedido: {
          status: { in: ['pago', 'enviado', 'entregue'] },
          pagoEm: { gte: new Date('2026-11-23T00:00:00-03:00') },
        },
      }),
      _sum: { quantidade: true },
    }))
    expect([...result.values()]).toEqual([3])
  })
})
