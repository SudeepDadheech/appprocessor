# **App Name**: API Processor

## Core Features:

- Data Ingestion: Accept a POST request to the /bfhl endpoint with a JSON payload containing an array of strings.
- Data Categorization: Identify and segregate numbers (as strings), alphabets, and special characters from the input array.
- Data Transformation: Transform the segregated data to compute: an array of even numbers, an array of odd numbers, an array of uppercase alphabets, and an array of special characters.
- Sum Calculation: Calculate the sum of all numbers (provided as strings) in the input array.
- Alphabet Concatenation: Concatenate all alphabets in the input array in reverse order, alternating the capitalization of each character (starting with uppercase).
- Response Formatting: Format the API response including the required fields: 'is_success', 'user_id', 'email', 'roll_number', 'odd_numbers', 'even_numbers', 'alphabets', 'special_characters', 'sum', and 'concat_string'.
- API Hosting: Host the API endpoint using Vercel.

## Style Guidelines:

- Primary color: Strong purple (#800080), evocative of quality and competence.
- Background color: Very light purple (#F0E6F0), similar hue but very desaturated.
- Accent color: Darker purple (#4B0082), an analogous color that contrasts the others well.
- Font: 'Inter', sans-serif, used for the entire UI.
- Maintain a clean and structured layout for presenting API data.
- Simple icons to represent different data types (numbers, alphabets, special characters).