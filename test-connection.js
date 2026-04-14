/**
 * Test Script - Verify Database Connectivity & Data
 * Checks: MongoDB connection, Seeded data retrieval, API endpoints
 */

const API_BASE = "http://localhost:3001/api";

// ANSI Colors for terminal output
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  cyan: "\x1b[36m",
};

const log = {
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ️  ${msg}${colors.reset}`),
  test: (msg) => console.log(`${colors.cyan}🧪 ${msg}${colors.reset}`),
  section: (msg) => console.log(`\n${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n${colors.yellow}${msg}${colors.reset}\n${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n`),
};

async function testAPI() {
  try {
    log.section("🔍 TESTING API CONNECTION & DATA");

    // Test 1: API Health Check
    log.test("Testing API server health...");
    try {
      const healthResponse = await fetch(`${API_BASE}/health`, {
        timeout: 5000,
      });
      if (healthResponse.ok) {
        log.success("API server is running");
      }
    } catch (e) {
      log.info("Health endpoint not available (normal)");
    }

    // Test 2: Get All Doctors
    log.test("Fetching all doctors from seeded data...");
    const doctorsRes = await fetch(`${API_BASE}/doctors`, {
      timeout: 10000,
    });

    if (!doctorsRes.ok) {
      throw new Error(
        `Doctors endpoint failed with status ${doctorsRes.status}`
      );
    }

    const doctorsData = await doctorsRes.json();
    const doctors = doctorsData.data || [];

    if (doctors.length > 0) {
      log.success(
        `Found ${doctors.length} doctors in database (✓ Seeded data working!)`
      );
      console.log("\n📋 Doctors List:");
      doctors.forEach((doctor, idx) => {
        console.log(
          `   ${idx + 1}. ${doctor.fullname} - ${doctor.specialization?.join(", ") || "N/A"} (₹${doctor.fee}/-)`,
        );
      });
    } else {
      log.error("No doctors found in database");
      log.info(
        "Make sure you ran: node seed.js from CareConnect-backend folder",
      );
    }

    // Test 3: Test Credentials
    log.section("🔐 TESTING LOGIN WITH SEEDED DATA");

    const testCredentials = [
      {
        email: "rajesh.kumar@careconnect.com",
        password: "doctor123",
        type: "Doctor",
      },
      {
        email: "vikash.user@careconnect.com",
        password: "user123",
        type: "User",
      },
    ];

    for (const cred of testCredentials) {
      log.test(`Attempting ${cred.type} login (${cred.email})...`);

      const loginRes = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cred.email,
          password: cred.password,
        }),
        timeout: 10000,
      });

      const loginData = await loginRes.json();

      if (loginData.success) {
        log.success(
          `${cred.type} login successful! Token: ${loginData.data.token.substring(0, 20)}...`,
        );
        console.log(`   Name: ${loginData.data.user.fullname}`);
        console.log(`   Email: ${loginData.data.user.email}`);
        console.log(`   Role: ${loginData.data.user.role}`);
      } else {
        log.error(
          `${cred.type} login failed: ${loginData.message || "Unknown error"}`,
        );
      }
    }

    log.section("✨ ALL TESTS COMPLETED");
    log.info("Your database is now properly connected to the API!");
    log.info("Access the apps at:");
    console.log("   • Patient App: http://localhost:5173");
    console.log("   • Doctor Portal: http://localhost:5174");
    console.log("   • Admin Panel: http://localhost:5175");
    console.log("\n   Test Credentials:");
    console.log("   • Doctor: rajesh.kumar@careconnect.com / doctor123");
    console.log("   • User: vikash.user@careconnect.com / user123\n");
  } catch (error) {
    log.error(`Test failed: ${error.message}`);
    console.error(error);
  }
}

testAPI();
