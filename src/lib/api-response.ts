import { NextResponse } from "next/server";

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  error?: unknown;
};

export const apiResponse = {
  success: <T>(data: T, message = "Success", status = 200) => {
    return NextResponse.json<ApiResponse<T>>(
      { success: true, message, data },
      { status }
    );
  },
  error: (message = "Internal Server Error", error?: unknown, status = 500) => {
    console.error(`[API Error]: ${message}`, error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message, error },
      { status }
    );
  },
};
