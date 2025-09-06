import { NextRequest, NextResponse } from 'next/server';
import { agentService } from '@/lib/supabase';
import { validationUtils, errorUtils } from '@/lib/utils';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const agent = await agentService.getAgent(params.id);
    
    if (!agent) {
      return NextResponse.json(
        { error: 'Agent not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: agent,
    });
  } catch (error) {
    console.error('Error fetching agent:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    
    // Validate prompt template if provided
    if (body.promptTemplate) {
      const promptValidation = validationUtils.isValidPromptTemplate(body.promptTemplate);
      if (!promptValidation.valid) {
        return NextResponse.json(
          { error: promptValidation.error },
          { status: 400 }
        );
      }
    }

    const agent = await agentService.updateAgent(params.id, {
      name: body.name?.trim(),
      description: body.description?.trim(),
      promptTemplate: body.promptTemplate?.trim(),
    });

    if (!agent) {
      return NextResponse.json(
        { error: 'Agent not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: agent,
    });
  } catch (error) {
    console.error('Error updating agent:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const success = await agentService.deleteAgent(params.id);
    
    if (!success) {
      return NextResponse.json(
        { error: 'Agent not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Agent deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting agent:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}
