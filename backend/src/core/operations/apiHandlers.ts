import { NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRole, checkViewer, guardFailureResponse } from '../auth/guards';
import { checkWriteFreeze } from '../firebase/runtime';
import { createUser, findUserByEmail, listAllUsers, updateUserStatus } from '../auth/userStore';
import { logAudit, listAuditLogs } from '../audit/auditStore';
import { strongPasswordSchema } from '../utils/validation';
import {
  buildActivityFeed,
  createProject,
  createProjectInvoice,
  filterProjectsForViewer,
  getProjectForViewer,
  readAllProjects,
  signContract,
  submitProjectOnboarding,
  updateMilestoneStatus,
  updateProjectInvoiceStatus,
} from '../projects/projectStore';
import { redactProjectForEmployee } from '../projects/types';
import {
  createProposal,
  createTask,
  generateDocument,
  getStudioSettings,
  getTeamWorkload,
  listDocumentsForViewer,
  listLeads,
  listNotificationsForViewer,
  listProposalsForViewer,
  listTasksForViewer,
  listTemplates,
  markNotificationsRead,
  respondToProposal,
  syncGoogleSheetsLeads,
  updateLead,
  updateStudioSettings,
  updateTask,
  updateTemplate,
} from './opsStore';

/* ------------------------------------------------------------------ */
/* Leads & Sheet Sync Handlers                                        */
/* ------------------------------------------------------------------ */

export async function handleGetLeads(_request?: Request) {
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const leads = await listLeads();
  return NextResponse.json({ leads }, { status: 200 });
}

const patchLeadSchema = z.object({
  id: z.string().min(1),
  status: z
    .enum([
      'new',
      'triaged',
      'contacted',
      'qualified',
      'proposal_sent',
      'converted',
      'won',
      'lost',
      'archived',
      'spam',
    ])
    .optional(),
  note: z.string().max(1500).optional(),
});

export async function handlePatchLead(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = patchLeadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid lead update payload.' }, { status: 400 });
  }
  const lead = await updateLead(parsed.data.id, guard.viewer, {
    status: parsed.data.status,
    note: parsed.data.note,
  });
  if (!lead) return NextResponse.json({ error: 'Lead not found.' }, { status: 404 });
  return NextResponse.json({ lead }, { status: 200 });
}

export async function handleSyncSheet(_request?: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const report = await syncGoogleSheetsLeads(guard.viewer);
  return NextResponse.json({ status: 'ok', ...report }, { status: 200 });
}

export const handlePostSheetSync = handleSyncSheet;

/* ------------------------------------------------------------------ */
/* Proposals Handlers                                                 */
/* ------------------------------------------------------------------ */

export async function handleGetProposals(_request?: Request) {
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const proposals = await listProposalsForViewer(guard.viewer);
  return NextResponse.json({ proposals }, { status: 200 });
}

const proposalLineSchema = z.object({
  title: z.string().trim().optional(),
  description: z.string().trim().optional(),
  qty: z.coerce.number().min(1).optional(),
  quantity: z.coerce.number().min(1).optional(),
  unitPrice: z.coerce.number().min(0),
});

const createProposalSchema = z.object({
  leadId: z.string().optional(),
  clientName: z.string().trim().min(2),
  clientEmail: z.string().email(),
  companyName: z.string().trim().optional(),
  clientCompany: z.string().trim().optional(),
  service: z.string().trim().optional(),
  title: z.string().trim().min(3),
  scopeSummary: z.string().trim().min(5),
  currency: z.string().trim().default('INR'),
  taxPct: z.coerce.number().min(0).max(100).optional(),
  taxRatePercent: z.coerce.number().min(0).max(100).optional(),
  validUntil: z.string().optional(),
  items: z.array(proposalLineSchema).optional(),
  lineItems: z.array(proposalLineSchema).optional(),
  terms: z.array(z.string()).optional(),
  sendNow: z.boolean().optional(),
});

export async function handlePostProposal(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = createProposalSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message || 'Invalid proposal data.' },
      { status: 400 }
    );
  }
  const proposal = await createProposal(guard.viewer, parsed.data);
  return NextResponse.json({ proposal }, { status: 201 });
}

