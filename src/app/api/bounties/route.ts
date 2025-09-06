import { NextRequest, NextResponse } from 'next/server';
import { bountyService } from '@/lib/supabase';
import { validationUtils, errorUtils } from '@/lib/utils';
import type { CreateBountyRequest } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') as 'open' | 'inProgress' | 'completed' | 'cancelled' | null;
    const creatorId = searchParams.get('creatorId');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    const bounties = await bountyService.getBounties({
      status,
      creatorId,
      limit,
      offset,
    });
    
    return NextResponse.json({
      success: true,
      data: bounties,
    });
  } catch (error) {
    console.error('Error fetching bounties:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateBountyRequest = await request.json();
    
    // Validate required fields
    if (!body.creatorId || !body.title || !body.description || !body.rewardAmount) {
      return NextResponse.json(
        { error: 'Missing required fields: creatorId, title, description, rewardAmount' },
        { status: 400 }
      );
    }

    // Validate reward amount
    const amountValidation = validationUtils.isValidBountyAmount(body.rewardAmount);
    if (!amountValidation.valid) {
      return NextResponse.json(
        { error: amountValidation.error },
        { status: 400 }
      );
    }

    // Validate title and description lengths
    if (body.title.length > 100) {
      return NextResponse.json(
        { error: 'Title must be 100 characters or less' },
        { status: 400 }
      );
    }

    if (body.description.length > 500) {
      return NextResponse.json(
        { error: 'Description must be 500 characters or less' },
        { status: 400 }
      );
    }

    // Create bounty
    const bounty = await bountyService.createBounty({
      creatorId: body.creatorId,
      title: body.title.trim(),
      description: body.description.trim(),
      rewardAmount: body.rewardAmount,
      status: 'open',
      requirements: body.requirements || {},
      metadata: body.metadata || {},
    });

    return NextResponse.json({
      success: true,
      data: bounty,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating bounty:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}
