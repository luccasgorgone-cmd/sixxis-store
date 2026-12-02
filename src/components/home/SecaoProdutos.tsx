'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import CardProduto from '@/components/produto/CardProduto'
import type { Produto } from '@/types'

interface Props {
  titulo: string
  subtitulo?: string
  produtos: Produto[]
  /** 'carrossel': scroll horizontal com setas (quando não cabem no grid). 'grid': grade estática. */
  modo: 'carrossel' | 'grid'
  verTodosHref?: string
}

// Seção de produtos da home (ex.: Climatizadores Comerciais / Residenciais).
// Mesma linguagem visual de "Mais Vendidos": header com h2, cards CardProduto.
// - modo 'grid'      → grade (2 cols mobile, 4 cols desktop) para conjuntos que cabem.
// - modo 'carrossel' → trilho com scroll-snap + setas (desktop mostra 4, rola p/ ver o resto).
export default function SecaoProdutos({ titulo, subtitulo, produtos, modo, verTodosHref }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector('[data-card]') as HTMLElement | null
    const passo = (card?.offsetWidth || 240) + 16 // largura do card + gap-4
    el.scrollBy({ left: dir === 'left' ? -passo : passo, behavior: 'smooth' })
  }

  if (produtos.length === 0) return null
  const isCarrossel = modo === 'carrossel'

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header da seção */}
        <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
          <div className="min-w-0">
            <h2 className="text-[26px] font-extrabold leading-[1.12] text-sx-text sm:text-[32px]">{titulo}</h2>
            {subtitulo && (
              <p className="mt-1 text-sm text-sx-muted sm:text-[15px]">{subtitulo}</p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {verTodosHref && (
              <Link
                href={verTodosHref}
                className="flex items-center gap-1 text-sm font-semibold text-sx-accent-text transition hover:opacity-80"
              >
                Ver todos <ArrowRight size={14} />
              </Link>
            )}
            {isCarrossel && (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scroll('left')}
                  aria-label="Anterior"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-sx-line bg-sx-surface text-sx-muted transition hover:border-sx-accent hover:text-sx-accent-text"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll('right')}
                  aria-label="Próximo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-sx-line bg-sx-surface text-sx-muted transition hover:border-sx-accent hover:text-sx-accent-text"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {isCarrossel ? (
          <div
            ref={scrollerRef}
            className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1"
          >
            {produtos.map((produto) => (
              <div
                key={produto.id}
                data-card
                className="w-[46%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
              >
                <CardProduto produto={produto} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {produtos.map((produto) => (
              <CardProduto key={produto.id} produto={produto} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
