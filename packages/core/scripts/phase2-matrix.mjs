#!/usr/bin/env node
/**
 * Phase 2 acceptance matrix — drives the real HTTP APIs of both dev servers.
 *
 * Covers (Section 3 RBAC matrix + Phase 2 DoD):
 *   - user ⇄ portal separation (client accounts can't use the portal; staff are
 *     pointed to the portal from the main site)
 *   - role guards (employee ↛ admin APIs; anonymous ↛ anything)
 *   - instant locking (lock → the session's very next request 403s; unlock restores)
 *   - locked login rejection (branded payload, both apps)
 *   - forced password reset for admin-provisioned employees
 *   - admin employee provisioning API
 *
 * Prereqs (repo root):
 *   1. npm run seed:local
 *   2. Start BOTH dev servers against the shared JSON store:
 *        PowerShell:
 *          $env:DATA_DIR='../../.data'; $env:AUTH_SECRET='dev-secret-0123456789abcdef0123456789abcdef'; npm run dev
 *          $env:DATA_DIR='../../.data'; $env:AUTH_SECRET='dev-secret-0123456789abcdef0123456789abcdef'; npm run dev:portal
 *   3. npm run test:phase2
 *
 * Re-runs: run `npm run seed:local` again first (it restores fixture state).
 */

const FRONT = process.env.FRONT_URL || 'http://localhost:3000';
const PORTAL = process.env.PORTAL_URL || 'http://localhost:3001';

let failures = 0;

