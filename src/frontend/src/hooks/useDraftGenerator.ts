import { useState } from 'react';
import { useActor } from './useActor';

export function useDraftGenerator() {
  const { actor } = useActor();
  const [isGenerating, setIsGenerating] = useState(false);

  const generateDraft = async (text: string) => {
    if (!actor || !text.trim()) return null;

    setIsGenerating(true);
    try {
      // Fetch all cash pages to determine valid index range
      const allPages = await actor.listCashPages();
      
      if (allPages.length === 0) {
        throw new Error('No cash pages available');
      }

      // Get a random index based on actual number of pages
      const randomIndex = Math.floor(Math.random() * allPages.length);
      
      const selectedPage = await actor.getWeightedRandomCashPage(BigInt(randomIndex));
      const draft = `${text}\n${selectedPage.url}`;

      return {
        draft,
        selectedLink: selectedPage.url,
      };
    } catch (error) {
      console.error('Error generating draft:', error);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const generateMostEffectiveDraft = async (text: string) => {
    if (!actor || !text.trim()) return null;

    setIsGenerating(true);
    try {
      const selectedPage = await actor.getMostEffectiveCashPage();
      const draft = `${text}\n${selectedPage.url}`;

      return {
        draft,
        selectedLink: selectedPage.url,
      };
    } catch (error) {
      console.error('Error generating most effective draft:', error);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateDraft,
    generateMostEffectiveDraft,
    isGenerating,
  };
}
