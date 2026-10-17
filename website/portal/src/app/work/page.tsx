import { redirect } from 'next/navigation';
import { checkViewer } from '@amberflow/core/auth/guards';
import { LogoutButton } from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

export default async function WorkHome() {
  const guard = await checkViewer();
  if (!guard.ok) redirect('/portal/login?next=/work');
  const { viewer } = guard;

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
              <p className="metadata-sublabel">
                {viewer.role === 'admin' ? 'Admin · workbench' : 'Employee workspace'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {viewer.role === 'admin' && (
              <a
                href="/admin"
                className="text-xs text-[#71717a] transition-colors hover:text-[#fafafa]"
              >
                ← Admin workspace
              </a>
            )}
            <LogoutButton />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <p className="metadata-label mb-3">Workbench</p>
        <h1 className="heading-2 mb-4">Hey {viewer.name.split(' ')[0]}</h1>
        <p className="body-sm mb-10 max-w-xl">
          Your assigned projects, tasks and deliverables land here in Phase 7 — with progress
          updates, comments and time logs.
        </p>

        <div className="max-w-xl rounded-2xl border border-[#24262d] bg-[#0d0e12] p-6">
          <p className="metadata-sublabel mb-2 text-[#52525b]">Assignments</p>
          <p className="text-xs leading-relaxed text-[#71717a]">
            Nothing assigned yet. When the studio assigns you work, it will appear right here.
          </p>
        </div>
      </section>
    </main>
  );
}