const respondProposalSchema = z.object({
  action: z.enum(['accept', 'decline']),
});

export async function handlePatchProposal(request: Request, id: string) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = respondProposalSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid proposal action.' }, { status: 400 });
  }
  const result = await respondToProposal(id, guard.viewer, parsed.data.action);
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json(result, { status: 200 });
}

/* ------------------------------------------------------------------ */
/* Templates & Documents Handlers                                     */
/* ------------------------------------------------------------------ */

export async function handleGetTemplates(_request?: Request) {
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const templates = await listTemplates();
  return NextResponse.json({ templates }, { status: 200 });
}

const patchTemplateSchema = z.object({
  id: z.string().min(1).optional(),
  key: z.string().min(1).optional(),
  name: z.string().trim().min(2).optional(),
  subject: z.string().trim().min(2).optional(),
  bodyHtml: z.string().min(5).optional(),
});

export async function handlePatchTemplate(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = patchTemplateSchema.safeParse(json);
  const targetId = parsed.success ? parsed.data.id || parsed.data.key : undefined;
  if (!parsed.success || !targetId) {
    return NextResponse.json({ error: 'Invalid template update.' }, { status: 400 });
  }
  const template = await updateTemplate(targetId, guard.viewer, parsed.data);
  if (!template) return NextResponse.json({ error: 'Template not found.' }, { status: 404 });
  return NextResponse.json({ template }, { status: 200 });
}

export async function handleGetDocuments(_request?: Request) {
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const documents = await listDocumentsForViewer(guard.viewer);
  return NextResponse.json({ documents }, { status: 200 });
}

const createDocumentSchema = z.object({
  templateId: z.string().optional(),
  templateKey: z.string().optional(),
  projectId: z.string().optional(),
  clientName: z.string().trim().optional(),
  clientEmail: z.string().email().optional(),
  recipientName: z.string().trim().optional(),
  recipientEmail: z.string().email().optional(),
  title: z.string().optional(),
  data: z.record(z.string(), z.string()).optional(),
  variables: z.record(z.string(), z.string()).optional(),
  sendNow: z.boolean().optional(),
  sendImmediately: z.boolean().optional(),
});

export async function handlePostDocument(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = createDocumentSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message || 'Invalid document payload.' },
      { status: 400 }
    );
  }
  const result = await generateDocument(guard.viewer, parsed.data);
  if ('error' in result) {
    return NextResponse.json(
      { error: result.error, missingFields: result.missingFields },
      { status: result.status }
    );
  }
  return NextResponse.json(result, { status: 201 });
}

/* ------------------------------------------------------------------ */
/* Tasks & Workload Handlers                                          */
/* ------------------------------------------------------------------ */

export async function handleGetTasks(_request?: Request) {
  const guard = await checkRole('admin', 'employee');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const tasks = await listTasksForViewer(guard.viewer);
  const workload = guard.viewer.role === 'admin' ? await getTeamWorkload() : [];
  const allProjects = await readAllProjects();
  const projects = filterProjectsForViewer(allProjects, guard.viewer).map((p) =>
    guard.viewer.role === 'employee' ? redactProjectForEmployee(p) : p
  );
  return NextResponse.json({ tasks, workload, projects }, { status: 200 });
}

const createTaskSchema = z.object({
  projectId: z.string().min(1),
  projectTitle: z.string().optional(),
  title: z.string().trim().min(3),
  description: z.string().trim().optional(),
  assigneeId: z.string().optional(),
  assigneeName: z.string().optional(),
  assigneeEmail: z.string().optional(),
  priority: z.enum(['low', 'normal', 'medium', 'high', 'urgent']).default('normal'),
  dueDate: z.string().optional(),
});

export async function handlePostTask(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = createTaskSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message || 'Invalid task data.' },
      { status: 400 }
    );
  }
  const result = await createTask(guard.viewer, parsed.data);
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ task: result }, { status: 201 });
}

const patchTaskSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['todo', 'in_progress', 'blocked', 'done']).optional(),
  priority: z.enum(['low', 'normal', 'medium', 'high', 'urgent']).optional(),
  assigneeId: z.string().optional(),
  comment: z.string().max(1500).optional(),
  commentText: z.string().max(1500).optional(),
  logMinutes: z.coerce.number().min(1).max(1440).optional(),
  loggedMinutes: z.coerce.number().min(1).max(1440).optional(),
  logNote: z.string().max(500).optional(),
});

export async function handlePatchTask(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin', 'employee');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = patchTaskSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid task update payload.' }, { status: 400 });
  }
  const result = await updateTask(parsed.data.id, guard.viewer, parsed.data);
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ task: result }, { status: 200 });
}

/* ------------------------------------------------------------------ */
/* Notifications, Audit & Settings Handlers                           */
/* ------------------------------------------------------------------ */

export async function handleGetNotifications(_request?: Request) {
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const notifications = await listNotificationsForViewer(guard.viewer);
  return NextResponse.json({ notifications }, { status: 200 });
}

export async function handlePatchNotifications(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = (await request.json().catch(() => ({}))) as { id?: unknown };
  const notifications = await markNotificationsRead(
    guard.viewer,
    typeof json?.id === 'string' ? json.id : undefined
  );
  return NextResponse.json({ notifications }, { status: 200 });
}

export async function handleGetAudit(_request?: Request) {
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const logs = await listAuditLogs(100);
  return NextResponse.json({ logs }, { status: 200 });
}

export async function handleGetSettings(_request?: Request) {
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const settings = await getStudioSettings();
  return NextResponse.json({ settings }, { status: 200 });
}

const patchSettingsSchema = z.object({
  studioName: z.string().trim().min(2).optional(),
  legalEntityName: z.string().trim().min(2).optional(),
  studioEmail: z.string().email().optional(),
  email: z.string().email().optional(),
  studioPhone: z.string().trim().optional(),
  studioAddress: z.string().trim().optional(),
  gstin: z.string().trim().optional(),
  upiId: z.string().trim().optional(),
  bankDetails: z.string().trim().optional(),
  bankName: z.string().trim().optional(),
  bankAccountNumber: z.string().trim().optional(),
  bankIfscOrSwift: z.string().trim().optional(),
  defaultTaxPct: z.coerce.number().min(0).max(100).optional(),
  defaultTaxPercent: z.coerce.number().min(0).max(100).optional(),
  proposalValidityDays: z.coerce.number().min(1).max(90).optional(),
  governingLaw: z.string().trim().optional(),
});

export async function handlePatchSettings(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const json = await request.json();
  const parsed = patchSettingsSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid settings payload.' }, { status: 400 });
  }
  const settings = await updateStudioSettings(guard.viewer, parsed.data);
  return NextResponse.json({ settings }, { status: 200 });
}

/* ------------------------------------------------------------------ */
/* Admin Users & Employees Handlers                                   */
/* ------------------------------------------------------------------ */

export async function handleGetAdminUsers(_request?: Request) {
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const users = await listAllUsers();
  return NextResponse.json({ users }, { status: 200 });
}

const employeeSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  tempPassword: strongPasswordSchema,
  title: z.string().trim().max(80).optional(),
  skills: z.array(z.string().trim().min(1)).max(20).optional(),
  capacityHoursWeek: z.coerce.number().min(0).max(80).optional(),
});

export async function handlePostAdminEmployee(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const { viewer } = guard;

  const json = await request.json();
  const parsed = employeeSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message || 'Invalid employee data.' },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.toLowerCase().trim();
  const existing = await findUserByEmail(normalizedEmail);
  if (existing) {
    return NextResponse.json(
      { error: 'An account with this email already exists.' },
      { status: 409 }
    );
  }

  const employee = await createUser({
    name: parsed.data.name,
    email: normalizedEmail,
    password: parsed.data.tempPassword,
    role: 'employee',
    status: 'active',
    emailVerified: true,
    mustResetPassword: true,
    employeeMeta: {
      ...(parsed.data.title ? { title: parsed.data.title } : {}),
      ...(parsed.data.skills ? { skills: parsed.data.skills } : {}),
      ...(parsed.data.capacityHoursWeek !== undefined
        ? { capacityHoursWeek: parsed.data.capacityHoursWeek }
        : {}),
    },
  });

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    targetUserId: employee.id,
    targetEmail: employee.email,
    action: 'employee.created',
    entity: 'user',
    entityId: employee.id,
    meta: { email: employee.email, title: parsed.data.title },
  });

  return NextResponse.json(
    { success: true, user: employee, mustResetPassword: true },
    { status: 201 }
  );
}

