'use client';

import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';

export default function BlogShareButton({ title, description, url }: {
  title: string;
  description: string;
  url: string;
}) {
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: description, url });
      } else {
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        // Clipboard/native sharing can be unavailable on some browsers.
        window.prompt('Copy this article link:', url);
      }
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={share}>
      <Share2 className="mr-2 h-4 w-4" />
      Share
    </Button>
  );
}
