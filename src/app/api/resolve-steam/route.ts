import { NextRequest, NextResponse } from 'next/server';

const STEAM_API_KEY = process.env.STEAM_API_KEY;

function parseSteamInput(raw: string): { type: 'steamid' | 'vanity'; value: string } | null {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return null;

  if (/^\d{17}$/.test(trimmed)) {
    return { type: 'steamid', value: trimmed };
  }

  const profileMatch = trimmed.match(/steamcommunity\.com\/profiles\/(\d{17})/i);
  if (profileMatch) {
    return { type: 'steamid', value: profileMatch[1] };
  }

  const vanityMatch = trimmed.match(/steamcommunity\.com\/id\/([^/?#]+)/i);
  if (vanityMatch) {
    return { type: 'vanity', value: vanityMatch[1] };
  }

  if (/^[a-zA-Z0-9_-]{2,64}$/.test(trimmed)) {
    return { type: 'vanity', value: trimmed };
  }

  return null;
}

export async function GET(request: NextRequest) {
  const input = request.nextUrl.searchParams.get('input') ?? '';
  const parsed = parseSteamInput(input);

  if (!parsed) {
    return NextResponse.json(
      { error: 'Enter a valid Steam profile URL, custom ID, or 17-digit SteamID64.' },
      { status: 400 }
    );
  }

  if (parsed.type === 'steamid') {
    return NextResponse.json({ steamId: parsed.value });
  }

  if (!STEAM_API_KEY) {
    return NextResponse.json(
      { error: 'Server is missing STEAM_API_KEY configuration.' },
      { status: 500 }
    );
  }

  try {
    const url = `https://api.steampowered.com/ISteamUser/ResolveVanityURL/v1/?key=${STEAM_API_KEY}&vanityurl=${encodeURIComponent(parsed.value)}`;
    const res = await fetch(url, { cache: 'no-store' });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to reach Steam API.' }, { status: 502 });
    }

    const data = await res.json();
    if (data?.response?.success === 1 && data?.response?.steamid) {
      return NextResponse.json({ steamId: data.response.steamid });
    }

    return NextResponse.json(
      { error: `Could not find a Steam profile for "${parsed.value}".` },
      { status: 404 }
    );
  } catch {
    return NextResponse.json({ error: 'Error resolving Steam username.' }, { status: 500 });
  }
}
