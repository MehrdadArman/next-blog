import { NextRequest, NextResponse } from "next/server";
import { mockComments } from "@/constant/mockArticles";

// GET /api/articles/[slug]/comments
export async function GET(
  req: NextRequest, 
  { params }: { params: { slug: string } }
): Promise<NextResponse> {
  try {
    const { slug } = params;
    
    if (!slug) {
      return NextResponse.json(
        { message: 'Slug is required' },
        { status: 400 }
      );
    }

    // Filter comments by article slug (if needed)
    // For now, return all mock comments
    const comments = mockComments;
    
    return NextResponse.json(comments);
  } catch (error) {
    console.error('Comments API Error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}


