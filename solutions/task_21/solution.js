tsx
// pages/api/hello.ts
import { revalidatePath, Response } from 'next/server';

export default function handler(req: Request) {
    return new Response('Hello World!');
}