export async function handleUserLockToggle(
  requestOrId: Request | string,
  idOrLock: string | boolean,
  maybeLock?: boolean
) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const id = typeof requestOrId === 'string' ? requestOrId : String(idOrLock);
  const lock = typeof requestOrId === 'string' ? Boolean(idOrLock) : Boolean(maybeLock);

  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const { viewer } = guard;

  if (id === viewer.userId && lock) {
    return NextResponse.json(
      { error: 'You cannot lock your own admin account.' },
      { status: 400 }
    );
  }

  const updated = await updateUserStatus(id, lock ? 'locked' : 'active', viewer.userId);
  if (!updated) return NextResponse.json({ error: 'User not found.' }, { status: 404 });

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    targetUserId: updated.id,
    targetEmail: updated.email,
    action: lock ? 'user.locked' : 'user.unlocked',
    entity: 'user',
    entityId: id,
    meta: { email: updated.email, status: updated.status },
  });

  return NextResponse.json({
    success: true,
    user: {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      status: updated.status,
      lockedAt: updated.lockedAt,
    },
  });
}

/* ------------------------------------------------------------------ */
/* Projects & Extended Project Patch Handlers                         */
/* ------------------------------------------------------------------ */

export async function handleGetProjectsBundle(_request?: Request) {
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const viewer = guard.viewer;

  const [allProjects, proposals, documents, notifications, settings] = await Promise.all([
    readAllProjects(),
    listProposalsForViewer(viewer),
    listDocumentsForViewer(viewer),
    listNotificationsForViewer(viewer),
    getStudioSettings(),
  ]);

  const rawProjects = filterProjectsForViewer(allProjects, viewer);
  const projects =
    viewer.role === 'employee'
      ? rawProjects.map((p) => redactProjectForEmployee(p))
      : rawProjects;
  const activity = buildActivityFeed(rawProjects, 12);

  return NextResponse.json(
    {
      projects,
      activity,
      proposals,
      documents,
      notifications,
      settings,
    },
    { status: 200 }
  );
}

export const handleGetProjects = handleGetProjectsBundle;

const createProjectSchema = z.object({
  clientEmail: z.string().email('A valid client email is required'),
  clientName: z.string().trim().min(2).optional(),
  title: z.string().trim().min(3, 'Project title must be at least 3 characters'),
  service: z.string().trim().min(2),
  description: z.string().trim().max(1200).optional(),
  budget: z.coerce.number().min(0),
  currency: z.string().trim().length(3).default('INR'),
  startDate: z.string().min(4),
  targetDate: z.string().min(4),
  stagingUrl: z.string().trim().optional(),
  milestones: z
    .array(
      z.object({
        title: z.string().trim().min(2),
        dueDate: z.string().optional(),
        amount: z.coerce.number().optional(),
      })
    )
    .max(20)
    .optional(),
  createContract: z.boolean().optional(),
  contractValue: z.coerce.number().optional(),
  contractTitle: z.string().trim().optional(),
});

export async function handlePostProject(request: Request) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkRole('admin');
  if (!guard.ok) return guardFailureResponse(guard.reason);

  const json = await request.json();
  const parsed = createProjectSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message || 'Invalid project data.' },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const client = await findUserByEmail(input.clientEmail.toLowerCase().trim());

  const project = await createProject({
    ...input,
    clientId: client?.id,
    clientName: input.clientName || client?.name,
    clientEmail: input.clientEmail.toLowerCase().trim(),
  });

  return NextResponse.json({ project }, { status: 201 });
}

const projectPatchSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('updateMilestone'),
    milestoneId: z.string().min(1),
    status: z.enum(['completed', 'in_progress', 'pending', 'blocked']),
  }),
  z.object({
    action: z.literal('submitOnboarding'),
    legalName: z.string().trim().optional(),
    taxId: z.string().trim().optional(),
    billingAddress: z.string().trim().optional(),
    signatoryName: z.string().trim().optional(),
    signatoryTitle: z.string().trim().optional(),
    brandGuidelinesUrl: z.string().trim().optional(),
    domainRegistrarInfo: z.string().trim().optional(),
    repoOrgHandle: z.string().trim().optional(),
    commsSlackEmail: z.string().trim().optional(),
    targetLaunchWindow: z.string().trim().optional(),
    legalBusinessName: z.string().trim().optional(),
    decisionMakerName: z.string().trim().optional(),
    decisionMakerRole: z.string().trim().optional(),
    brandGuidelinesStatus: z.string().trim().optional(),
    domainDnsAccess: z.string().trim().optional(),
    hostingCloudAccess: z.string().trim().optional(),
    analyticsAccess: z.string().trim().optional(),
    contentReadiness: z.string().trim().optional(),
    preferredCommsChannel: z.string().trim().optional(),
    additionalNotes: z.string().trim().optional().default(''),
  }),
  z.object({
    action: z.literal('createInvoice'),
    label: z.string().trim().min(2),
    amount: z.coerce.number().min(1),
    currency: z.string().optional(),
    dueAt: z.string().min(4),
    milestoneId: z.string().optional(),
  }),
  z.object({
    action: z.literal('updateInvoiceStatus'),
    invoiceId: z.string().min(1),
    status: z.enum(['draft', 'sent', 'viewed', 'due', 'paid', 'overdue', 'void']),
  }),
]);

export async function handlePatchProject(request: Request, id: string) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const viewer = guard.viewer;

  const json = await request.json();
  const parsed = projectPatchSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message || 'Invalid project update payload.' },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.action === 'updateMilestone') {
    const result = await updateMilestoneStatus(id, viewer, data.milestoneId, data.status);
    if ('error' in result)
      return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json({ project: result }, { status: 200 });
  }

  if (data.action === 'submitOnboarding') {
    const { action: _a, ...onboardingInput } = data;
    const result = await submitProjectOnboarding(id, viewer, onboardingInput);
    if ('error' in result)
      return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json({ project: result }, { status: 200 });
  }

  if (data.action === 'createInvoice') {
    const result = await createProjectInvoice(id, viewer, data);
    if ('error' in result)
      return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json(result, { status: 201 });
  }

  if (data.action === 'updateInvoiceStatus') {
    const result = await updateProjectInvoiceStatus(id, viewer, data.invoiceId, data.status);
    if ('error' in result)
      return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json({ project: result }, { status: 200 });
  }

  return NextResponse.json({ error: 'Unsupported action.' }, { status: 400 });
}

export const handlePatchProjectById = handlePatchProject;

export async function handleGetProjectById(requestOrId: Request | string, maybeId?: string) {
  const id = typeof requestOrId === 'string' ? requestOrId : String(maybeId || '');
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);
  const project = await getProjectForViewer(id, guard.viewer);
  if (!project) return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
  return NextResponse.json(
    {
      project:
        guard.viewer.role === 'employee' ? redactProjectForEmployee(project) : project,
    },
    { status: 200 }
  );
}

const signContractSchema = z.object({
  contractId: z.string().min(1),
  method: z.enum(['draw', 'type']),
  signatureValue: z.string().min(1),
  signedBy: z.string().trim().min(2),
  consent: z.string().min(5),
});

export async function handleSignContract(request: Request, projectId: string) {
  const frozen = checkWriteFreeze();
  if (frozen) return frozen;
  const guard = await checkViewer();
  if (!guard.ok) return guardFailureResponse(guard.reason);

  const json = await request.json();
  const parsed = signContractSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message || 'Invalid signature payload.' },
      { status: 400 }
    );
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local';
  const userAgent = request.headers.get('user-agent') || 'browser';

  const result = await signContract({
    projectId,
    contractId: parsed.data.contractId,
    viewer: guard.viewer,
    method: parsed.data.method,
    signatureValue: parsed.data.signatureValue,
    signedBy: parsed.data.signedBy,
    consent: parsed.data.consent,
    ip,
    userAgent,
  });

  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json(result, { status: 200 });
}
