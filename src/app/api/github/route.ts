// app/api/github/route.ts
import { NextResponse } from 'next/server';

const GITHUB_GRAPHQL = 'https://api.github.com/graphql';
const USERNAME = 'ahkhan-nafrok';

const QUERY = `
  query {
    user(login: "${USERNAME}") {
      repositories(privacy: PUBLIC, ownerAffiliations: OWNER) {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;

// Revalidate every hour — fresh data without hitting GitHub on every request
export const revalidate = 3600;

export async function GET() {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return NextResponse.json(
      { error: 'GITHUB_TOKEN not set in environment' },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'portfolio-site',
      },
      body: JSON.stringify({ query: QUERY }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`GitHub API responded with status ${res.status}`);
    }

    const json = await res.json();

    if (json.errors) {
      throw new Error(json.errors[0]?.message ?? 'GraphQL error');
    }

    const user = json.data?.user;
    if (!user) throw new Error('No user data returned');

    const calendar = user.contributionsCollection.contributionCalendar;

    return NextResponse.json({
      totalRepos: user.repositories.totalCount,
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[/api/github]', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}