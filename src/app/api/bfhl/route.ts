import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data: any[] = body.data;

    if (!Array.isArray(data)) {
      return NextResponse.json(
        { is_success: false, error: "Invalid request body: 'data' must be an array." },
        { status: 400 }
      );
    }

    const odd_numbers: string[] = [];
    const even_numbers: string[] = [];
    const alphabets: string[] = [];
    const special_characters: string[] = [];
    let sum = 0;
    const all_alphabets_for_concat: string[] = [];

    for (const item of data) {
      const strItem = String(item);
      
      if (!isNaN(Number(strItem)) && strItem.trim() !== "") {
        const num = parseInt(strItem, 10);
        if (num % 2 === 0) {
          even_numbers.push(strItem);
        } else {
          odd_numbers.push(strItem);
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(strItem)) {
        alphabets.push(strItem.toUpperCase());
        all_alphabets_for_concat.push(strItem);
      } else {
        special_characters.push(strItem);
      }
    }

    const concat_string = all_alphabets_for_concat
      .join('')
      .split('')
      .reverse()
      .map((char, index) => (index % 2 === 0 ? char.toUpperCase() : char.toLowerCase()))
      .join('');

    const response = {
      is_success: true,
      user_id: "bhargav_prajapati_23092003",
      email: "bhargav.prajapati2021@vitstudent.ac.in",
      roll_number: "21BCE5557",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    let errorMessage = "An unknown error occurred.";
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    return NextResponse.json(
      { is_success: false, error: "Server error while processing request.", details: errorMessage },
      { status: 500 }
    );
  }
}
