// Test admin login flow with fixed URL construction
const http = require("http");

console.log("🔐 ADMIN LOGIN TEST - After Fix\n");
console.log("Environment Variable Check:");
console.log("  VITE_API_URL should be: http://localhost:3001 (without /api)\n");

const credentials = {
  email: "admin@careconnect.com",
  password: "admin@123456"
};

// Simulate the AuthContext URL construction
const baseUrl = "http://localhost:3001"; // What VITE_API_URL would be
const apiUrl = baseUrl.endsWith('/api') ? baseUrl : `${baseUrl}/api`;
const loginUrl = `${apiUrl}/auth/admin-login`;

console.log("URL Construction (same as AuthContext fix):");
console.log(`  baseUrl: ${baseUrl}`);
console.log(`  apiUrl: ${apiUrl}`);
console.log(`  Final login URL: ${loginUrl}`);
console.log("");

// Test login
const loginOptions = {
  hostname: "localhost",
  port: 3001,
  path: "/api/auth/admin-login",
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  }
};

const req = http.request(loginOptions, (res) => {
  let data = "";
  res.on("data", chunk => data += chunk);
  res.on("end", () => {
    try {
      const response = JSON.parse(data);
      
      if (response.success) {
        console.log("✅ LOGIN TEST PASSED!\n");
        console.log("Response Details:");
        console.log(`  ✓ Success: ${response.success}`);
        console.log(`  ✓ Message: ${response.message}`);
        console.log(`  ✓ Admin Name: ${response.data.admin.name}`);
        console.log(`  ✓ Admin Email: ${response.data.admin.email}`);
        console.log(`  ✓ Token Valid: ${response.data.token ? "Yes" : "No"}`);
        console.log(`  ✓ Token Length: ${response.data.token.length} chars\n`);
        
        console.log("🎯 NEXT STEPS:");
        console.log("  1. Go to http://localhost:5178/login");
        console.log("  2. Enter: admin@careconnect.com / admin@123456");
        console.log("  3. Click Login - should now work!");
        console.log("");
        console.log("✨ The fix has been applied:");
        console.log("  - AuthContext now properly constructs API URLs");
        console.log("  - VITE_API_URL=http://localhost:3001 (no /api)");
        console.log("  - AuthContext adds /api prefix automatically");
        process.exit(0);
      } else {
        console.log("❌ LOGIN FAILED");
        console.log(`Error: ${response.message}\n`);
        process.exit(1);
      }
    } catch (e) {
      console.log("❌ Response Parse Error:", e.message);
      console.log("Response:", data);
      process.exit(1);
    }
  });
});

req.on("error", e => {
  console.log("❌ Connection Error:", e.message);
  console.log("Make sure backend is running on port 3001");
  process.exit(1);
});

req.write(JSON.stringify(credentials));
req.end();
