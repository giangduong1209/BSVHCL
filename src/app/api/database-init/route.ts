import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { mockSongs, mockPlays, mockCharacters } from '@/data/mockData';

export async function GET() {
  try {
    // 1. Xóa dữ liệu cũ theo đúng thứ tự khóa ngoại để tránh xung đột
    await prisma.playSong.deleteMany({});
    await prisma.playCharacter.deleteMany({});
    await prisma.song.deleteMany({});
    await prisma.play.deleteMany({});
    await prisma.character.deleteMany({});

    console.log('Đã dọn dẹp cơ sở dữ liệu cũ.');

    // 2. Thêm dữ liệu Bài Bản (Song)
    const dbSongs = [];
    for (const song of mockSongs) {
      const dbSong = await prisma.song.create({
        data: {
          title: song.title,
          slug: song.slug,
          category: song.category,
          description: song.description,
          history: song.history,
          rhythmStructure: song.rhythmStructure,
          instruments: song.instruments.join(', '),
          audioUrl: song.audioUrl,
          vocalUrl: song.vocalUrl || null,
          lyrics: song.lyrics,
        },
      });
      dbSongs.push(dbSong);
    }
    console.log(`Đã thêm ${dbSongs.length} bài bản vào database.`);

    // 3. Thêm dữ liệu Bậc Tiền Nhân (Character)
    const dbCharacters = [];
    for (const char of mockCharacters) {
      const dbChar = await prisma.character.create({
        data: {
          name: char.name,
          slug: char.slug,
          role: char.role,
          birthYear: char.birthYear,
          deathYear: char.deathYear || null,
          avatarUrl: char.avatarUrl,
          biography: char.biography,
          timelineData: JSON.stringify(char.timelineEvents),
        },
      });
      dbCharacters.push(dbChar);
    }
    console.log(`Đã thêm ${dbCharacters.length} nhân vật tiền nhân vào database.`);

    // 4. Thêm dữ liệu Vở Tuồng (Play) và các mối quan hệ liên kết
    let playCount = 0;
    for (const play of mockPlays) {
      const dbPlay = await prisma.play.create({
        data: {
          title: play.title,
          slug: play.slug,
          genre: play.genre,
          summary: play.summary,
          author: play.author,
          year: play.year,
          videoUrl: play.videoUrl,
          coverUrl: play.coverUrl,
        },
      });
      playCount++;

      // Liên kết Bài Bản với Vở Tuồng (PlaySong)
      for (const songSlug of play.songsUsed) {
        const matchingSong = dbSongs.find((s) => s.slug === songSlug);
        if (matchingSong) {
          await prisma.playSong.create({
            data: {
              playId: dbPlay.id,
              songId: matchingSong.id,
            },
          });
        }
      }

      // Liên kết Nghệ sĩ/Nhân vật với Vở Tuồng (PlayCharacter)
      for (const charRole of play.characters) {
        const matchingChar = dbCharacters.find((c) => c.name.toLowerCase().includes(charRole.name.toLowerCase()));
        if (matchingChar) {
          await prisma.playCharacter.create({
            data: {
              playId: dbPlay.id,
              characterId: matchingChar.id,
              roleInPlay: charRole.roleInPlay,
            },
          });
        }
      }
    }
    console.log(`Đã thêm và liên kết ${playCount} vở tuồng vào database.`);

    return NextResponse.json({
      success: true,
      message: 'Khởi tạo cơ sở dữ liệu mẫu thành công!',
      counts: {
        songs: dbSongs.length,
        characters: dbCharacters.length,
        plays: playCount,
      },
    });
  } catch (error: any) {
    console.error('Lỗi khi seed database:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Lỗi khi khởi tạo cơ sở dữ liệu mẫu.',
        error: error.message || error,
      },
      { status: 500 }
    );
  }
}
