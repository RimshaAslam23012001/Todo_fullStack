#!/usr/bin/env node
/**
 * Test script to verify frontend can reach backend API
 */
const { exec } = require('child_process');

console.log('Testing backend API connectivity from frontend perspective...\n');

// Test the exact URL that the frontend would use
const apiUrl = 'http://127.0.0.1:8001/api/auth/register';
const testPayload = {
  email: 'test-verification@example.com',
  password: 'TestPass123!'
};

console.log(`Testing POST request to: ${apiUrl}`);
console.log(`Payload: ${JSON.stringify(testPayload)}\n`);

// Execute curl command to simulate frontend request
const curlCmd = `curl -X POST ${apiUrl} -H "Content-Type: application/json" -d '${JSON.stringify(testPayload)}' -v`;

exec(curlCmd, (error, stdout, stderr) => {
  if (error) {
    console.log('❌ Request failed:');
    console.log(error.message);
    return;
  }

  console.log('✅ Backend API is accessible!');
  console.log('Response:', stdout.substring(0, 200) + '...');
});