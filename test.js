const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test data from the examples
const testCases = [
  {
    name: "Example A",
    input: ["a", "1", "334", "4", "R", "$"],
    expected: {
      odd_numbers: ["1"],
      even_numbers: ["334", "4"],
      alphabets: ["A", "R"],
      special_characters: ["$"],
      sum: "339",
      concat_string: "Ra"
    }
  },
  {
    name: "Example B",
    input: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
    expected: {
      odd_numbers: ["5"],
      even_numbers: ["2", "4", "92"],
      alphabets: ["A", "Y", "B"],
      special_characters: ["&", "-", "*"],
      sum: "103",
      concat_string: "ByA"
    }
  },
  {
    name: "Example C",
    input: ["A", "ABcD", "DOE"],
    expected: {
      odd_numbers: [],
      even_numbers: [],
      alphabets: ["A", "ABCD", "DOE"],
      special_characters: [],
      sum: "0",
      concat_string: "EoDdCbAa"
    }
  }
];

async function testAPI() {
  console.log('🧪 Testing BFHL API...\n');

  try {
    // Test health endpoint
    console.log('1️⃣ Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check passed:', healthResponse.data);
    console.log('');

    // Test root endpoint
    console.log('2️⃣ Testing root endpoint...');
    const rootResponse = await axios.get(`${BASE_URL}/`);
    console.log('✅ Root endpoint passed:', rootResponse.data.message);
    console.log('');

    // Test main BFHL endpoint with all test cases
    console.log('3️⃣ Testing main BFHL endpoint...\n');
    
    for (const testCase of testCases) {
      console.log(`📝 Testing: ${testCase.name}`);
      console.log(`Input: ${JSON.stringify(testCase.input)}`);
      
      try {
        const response = await axios.post(`${BASE_URL}/bfhl`, {
          data: testCase.input
        });
        
        const result = response.data;
        
        // Check if response is successful
        if (result.is_success) {
          console.log('✅ Request successful');
          
          // Validate expected fields
          let allTestsPassed = true;
          
          if (JSON.stringify(result.odd_numbers.sort()) !== JSON.stringify(testCase.expected.odd_numbers.sort())) {
            console.log(`❌ Odd numbers mismatch. Expected: ${JSON.stringify(testCase.expected.odd_numbers)}, Got: ${JSON.stringify(result.odd_numbers)}`);
            allTestsPassed = false;
          }
          
          if (JSON.stringify(result.even_numbers.sort()) !== JSON.stringify(testCase.expected.even_numbers.sort())) {
            console.log(`❌ Even numbers mismatch. Expected: ${JSON.stringify(testCase.expected.even_numbers)}, Got: ${JSON.stringify(result.even_numbers)}`);
            allTestsPassed = false;
          }
          
          if (JSON.stringify(result.alphabets.sort()) !== JSON.stringify(testCase.expected.alphabets.sort())) {
            console.log(`❌ Alphabets mismatch. Expected: ${JSON.stringify(testCase.expected.alphabets)}, Got: ${JSON.stringify(result.alphabets)}`);
            allTestsPassed = false;
          }
          
          if (JSON.stringify(result.special_characters.sort()) !== JSON.stringify(testCase.expected.special_characters.sort())) {
            console.log(`❌ Special characters mismatch. Expected: ${JSON.stringify(testCase.expected.special_characters)}, Got: ${JSON.stringify(result.special_characters)}`);
            allTestsPassed = false;
          }
          
          if (result.sum !== testCase.expected.sum) {
            console.log(`❌ Sum mismatch. Expected: ${testCase.expected.sum}, Got: ${result.sum}`);
            allTestsPassed = false;
          }
          
          if (result.concat_string !== testCase.expected.concat_string) {
            console.log(`❌ Concat string mismatch. Expected: ${testCase.expected.concat_string}, Got: ${result.concat_string}`);
            allTestsPassed = false;
          }
          
          if (allTestsPassed) {
            console.log('✅ All validations passed!');
          }
          
        } else {
          console.log('❌ Request failed:', result.error);
        }
        
      } catch (error) {
        console.log('❌ Test failed:', error.message);
      }
      
      console.log('---');
    }
    
    console.log('\n🎉 API testing completed!');
    
  } catch (error) {
    console.error('❌ Test suite failed:', error.message);
    console.log('\n💡 Make sure the API server is running on http://localhost:3000');
    console.log('💡 Run: npm start or npm run dev');
  }
}

// Run tests
testAPI();
