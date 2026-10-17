import { redirect } from 'next/navigation';
import { checkViewer } from '@amberflow/core/auth/guards';
import { LogoutButton } from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

const MODULE_CARDS = [
  { title: 'Leads Inbox', phase: 'Phase 3', detail: 'Google Sheets sync, filters, notes, 24h SLA.' },
  { title: 'Proposals', phase: 'Phase 4', detail: 'Builder → PDF → send → accept/decline loop.' },
  { title: 'Documents', phase: 'Phase 5', detail: 'Template studio + all 8 document types.' },
  { title: 'Onboarding & E-sign', phase: 'Phase 6', detail: 'Client form → agreement → kickoff.' },
  { title: 'Tasks & Team', phase: 'Phase 7', detail: 'Assign work, track progress, time logs.' },
  { title: 'Invoices', phase: 'Phase 8', detail: 'Numbering, payment tracking, pricing chart.' },
];

export default async function AdminHome() {
  const guard = await checkViewer();
  if (!guard.ok) redirect('/portal/login?next=/admin');
  const { viewer } = guard;

  // Employees never see the admin surface.
  if (viewer.role !== 'admin') redirect('/work');
  if (viewer.mustResetPassword) redirect('/portal/login');

  return (
    <main className="min-h-screen">
      <header className="border-b border-[#24262d]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fafafa] font-mono text-xs font-semibold text-[#09090b]">
              AF
            </div>
            <div>
              <p className="text-sm font-medium text-[#fafafa]">{viewer.name}</p>
              <p className="metadata-sublabel">Admin workspace</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://amberflow.space"
              className="text-xs text-[#71717a] transition-colors hover:text-[#fafafa]"
            >
              amberflow.space ↗
            </a>
            <LogoutButton />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <p className="metadata-label mb-3">Control Room</p>
        <h1 className="heading-2 mb-4">Welcome back, {viewer.name.split(' ')[0]}</h1>
        <p className="body-sm mb-12 max-w-xl">
          Phase 2 foundation is live: three roles, instant locking, and routing between the client
          site and this portal. The modules below come online in the next build phases.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULE_CARDS.map((card) => (
            <div key={card.title} className="rounded-2xl border border-[#24262d] bg-[#0d0e12] p-5">
              <p className="metadata-sublabel mb-2 text-[#52525b]">{card.phase}</p>
              <h2 className="mb-1.5 text-sm font-medium text-[#fafafa]">{card.title}</h2>
              <p className="text-xs leading-relaxed text-[#71717a]">{card.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
