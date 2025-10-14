import { type ISuccessResult } from '@worldcoin/idkit-core'
import { type IVerifyResponse, verifyCloudProof } from '@worldcoin/idkit-core/backend'
import { NextRequest, NextResponse } from 'next/server'
export async function POST(req: NextRequest) {
    const proof = (await req.json()) as ISuccessResult
    const appId = process.env.APP_ID
    const action = process.env.ACTION_ID
    if (!appId || !action) {
        return NextResponse.json(
            {
                success: false,
                code: 'missing_env',
                detail: 'APP_ID or ACTION_ID is not set',
            },
            { status: 500 },
        )
    }
    const typedAppId = appId.startsWith('app_') ? (appId as `app_${string}`) : null
    if (!typedAppId) {
        return NextResponse.json(
            {
                success: false,
                code: 'invalid_app_id',
                detail: 'APP_ID must start with app_',
            },
            { status: 500 },
        )
    }
    const verifyRes = (await verifyCloudProof(proof, typedAppId, action)) as IVerifyResponse
    if (verifyRes.success) {
        return NextResponse.json(verifyRes, { status: 200 })
    }
    return NextResponse.json(verifyRes, { status: 400 })
}