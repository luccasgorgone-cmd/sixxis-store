import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

// Contador leve para o badge de atenção (menu lateral): solicitações de
// parceria ainda com status "novo" = aguardando triagem. O badge some
// quando o admin muda o status (em análise / aprovado / recusado).
export async function GET(request: NextRequest) {
  const unauthorized = await requireAdmin(request)
  if (unauthorized) return unauthorized

  const novos = await prisma.solicitacaoParceiro.count({
    where: { status: 'novo' },
  })

  return NextResponse.json(
    { novos },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
