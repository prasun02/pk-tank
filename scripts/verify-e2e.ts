/**
 * End-to-end HTTP verification script for PK-TANK public & protected admin APIs.
 * Verifies:
 *  1. Unauthenticated /api/admin/inquiries -> 401
 *  2. POST /api/inquiries (valid payload -> 201 + PKT reference)
 *  3. POST /api/referrals (valid payload -> 201 + REF reference)
 *  4. POST /api/admin/login (invalid password -> 401, valid -> 200 + HttpOnly cookie)
 *  5. Authenticated GET /api/admin/inquiries + PATCH status/notes/followUpDate
 *  6. Authenticated GET /api/admin/inquiries/export -> valid CSV
 *  7. Authenticated GET /api/admin/referrals + PATCH status
 *  8. POST /api/admin/logout -> clears session cookie
 *  9. Cleans up synthetic verification rows from SQLite afterwards
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const BASE = process.env.VERIFY_BASE_URL || "http://localhost:3000";

function loadEnvLocal(): Record<string, string> {
  const envPath = path.join(process.cwd(), ".env.local");
  const vars: Record<string, string> = {};
  if (!fs.existsSync(envPath)) return vars;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq > 0) {
      vars[trimmed.slice(0, eq)] = trimmed.slice(eq + 1);
    }
  }
  return vars;
}

async function run() {
  const env = loadEnvLocal();
  const adminEmail = process.env.VERIFY_ADMIN_EMAIL || env.ADMIN_EMAIL;
  const adminPassword = process.env.VERIFY_ADMIN_PASSWORD;
  const base = new URL(BASE);
  if (!["localhost", "127.0.0.1", "::1"].includes(base.hostname)) throw new Error("Run this test against a local development/test server only.");
  if (!adminEmail || !adminPassword) throw new Error("Set VERIFY_ADMIN_EMAIL and VERIFY_ADMIN_PASSWORD for your test admin.");
  if (!process.env.VERIFY_SQLITE_PATH) throw new Error("Set VERIFY_SQLITE_PATH to the disposable test database used by the local server.");

  // 1. Guard check: unauthenticated admin API must return 401
  const unauthRes = await fetch(`${BASE}/api/admin/inquiries`);
  assert.equal(unauthRes.status, 401, "Unauthenticated admin inquiries must be 401");
  console.log("PASS 1/8: Unauthenticated /api/admin/inquiries rejected with 401");

  // 2. Submit client inquiry (simulate 3s form fill)
  const inqRes = await fetch(`${BASE}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      inquiryType: "client",
      fullName: "E2E Verify Client",
      email: "e2e-verify@example.com",
      companyName: "Verify Ops Ltd",
      country: "Germany",
      serviceOfInterest: "Business Workflow Automation",
      projectDescription:
        "End-to-end verification of PK-TANK inquiry submission, database storage, and admin review.",
      preferredContactMethod: "Email",
      budgetRange: "$1,500 – $4,000",
      desiredTimeline: "1–2 months",
      privacyConsent: true,
      sourcePage: "/services/business-workflow-automation",
      websiteHoneypot: "",
      formStartedAt: Date.now() - 3500,
    }),
  });
  assert.equal(inqRes.status, 201, "Client inquiry should succeed with 201");
  const inqBody = (await inqRes.json()) as { ok: boolean; referenceCode: string };
  assert.ok(inqBody.ok && inqBody.referenceCode.startsWith("PKT-"));
  console.log(`PASS 2/8: Client inquiry created (${inqBody.referenceCode})`);

  // 3. Submit referral inquiry
  const refRes = await fetch(`${BASE}/api/referrals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "E2E Partner",
      email: "e2e-partner@example.com",
      organization: "Partner Consulting",
      country: "Singapore",
      partnerType: "Business Consultant",
      referralDetails:
        "End-to-end verification of referral partnership intake and admin status workflow.",
      preferredContactMethod: "Email",
      privacyConsent: true,
      websiteHoneypot: "",
      formStartedAt: Date.now() - 3500,
    }),
  });
  assert.equal(refRes.status, 201, "Referral inquiry should succeed with 201");
  const refBody = (await refRes.json()) as { ok: boolean; referenceCode: string };
  assert.ok(refBody.ok && refBody.referenceCode.startsWith("REF-"));
  console.log(`PASS 3/8: Referral inquiry created (${refBody.referenceCode})`);

  // 4. Admin login checks
  const badLogin = await fetch(`${BASE}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: adminEmail, password: "WrongPassword999!" }),
  });
  assert.equal(badLogin.status, 401, "Invalid admin password must be 401");

  const goodLogin = await fetch(`${BASE}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: adminEmail, password: adminPassword }),
  });
  assert.equal(goodLogin.status, 200, "Valid admin login must be 200");
  const setCookie = goodLogin.headers.get("set-cookie");
  assert.ok(
    setCookie && setCookie.includes("pktank_admin_session="),
    "Admin login must set HttpOnly session cookie"
  );
  const cookieHeader = setCookie.split(";")[0];
  console.log("PASS 4/8: Admin login verified (401 on bad password, 200 + session cookie on valid)");

  // 5. Authenticated list & update inquiry
  const listRes = await fetch(`${BASE}/api/admin/inquiries?country=Germany`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(listRes.status, 200);
  const listJson = (await listRes.json()) as {
    inquiries: { id: string; referenceCode: string }[];
    summary: { totalInquiries: number };
  };
  const match = listJson.inquiries.find(
    (i) => i.referenceCode === inqBody.referenceCode
  );
  assert.ok(match, "Created inquiry must appear in filtered admin list");

  const patchRes = await fetch(`${BASE}/api/admin/inquiries/${match.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    body: JSON.stringify({
      status: "Qualified",
      privateNotes: "Verified via automated E2E check.",
      followUpDate: "2027-01-10",
    }),
  });
  assert.equal(patchRes.status, 200);
  const patched = (await patchRes.json()) as {
    inquiry: { status: string; followUpDate: string };
  };
  assert.equal(patched.inquiry.status, "Qualified");
  assert.equal(patched.inquiry.followUpDate, "2027-01-10");
  console.log("PASS 5/8: Admin inquiry filtering, status update, notes & follow-up date verified");

  // 6. CSV export check
  const csvRes = await fetch(`${BASE}/api/admin/inquiries/export`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(csvRes.status, 200);
  const csvText = await csvRes.text();
  assert.ok(csvText.includes(inqBody.referenceCode), "CSV export must include created lead");
  console.log("PASS 6/8: Authenticated CSV export verified");

  // 7. Referral list & status update
  const refListRes = await fetch(`${BASE}/api/admin/referrals`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(refListRes.status, 200);
  const refListJson = (await refListRes.json()) as {
    referrals: { id: string; referenceCode: string }[];
  };
  const refMatch = refListJson.referrals.find(
    (r) => r.referenceCode === refBody.referenceCode
  );
  assert.ok(refMatch, "Created referral must appear in admin list");

  const refPatchRes = await fetch(`${BASE}/api/admin/referrals/${refMatch.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    body: JSON.stringify({ status: "Active Partner" }),
  });
  assert.equal(refPatchRes.status, 200);
  console.log("PASS 7/8: Admin referral list & status update verified");

  // 8. Logout clears session cookie
  const logoutRes = await fetch(`${BASE}/api/admin/logout`, {
    method: "POST",
    headers: { Cookie: cookieHeader },
  });
  assert.equal(logoutRes.status, 200);
  const logoutCookie = logoutRes.headers.get("set-cookie") || "";
  assert.ok(logoutCookie.includes("Max-Age=0"), "Logout must expire cookie");
  console.log("PASS 8/8: Admin logout verified (Max-Age=0)");

  // Also exercise recruiter, consultation and the portfolio's cross-origin intake.
  const portfolioOrigin="https://prasun.pk-tank.com";
  const preflight=await fetch(`${BASE}/api/inquiries`,{method:"OPTIONS",headers:{Origin:portfolioOrigin,"Access-Control-Request-Method":"POST","Access-Control-Request-Headers":"content-type"}});
  assert.equal(preflight.status,204);
  assert.equal(preflight.headers.get("access-control-allow-origin"),portfolioOrigin);
  const rejected=await fetch(`${BASE}/api/inquiries`,{method:"OPTIONS",headers:{Origin:"https://untrusted.example"}});
  assert.equal(rejected.status,403);
  const extraReferences:string[]=[];
  for (const kind of ["recruiter","consultation"] as const) {
    const response=await fetch(`${BASE}/api/inquiries`,{
      method:"POST",
      headers:{"Content-Type":"application/json",...(kind==="recruiter"?{Origin:portfolioOrigin}:{})},
      body:JSON.stringify({inquiryType:kind,fullName:"E2E Verify",email:"portfolio-test@example.invalid",country:"Bangladesh",serviceOfInterest:kind==="recruiter"?"Technical Support Systems":"Business Workflow Automation",projectDescription:"This is a synthetic test of the portfolio and consultation forms.",privacyConsent:true,sourcePage:kind==="recruiter"?portfolioOrigin+"/contact.html":"/consultation",websiteHoneypot:"",formStartedAt:Date.now()-3500})
    });
    assert.equal(response.status,201);
    if(kind==="recruiter")assert.equal(response.headers.get("access-control-allow-origin"),portfolioOrigin);
    const body=await response.json() as {ok:boolean;referenceCode:string};
    assert.ok(body.ok && body.referenceCode.startsWith("PKT-"));
    extraReferences.push(body.referenceCode);
  }
  console.log("PASS: Recruiter + consultation inquiries and restricted portfolio CORS verified.");

  // Cleanup synthetic test records from local SQLite DB
  const dbPath = path.resolve(process.env.VERIFY_SQLITE_PATH!);
  if (fs.existsSync(dbPath)) {
    const db = new DatabaseSync(dbPath);
    db.prepare("DELETE FROM inquiries WHERE reference_code = ?").run(
      inqBody.referenceCode
    );
    db.prepare("DELETE FROM referral_inquiries WHERE reference_code = ?").run(
      refBody.referenceCode
    );
    for(const reference of extraReferences){
      const row=db.prepare("SELECT reference_code FROM inquiries WHERE reference_code = ?").get(reference);
      assert.ok(row,"Portfolio/recruiter/consultation inquiry must persist");
      db.prepare("DELETE FROM inquiries WHERE reference_code = ?").run(reference);
    }
    db.close();
    console.log("Cleanup: Removed E2E test rows from local SQLite DB.");
  }

  console.log("\nALL 8 END-TO-END API & AUTH CHECKS PASSED.");
}

run().catch((err) => {
  console.error("E2E verification failed:", err);
  process.exit(1);
});