function check(label, condition, detail = '') {
  if (condition) {
    console.log(`  ✔ ${label}`);
  } else {
    failures++;
    console.log(`  ✖ ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

function section(title) {
  console.log(`\n${title}`);
}

async function request(url, { method = 'GET', body, cookie, redirect = 'manual' } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (cookie) headers['Cookie'] = cookie;

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    redirect,
  });

  let json = null;
  try {
    json = await response.json();
  } catch {
    json = null;
  }

  const setCookies =
    typeof response.headers.getSetCookie === 'function' ? response.headers.getSetCookie() : [];

  return {
    status: response.status,
    json,
    setCookies,
    location: response.headers.get('location'),
  };
}

function authCookie(response) {
  const match = response.setCookies.find((c) => c.startsWith('amber_auth_token='));
  return match ? match.split(';')[0] : '';
}

async function main() {
  console.log('\nPhase 2 acceptance matrix\n');

  section('0. Servers');
  let frontUp = false;
  let portalUp = false;
  try {
    const res = await fetch(`${FRONT}/api/auth/me`);
    frontUp = res.status === 200;
  } catch {}
  try {
    const res = await fetch(`${PORTAL}/api/auth/me`);
    portalUp = res.status === 200;
  } catch {}

  check('frontend reachable', frontUp, `start it on ${FRONT}`);
  check('portal reachable', portalUp, `start it on ${PORTAL}`);
  if (!frontUp || !portalUp) {
    console.log('\nStart both dev servers first — see the script header for the exact commands.\n');
    process.exit(1);
  }

  section('1. Client (user role) on the main site');
  const userLogin = await request(`${FRONT}/api/auth/login`, {
    method: 'POST',
    body: { email: 'user@amberflow.test', password: 'UserPass!234' },
  });
  check(
    'client signs in on main site',
    userLogin.status === 200 && userLogin.json?.success === true,
    `got ${userLogin.status} — did you run npm run seed:local and start servers with DATA_DIR=../../.data?`
  );
  const userCookie = authCookie(userLogin);
  const userId = userLogin.json?.user?.id;

  const userMe = await request(`${FRONT}/api/auth/me`, { cookie: userCookie });
  check('client /me is authenticated', userMe.json?.authenticated === true);

  section('2. user ⇄ portal separation');
  const userPortalLogin = await request(`${PORTAL}/api/auth/login`, {
    method: 'POST',
    body: { email: 'user@amberflow.test', password: 'UserPass!234' },
  });
  check(
    'client is refused at portal login (friendly redirect, no cookie)',
    userPortalLogin.status === 200 &&
      userPortalLogin.json?.clientAccount === true &&
      !authCookie(userPortalLogin),
    `got ${userPortalLogin.status}`
  );

  const adminMainLogin = await request(`${FRONT}/api/auth/login`, {
    method: 'POST',
    body: { email: 'admin@amberflow.test', password: 'AdminPass!234' },
  });
  check(
    'admin on main site is pointed to the portal (no cookie)',
    adminMainLogin.status === 200 && adminMainLogin.json?.staff === true && !authCookie(adminMainLogin),
    `got ${adminMainLogin.status}`
  );

  section('3. Staff on the portal');
  const adminLogin = await request(`${PORTAL}/api/auth/login`, {
    method: 'POST',
    body: { email: 'admin@amberflow.test', password: 'AdminPass!234' },
  });
  check(
    'admin signs in on portal',
    adminLogin.status === 200 && adminLogin.json?.user?.role === 'admin',
    `got ${adminLogin.status}`
  );
  const adminCookie = authCookie(adminLogin);

  const employeeLogin = await request(`${PORTAL}/api/auth/login`, {
    method: 'POST',
    body: { email: 'employee@amberflow.test', password: 'EmployeePass!234' },
  });
  check(
    'employee signs in on portal',
    employeeLogin.status === 200 && employeeLogin.json?.user?.role === 'employee',
    `got ${employeeLogin.status}`
  );
  const employeeCookie = authCookie(employeeLogin);

  section('4. Role guards (RBAC matrix)');
  const employeeLockAttempt = await request(`${PORTAL}/api/admin/users/${userId}/lock`, {
    method: 'POST',
    cookie: employeeCookie,
  });
  check('employee ↛ admin lock API (403)', employeeLockAttempt.status === 403, `got ${employeeLockAttempt.status}`);

  const anonLockAttempt = await request(`${PORTAL}/api/admin/users/${userId}/lock`, { method: 'POST' });
  check('anonymous ↛ admin lock API (401)', anonLockAttempt.status === 401, `got ${anonLockAttempt.status}`);

  const employeeAdminPage = await request(`${PORTAL}/admin`, { cookie: employeeCookie });
  check(
    'employee visiting /admin is redirected to /work',
    employeeAdminPage.status === 307 && (employeeAdminPage.location || '').endsWith('/work'),
    `got ${employeeAdminPage.status} → ${employeeAdminPage.location}`
  );

  const anonAdminPage = await request(`${PORTAL}/admin`);
  check(
    'anonymous visiting /admin → login redirect',
    anonAdminPage.status === 307 && (anonAdminPage.location || '').includes('/portal/login'),
    `got ${anonAdminPage.status} → ${anonAdminPage.location}`
  );

  section('5. Instant locking');
  const lockResponse = await request(`${PORTAL}/api/admin/users/${userId}/lock`, {
    method: 'POST',
    cookie: adminCookie,
  });
  check('admin locks the client account', lockResponse.status === 200 && lockResponse.json?.success === true, `got ${lockResponse.status}`);

  const lockedProjects = await request(`${FRONT}/api/projects`, { cookie: userCookie });
  check(
    'locked client: existing session 403s on the very next request',
    lockedProjects.status === 403 && lockedProjects.json?.locked === true,
    `got ${lockedProjects.status}`
  );

  const lockedMe = await request(`${FRONT}/api/auth/me`, { cookie: userCookie });
  check(
    'locked client: /me reports locked and clears the session',
    lockedMe.json?.authenticated === false && lockedMe.json?.locked === true,
    JSON.stringify(lockedMe.json)
  );

  const lockedLogin = await request(`${FRONT}/api/auth/login`, {
    method: 'POST',
    body: { email: 'user@amberflow.test', password: 'UserPass!234' },
  });
  check(
    'locked client: fresh login rejected with branded payload',
    lockedLogin.status === 403 && lockedLogin.json?.locked === true,
    `got ${lockedLogin.status}`
  );

  section('6. Unlock restores instantly');
  const unlockResponse = await request(`${PORTAL}/api/admin/users/${userId}/unlock`, {
    method: 'POST',
    cookie: adminCookie,
  });
  check('admin unlocks the client account', unlockResponse.status === 200, `got ${unlockResponse.status}`);

  const restoredProjects = await request(`${FRONT}/api/projects`, { cookie: userCookie });
  check('unlocked client: same session works again', restoredProjects.status === 200, `got ${restoredProjects.status}`);

  section('7. Locking safety + pre-locked fixture');
  const adminSelfLock = await request(`${PORTAL}/api/admin/users/${adminLogin.json?.user?.id}/lock`, {
    method: 'POST',
    cookie: adminCookie,
  });
  check('admin accounts cannot be locked (400)', adminSelfLock.status === 400, `got ${adminSelfLock.status}`);

  const preLockedLogin = await request(`${FRONT}/api/auth/login`, {
    method: 'POST',
    body: { email: 'locked@amberflow.test', password: 'LockedPass!234' },
  });
  check(
    'pre-locked fixture cannot sign in (403 branded)',
    preLockedLogin.status === 403 && preLockedLogin.json?.locked === true,
    `got ${preLockedLogin.status}`
  );

  section('8. Employee provisioning → forced password reset');
  const newbieLogin = await request(`${PORTAL}/api/auth/login`, {
    method: 'POST',
    body: { email: 'newbie@amberflow.test', password: 'NewbiePass!234' },
  });
  check(
    'provisioned employee login flags mustResetPassword',
    newbieLogin.status === 200 && newbieLogin.json?.mustResetPassword === true,
    `got ${newbieLogin.status}`
  );
  const newbieCookie = authCookie(newbieLogin);

  const resetResponse = await request(`${PORTAL}/api/auth/change-password`, {
    method: 'POST',
    cookie: newbieCookie,
    body: { currentPassword: 'NewbiePass!234', newPassword: 'ChangedPass!456' },
  });
  check('forced reset: change-password succeeds', resetResponse.status === 200, `got ${resetResponse.status}`);

  const reLogin = await request(`${PORTAL}/api/auth/login`, {
    method: 'POST',
    body: { email: 'newbie@amberflow.test', password: 'ChangedPass!456' },
  });
  check(
    'forced reset: new password works and flag is cleared',
    reLogin.status === 200 && reLogin.json?.mustResetPassword === false,
    `got ${reLogin.status}`
  );

  section('9. Admin employee provisioning API');
  const createEmployee = await request(`${PORTAL}/api/admin/employees`, {
    method: 'POST',
    cookie: adminCookie,
    body: {
      name: 'Hired Test',
      email: 'hired@amberflow.test',
      tempPassword: 'TempPass!789',
      title: 'QA',
      capacityHoursWeek: 10,
    },
  });
  check(
    'admin creates employee account (201, reset forced)',
    createEmployee.status === 201 && createEmployee.json?.mustResetPassword === true,
    `got ${createEmployee.status}`
  );

  const createdLogin = await request(`${PORTAL}/api/auth/login`, {
    method: 'POST',
    body: { email: 'hired@amberflow.test', password: 'TempPass!789' },
  });
  check(
    'new employee signs in with temp password (reset forced)',
    createdLogin.status === 200 && createdLogin.json?.mustResetPassword === true,
    `got ${createdLogin.status}`
  );

  console.log(
    failures === 0
      ? '\n✔ Phase 2 matrix: ALL CHECKS PASSED\n'
      : `\n✖ Phase 2 matrix: ${failures} check(s) FAILED\n`
  );
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((error) => {
  console.error('\n✖ Matrix run crashed:', error, '\n');
  process.exit(1);
});
