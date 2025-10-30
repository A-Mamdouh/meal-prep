import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { getDataSource } from '@/lib/db/connection';
import { User, UserProfile } from '@/lib/db/entities';

import { QueryFailedError } from 'typeorm';

const createUserSchema = z.object({
  email: z.string().email(),
  displayName: z.string().min(1).optional(),
  goal: z.string().optional()
});

function serializeUser(user: User & { profile?: UserProfile | null }) {
  return {
    id: user.id,
    createdAt: user.createdAt?.toISOString() ?? null,
    updatedAt: user.updatedAt?.toISOString() ?? null,
    profile: user.profile
      ? {
          id: user.profile.id,
          userId: user.profile.userId,
          email: user.profile.email,
          displayName: user.profile.displayName ?? null,
          goal: user.profile.goal ?? null,
          createdAt: user.profile.createdAt?.toISOString() ?? null,
          updatedAt: user.profile.updatedAt?.toISOString() ?? null
        }
      : null
  };
}

export async function GET() {
  const dataSource = await getDataSource();
  const userRepo = dataSource.getRepository(User);

  const users = await userRepo.find({
    relations: {
      profile: true
    },
    order: { id: 'ASC' }
  });

  return NextResponse.json({
    data: users.map((user) => serializeUser(user))
  });
}

export async function POST(request: NextRequest) {
  try {
    const payload = createUserSchema.parse(await request.json());
    const dataSource = await getDataSource();

    const userId = await dataSource.transaction(async (manager) => {
      const userRepo = manager.getRepository(User);
      const profileRepo = manager.getRepository(UserProfile);

      const user = await userRepo.save(userRepo.create({}));
      await profileRepo.save(
        profileRepo.create({
          userId: user.id,
          email: payload.email,
          displayName: payload.displayName,
          goal: payload.goal
        })
      );

      return user.id;
    });

    const userRepo = dataSource.getRepository(User);
    const user = await userRepo.findOneOrFail({
      where: { id: userId },
      relations: {
        profile: true
      }
    });

    return NextResponse.json(
      { data: serializeUser(user) },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 422 });
    }

    if (error instanceof QueryFailedError && error.driverError?.code === '23505') {
      return NextResponse.json(
        { error: 'A profile with that email already exists.' },
        { status: 409 }
      );
    }

    console.error(error);
    return NextResponse.json({ error: 'Failed to create user.' }, { status: 500 });
  }
}
