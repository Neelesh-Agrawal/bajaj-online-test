# BFHL REST API

A Node.js Express REST API that processes arrays of mixed data types and returns categorized results according to specific business logic.

## 🚀 Features

- **POST `/bfhl`** - Main endpoint for data processing
- **GET `/health`** - Health check endpoint
- **GET `/`** - API information and documentation
- Comprehensive error handling
- Input validation
- CORS enabled
- Security headers with Helmet

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Security**: Helmet.js
- **CORS**: Enabled for cross-origin requests

## 📋 API Specification

### Endpoint: `POST /bfhl`

**Input Format:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Output Format:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## 🔍 Business Logic

1. **Data Categorization:**
   - **Numbers**: Separated into odd and even (returned as strings)
   - **Alphabets**: Converted to uppercase
   - **Special Characters**: Any non-numeric, non-alphabetic characters

2. **Sum Calculation:**
   - Sum of all numeric values (returned as string)

3. **Concatenated String:**
   - All alphabets concatenated (case-insensitive)
   - Reversed order
   - Alternating case (AaBbCc...)

## 📝 Examples

### Example 1
**Input:** `["a", "1", "334", "4", "R", "$"]`
**Output:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### Example 2
**Input:** `["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]`
**Output:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["5"],
  "even_numbers": ["2", "4", "92"],
  "alphabets": ["A", "Y", "B"],
  "special_characters": ["&", "-", "*"],
  "sum": "103",
  "concat_string": "ByA"
}
```

### Example 3
**Input:** `["A", "ABcD", "DOE"]`
**Output:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": [],
  "even_numbers": [],
  "alphabets": ["A", "ABCD", "DOE"],
  "special_characters": [],
  "sum": "0",
  "concat_string": "EoDdCbAa"
}
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation
1. Clone the repository:
```bash
git clone <your-repo-url>
cd bfhl-rest-api
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`

## 🌐 API Endpoints

### `POST /bfhl`
Main endpoint for processing data arrays.

**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

**Response:** JSON object with categorized data

### `GET /health`
Health check endpoint.

**Request:**
```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "BFHL API is running"
}
```

### `GET /`
API information and documentation.

**Request:**
```bash
curl http://localhost:3000/
```

**Response:** JSON object with API details and examples

## 🚀 Deployment

### Vercel (Recommended)
1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to deploy your API

### Render
1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Deploy

### Railway
1. Connect your GitHub repository to Railway
2. Create a new service
3. Railway will automatically detect Node.js and deploy

## 📁 Project Structure

```
bfhl-rest-api/
├── index.js          # Main server file
├── package.json      # Dependencies and scripts
├── README.md         # This file
└── .gitignore        # Git ignore file
```

## 🧪 Testing

You can test the API using:

1. **cURL commands** (examples above)
2. **Postman** or **Insomnia**
3. **Browser** for GET endpoints
4. **Any HTTP client** for POST requests

## 🔒 Security Features

- **Helmet.js** for security headers
- **CORS** configuration
- **Input validation**
- **Error handling**
- **Rate limiting** (can be added)

## 📝 Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `400` - Bad Request (invalid input)
- `404` - Not Found
- `500` - Internal Server Error

All error responses include:
```json
{
  "is_success": false,
  "error": "Error description"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions, please:

1. Check the API documentation at `GET /`
2. Review the examples in this README
3. Test with the provided examples
4. Open an issue in the repository

---

**Happy Coding! 🎉**
