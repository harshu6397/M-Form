// TEMPORARY diagnostic — reports value lengths/whitespace and the storage error. Never returns secrets.
import { S3Client, HeadObjectCommand, ListObjectsV2Command } from '@aws-sdk/client-s3';

export const dynamic = 'force-dynamic';

const shape = (v?: string) => (v === undefined ? 'unset' : { length: v.length, trimmedLength: v.trim().length, hasNewline: /[\r\n]/.test(v), hasQuotes: /^["']|["']$/.test(v) });

export async function GET() {
  const env = process.env;
  const report: Record<string, unknown> = {
    S3_BUCKET: env.S3_BUCKET, S3_REGION: env.S3_REGION, S3_ENDPOINT: env.S3_ENDPOINT,
    S3_ACCESS_KEY_ID: { ...(shape(env.S3_ACCESS_KEY_ID) as object), prefix: env.S3_ACCESS_KEY_ID?.slice(0, 9) },
    S3_SECRET_ACCESS_KEY: shape(env.S3_SECRET_ACCESS_KEY),
    awsLambdaEnv: { AWS_REGION: env.AWS_REGION, hasSessionToken: Boolean(env.AWS_SESSION_TOKEN), AWS_ENDPOINT_URL_S3: env.AWS_ENDPOINT_URL_S3 },
  };
  const s3 = new S3Client({
    endpoint: env.S3_ENDPOINT, region: env.S3_REGION, forcePathStyle: true,
    credentials: { accessKeyId: env.S3_ACCESS_KEY_ID || '', secretAccessKey: env.S3_SECRET_ACCESS_KEY || '' },
  });
  for (const [name, cmd] of [
    ['list', new ListObjectsV2Command({ Bucket: env.S3_BUCKET, MaxKeys: 1 })],
    ['head', new HeadObjectCommand({ Bucket: env.S3_BUCKET, Key: 'services-onsite-technical-assistance-1.webp' })],
  ] as const) {
    try {
      const r = await s3.send(cmd as never);
      report[name] = { ok: true, status: (r as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode };
    } catch (e) {
      const err = e as { name?: string; message?: string; $metadata?: { httpStatusCode?: number }; $response?: { body?: unknown } };
      report[name] = { ok: false, name: err.name, message: err.message, status: err.$metadata?.httpStatusCode };
    }
  }
  return Response.json(report);
}
