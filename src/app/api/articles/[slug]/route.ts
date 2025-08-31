import { NextRequest, NextResponse } from "next/server";
import { mockArticles, mockComments } from "@/constant/mockArticles";

// GET /api/articles/[slug]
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

    // Find article by slug
    const articleData = mockArticles.find(article => article.slug === slug);
    
    if (!articleData) {
      return NextResponse.json(
        { message: 'Article not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(articleData);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
