import { renderLlmsTxt } from '../data/llmsTxt';

export function GET() {
  return new Response(renderLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
