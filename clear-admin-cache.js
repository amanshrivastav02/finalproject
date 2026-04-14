/**
 * Clear old cache and verify admin data
 * This script helps clean up old localStorage data
 */

// This will run in the browser console - copy and paste this:

console.clear();
console.log("🧹 Cleaning up old cache...\n");

// Check current localStorage
console.log("📋 Current localStorage data:");
console.log("   adminToken:", localStorage.getItem("adminToken") ? "✅ exists" : "❌ missing");
console.log("   admin:", localStorage.getItem("admin") ? "✅ exists" : "❌ missing");

// Parse and show admin data
const adminData = localStorage.getItem("admin");
if (adminData) {
  try {
    const admin = JSON.parse(adminData);
    console.log("\n👤 Current Admin Data:");
    console.log("   ID:", admin.id);
    console.log("   Name:", admin.name);
    console.log("   Email:", admin.email);
    console.log("   Role:", admin.role);
  } catch (e) {
    console.log("   ⚠️  Corrupted admin data");
  }
}

// Clear localStorage
console.log("\n🗑️  Clearing localStorage...");
localStorage.removeItem("adminToken");
localStorage.removeItem("admin");
console.log("✅ Cleared!\n");

// Reload to force fresh login
console.log("🔄 Reloading page in 2 seconds...");
setTimeout(() => {
  window.location.reload();
}, 2000);

console.log("📌 After reload, login again with:");
console.log("   Email: admin@careconnect.com");
console.log("   Password: admin@123456");
