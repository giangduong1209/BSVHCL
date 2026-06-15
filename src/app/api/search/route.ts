import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { mockSongs, mockPlays, mockCharacters } from '@/data/mockData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.trim() || '';

  if (!query) {
    return NextResponse.json({ songs: [], plays: [], characters: [] });
  }

  const queryLower = query.toLowerCase();

  try {
    // 1. Tìm kiếm trong Database
    const songs = await prisma.song.findMany({
      where: {
        OR: [
          { title: { contains: queryLower } },
          { category: { contains: queryLower } },
          { description: { contains: queryLower } },
          { lyrics: { contains: queryLower } },
        ],
      },
      take: 5,
    });

    const plays = await prisma.play.findMany({
      where: {
        OR: [
          { title: { contains: queryLower } },
          { genre: { contains: queryLower } },
          { summary: { contains: queryLower } },
          { author: { contains: queryLower } },
        ],
      },
      take: 5,
    });

    const characters = await prisma.character.findMany({
      where: {
        OR: [
          { name: { contains: queryLower } },
          { role: { contains: queryLower } },
          { biography: { contains: queryLower } },
        ],
      },
      take: 5,
    });

    // Nếu cơ sở dữ liệu trống, tự động kích hoạt tìm kiếm tĩnh fallback
    if (songs.length === 0 && plays.length === 0 && characters.length === 0) {
      throw new Error('Database is empty or no results, try static fallback');
    }

    return NextResponse.json({ songs, plays, characters });
  } catch (error) {
    // 2. Fallback tìm kiếm tĩnh từ mockData khi Database chưa seed hoặc lỗi
    console.log('Sử dụng tìm kiếm tĩnh (Mock Data Fallback)');
    const filteredSongs = mockSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(queryLower) ||
        s.category.toLowerCase().includes(queryLower) ||
        s.description.toLowerCase().includes(queryLower) ||
        s.lyrics.toLowerCase().includes(queryLower)
    );

    const filteredPlays = mockPlays.filter(
      (p) =>
        p.title.toLowerCase().includes(queryLower) ||
        p.genre.toLowerCase().includes(queryLower) ||
        p.summary.toLowerCase().includes(queryLower) ||
        p.author.toLowerCase().includes(queryLower)
    );

    const filteredCharacters = mockCharacters.filter(
      (c) =>
        c.name.toLowerCase().includes(queryLower) ||
        c.role.toLowerCase().includes(queryLower) ||
        c.biography.toLowerCase().includes(queryLower)
    );

    return NextResponse.json({
      songs: filteredSongs.slice(0, 5),
      plays: filteredPlays.slice(0, 5),
      characters: filteredCharacters.slice(0, 5),
    });
  }
}
