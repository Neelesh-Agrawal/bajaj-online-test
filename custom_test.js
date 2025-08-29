const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testWithCustomInput(customData) {
  console.log(`\n🧪 Testing with your input: ${JSON.stringify(customData)}`);
  console.log('=' .repeat(60));
  
  try {
    const response = await axios.post(`${BASE_URL}/bfhl`, {
      data: customData
    });
    
    const result = response.data;
    
    if (result.is_success) {
      console.log('✅ SUCCESS! Here are your results:');
      console.log('');
      console.log('📊 CATEGORIZED DATA:');
      console.log(`   📈 Odd Numbers: ${JSON.stringify(result.odd_numbers)}`);
      console.log(`   📊 Even Numbers: ${JSON.stringify(result.even_numbers)}`);
      console.log(`   🔤 Alphabets: ${JSON.stringify(result.alphabets)}`);
      console.log(`   🔣 Special Characters: ${JSON.stringify(result.special_characters)}`);
      console.log('');
      console.log('🧮 CALCULATIONS:');
      console.log(`   ➕ Sum of all numbers: ${result.sum}`);
      console.log(`   🔗 Concatenated string: "${result.concat_string}"`);
      console.log('');
      console.log('👤 USER INFO:');
      console.log(`   🆔 User ID: ${result.user_id}`);
      console.log(`   📧 Email: ${result.email}`);
      console.log(`   🎓 Roll Number: ${result.roll_number}`);
      
    } else {
      console.log('❌ ERROR:', result.error);
    }
    
  } catch (error) {
    console.log('❌ Request failed:', error.message);
    console.log('💡 Make sure your server is running: npm start');
  }
}

// ========================================
// 🎯 CUSTOMIZE YOUR TEST DATA HERE:
// ========================================

async function runCustomTests() {
  console.log('🚀 CUSTOM INPUT TESTING TOOL');
  console.log('🔧 Edit the arrays below to test with your own data!');
  
  // TEST 1: Your custom mixed data
  await testWithCustomInput([
    "yourName", "123", "test", "456", "!", "@", "programming", "789"
  ]);
  
  // TEST 2: Your numbers test
  await testWithCustomInput([
    "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"
  ]);
  
  // TEST 3: Your alphabets test
  await testWithCustomInput([
    "apple", "Banana", "CHERRY", "dog", "ELEPHANT", "fish"
  ]);
  
  // TEST 4: Your special characters test
  await testWithCustomInput([
    "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "+", "="
  ]);
  
  // TEST 5: Your edge cases test
  await testWithCustomInput([
    "", " ", "0", "0.5", "-1", "999999", "A", "z", "πr²", "∞"
  ]);
  
  // ========================================
  // 🎯 ADD YOUR OWN TESTS HERE:
  // ========================================
  
  // Uncomment and modify these to test your specific cases:
  
  // await testWithCustomInput([
  //   "your", "custom", "test", "data", "here"
  // ]);
  
  // await testWithCustomInput([
  //   "1", "2", "3", "a", "b", "c", "!", "@", "#"
  // ]);
  
  console.log('\n🎉 All tests completed!');
  console.log('💡 To test with different data, edit the arrays in custom_test.js');
}

// Run the tests
runCustomTests();
