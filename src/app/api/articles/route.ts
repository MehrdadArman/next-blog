import { NextRequest, NextResponse } from 'next/server';
import { ArticlesResponse, Article } from '@/typing/article';
import { mockArticles } from '@/constant/mockArticles';


// Get query parameters from request
const getQueryParams = (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  return {
    tag: searchParams.get('tag'),
    author: searchParams.get('author'),
    favorited: searchParams.get('favorited'),
    limit: parseInt(searchParams.get('limit') || '20'),
    offset: parseInt(searchParams.get('offset') || '0')
  };
};

// Filter articles based on query parameters
const filterArticles = (articles: Article[], params: ReturnType<typeof getQueryParams>) => {
  let filtered = [...articles];

  // Filter by tag
  if (params.tag) {
    filtered = filtered.filter(article => 
      article.tagList.some(tag => 
        tag.toLowerCase().includes(params.tag!.toLowerCase())
      )
    );
  }

  // Filter by author
  if (params.author) {
    filtered = filtered.filter(article => 
      article.author.username.toLowerCase().includes(params.author!.toLowerCase())
    );
  }

  // Filter by favorited
  if (params.favorited) {
    filtered = filtered.filter(article => 
      article.favorited && article.author.username.toLowerCase().includes(params.favorited!.toLowerCase())
    );
  }

  return filtered;
};

// Apply pagination
const paginateArticles = (articles: Article[], limit: number, offset: number) => {
  return articles.slice(offset, offset + limit);
};

// GET /api/articles
export async function GET(req: NextRequest) {
  try {
    const params = getQueryParams(req);
    
    // Validate limit and offset
    if (params.limit < 1 || params.limit > 100) {
      return NextResponse.json(
        { message: 'Limit must be between 1 and 100' },
        { status: 400 }
      );
    }

    if (params.offset < 0) {
      return NextResponse.json(
        { message: 'Offset must be non-negative' },
        { status: 400 }
      );
    }

    // Filter articles based on query parameters
    let filteredArticles = filterArticles(mockArticles, params);
    
    // Get total count before pagination
    const articlesCount = filteredArticles.length;
    
    // Apply pagination
    const paginatedArticles = paginateArticles(filteredArticles, params.limit, params.offset);

    const response: ArticlesResponse = {
      articles: paginatedArticles,
      articlesCount
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Articles API Error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}




