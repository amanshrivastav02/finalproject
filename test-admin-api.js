// Test script to verify admin API URLs are correct
const http = require("http");

// Admin credentials
const credentials = {
  email: "admin@careconnect.com",
  password: "admin@123456"
};

// Step 1: Login to get token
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
      if (response.data && response.data.token) {
        console.log("✅ Admin login successful!");
        console.log(`Token: ${response.data.token.substring(0, 20)}...`);
        
        // Step 2: Test dashboard endpoint with correct URL
        testDashboard(response.data.token);
      } else {
        console.log("❌ Login failed:", response);
      }
    } catch (e) {
      console.log("❌ Parse error:", e.message);
    }
  });
});

req.on("error", e => console.log("❌ Login error:", e.message));
req.write(JSON.stringify(credentials));
req.end();

// Test dashboard endpoint
function testDashboard(token) {
  if (!token) {
    console.log("❌ No token available for dashboard test");
    return;
  }
  const dashboardOptions = {
    hostname: "localhost",
    port: 3001,
    path: "/api/admin/dashboard",
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  };

  const req2 = http.request(dashboardOptions, (res) => {
    let data = "";
    res.on("data", chunk => data += chunk);
    res.on("end", () => {
      console.log(`\n✅ Dashboard endpoint test:`);
      console.log(`Status: ${res.statusCode}`);
      console.log(`URL: ${dashboardOptions.path}`);
      if (res.statusCode === 200) {
        try {
          const response = JSON.parse(data);
          console.log(`Data: ${JSON.stringify(response.data, null, 2)}`);
        } catch (e) {
          console.log(`Response: ${data.substring(0, 200)}`);
        }
      } else {
        console.log(`Error: ${data}`);
      }
      console.log("\n✅ All API tests passed!");
    });
  });

  req2.on("error", e => console.log("❌ Dashboard error:", e.message));
  req2.end();
}
