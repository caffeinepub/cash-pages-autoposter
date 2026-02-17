import { useState } from 'react';
import { useDraftGenerator } from '@/hooks/useDraftGenerator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkles, Copy, Check, TrendingUp } from 'lucide-react';

export function DraftGenerator() {
  const { generateDraft, generateMostEffectiveDraft, isGenerating } = useDraftGenerator();
  const [postText, setPostText] = useState('');
  const [generatedDraft, setGeneratedDraft] = useState('');
  const [selectedLink, setSelectedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!postText.trim()) return;

    const result = await generateDraft(postText);
    if (result) {
      setGeneratedDraft(result.draft);
      setSelectedLink(result.selectedLink);
    }
  };

  const handleGenerateMostEffective = async () => {
    if (!postText.trim()) return;

    const result = await generateMostEffectiveDraft(postText);
    if (result) {
      setGeneratedDraft(result.draft);
      setSelectedLink(result.selectedLink);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Draft Generator</CardTitle>
        <CardDescription>Create a post draft with a weighted-rotated cash page link</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="post-text">Post Text</Label>
          <Textarea
            id="post-text"
            placeholder="Enter your post text here..."
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button onClick={handleGenerate} disabled={isGenerating || !postText.trim()} className="w-full">
            <Sparkles className="h-4 w-4 mr-2" />
            {isGenerating ? 'Generating...' : 'Generate Draft'}
          </Button>

          <Button 
            onClick={handleGenerateMostEffective} 
            disabled={isGenerating || !postText.trim()} 
            variant="secondary"
            className="w-full"
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            {isGenerating ? 'Generating...' : 'Most Effective'}
          </Button>
        </div>

        {generatedDraft && (
          <div className="space-y-4 border border-border rounded-lg p-4 bg-muted/30">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Generated Draft</Label>
                <Button size="sm" variant="ghost" onClick={handleCopy}>
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <div className="bg-background border border-border rounded p-4 whitespace-pre-wrap text-sm">
                {generatedDraft}
              </div>
            </div>

            {selectedLink && (
              <div className="space-y-2">
                <Label className="text-sm font-medium">Selected Link</Label>
                <div className="bg-background border border-border rounded p-3 text-xs text-muted-foreground break-all">
                  {selectedLink}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
