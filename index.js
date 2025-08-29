const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Helper function to check if a string is a number
const isNumber = (str) => {
  return !isNaN(str) && !isNaN(parseFloat(str));
};

// Helper function to check if a string is an alphabet
const isAlphabet = (str) => {
  return /^[a-zA-Z]+$/.test(str);
};

// Helper function to create alternating case string
const createAlternatingCase = (str) => {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    if (i % 2 === 0) {
      result += str[i].toUpperCase();
    } else {
      result += str[i].toLowerCase();
    }
  }
  return result;
};

// Main BFHL endpoint
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;
    
    // Validate input
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input. 'data' must be an array."
      });
    }

    // Initialize arrays for categorization
    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;

    // Process each item in the data array
    data.forEach(item => {
      if (isNumber(item)) {
        const num = parseFloat(item);
        sum += num;
        if (num % 2 === 0) {
          evenNumbers.push(item.toString());
        } else {
          oddNumbers.push(item.toString());
        }
      } else if (isAlphabet(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        specialCharacters.push(item);
      }
    });

    // Create concatenated string with alternating case (reversed order)
    const allAlphabets = data.filter(item => isAlphabet(item)).join('').toLowerCase();
    const reversedAlphabets = allAlphabets.split('').reverse().join('');
    const concatString = createAlternatingCase(reversedAlphabets);

    // Prepare response
    const response = {
      is_success: true,
      user_id: "neelesh_agrawal_02062004",
      email: "neelesh.agrawal2022@vitstudent.ac.in",
      roll_number: "22BCE1559",
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialCharacters,
      sum: sum.toString(),
      concat_string: concatString
    };

    res.json(response);

  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      error: "Internal server error occurred while processing the request."
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'BFHL API is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'BFHL REST API',
    version: '1.0.0',
    endpoints: {
      'POST /bfhl': 'Process data array and return categorized results',
      'GET /health': 'Health check endpoint'
    },
    example: {
      method: 'POST',
      url: '/bfhl',
      body: {
        data: ["a", "1", "334", "4", "R", "$"]
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    is_success: false,
    error: "Something went wrong!"
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    is_success: false,
    error: "Endpoint not found"
  });
});

app.listen(PORT, () => {
  console.log(`🚀 BFHL API server running on port ${PORT}`);
  console.log(`📝 POST /bfhl - Main endpoint`);
  console.log(`🔍 GET /health - Health check`);
  console.log(`🌐 GET / - API information`);
});
