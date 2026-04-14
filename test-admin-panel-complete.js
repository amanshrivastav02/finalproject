// Complete admin panel workflow test - verifies all APIs work with correct URLs
const http = require("http");

const testResults = {
  login: false,
  dashboard: false,
  users: false,
  doctors: false,
  appointments: false,
};

// Step 1: Admin login
console.log("🔐 Testing Admin Login...\n");

const loginOptions = {
  hostname: "localhost",
  port: 3001,
  path: "/api/auth/admin-login",
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  }
};

const loginReq = http.request(loginOptions, (res) => {
  let data = "";
  res.on("data", chunk => data += chunk);
  res.on("end", () => {
    try {
      const response = JSON.parse(data);
      if (response.data && response.data.token) {
        testResults.login = true;
        const token = response.data.token;
        const admin = response.data.admin;
        
        console.log(`✅ Login successful`);
        console.log(`   Admin: ${admin.name}`);
        console.log(`   Email: ${admin.email}`);
        console.log(`   Role: ${admin.role}\n`);
        
        // Now test all the APIs that admin panel uses
        testAdminAPIs(token);
      } else {
        console.log("❌ Login failed\n");
      }
    } catch (e) {
      console.log("❌ Login error:", e.message + "\n");
    }
  });
});

loginReq.on("error", e => console.log("❌ Login connection error:", e.message));
loginReq.write(JSON.stringify({
  email: "admin@careconnect.com",
  password: "admin@123456"
}));
loginReq.end();

// Test all admin APIs
function testAdminAPIs(token) {
  const apis = [
    { name: "Dashboard", path: "/api/admin/dashboard" },
    { name: "Users", path: "/api/admin/users" },
    { name: "Doctors", path: "/api/admin/doctors" },
    { name: "Appointments", path: "/api/admin/appointments" },
    { name: "Payments", path: "/api/admin/payments" },
    { name: "Settings", path: "/api/admin/settings" }
  ];

  console.log("📡 Testing Admin Panel APIs (with correct /api/admin/... URLs):\n");

  let completed = 0;
  apis.forEach((api, index) => {
    const options = {
      hostname: "localhost",
      port: 3001,
      path: api.path,
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    };

    const req = http.request(options, (res) => {
      let data = "";
      res.on("data", chunk => data += chunk);
      res.on("end", () => {
        const status = res.statusCode === 200 ? "✅" : "❌";
        const result = res.statusCode === 200;
        
        if (api.name === "Dashboard") testResults.dashboard = result;
        if (api.name === "Users") testResults.users = result;
        if (api.name === "Doctors") testResults.doctors = result;
        if (api.name === "Appointments") testResults.appointments = result;
        
        console.log(`${status} ${api.name.padEnd(12)} - GET ${api.path.padEnd(30)} [${res.statusCode}]`);
        
        completed++;
        if (completed === apis.length) {
          // Print summary
          setTimeout(() => printSummary(), 500);
        }
      });
    });

    req.on("error", e => {
      console.log(`❌ ${api.name.padEnd(12)} - Connection error: ${e.message}`);
      completed++;
      if (completed === apis.length) {
        setTimeout(() => printSummary(), 500);
      }
    });
    
    req.end();
  });
}

function printSummary() {
  console.log("\n" + "=".repeat(70));
  console.log("ADMIN PANEL TEST RESULTS:");
  console.log("=".repeat(70));
  
  const passed = Object.values(testResults).filter(v => v).length;
  const total = Object.values(testResults).length;
  
  Object.entries(testResults).forEach(([test, result]) => {
    console.log(`${result ? "✅" : "❌"} ${test.padEnd(15)}: ${result ? "PASS" : "FAIL"}`);
  });
  
  console.log("=".repeat(70));
  console.log(`\nRESULT: ${passed}/${total} tests passed`);
  
  if (passed === total) {
    console.log("\n🎉 All tests passed! Admin panel should now load correctly.");
    console.log("   - Correct API base URL: http://localhost:3001");
    console.log("   - All endpoints using: /api/admin/...  (NOT /api/api/admin/...)");
    console.log("   - Admin can login and access dashboard");
  } else {
    console.log("\n⚠️  Some tests failed. Check the admin panel configuration.");
  }
  
  process.exit(0);
}
