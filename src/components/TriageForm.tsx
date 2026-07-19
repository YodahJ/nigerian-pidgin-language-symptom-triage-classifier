import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Send } from 'lucide-react';

interface TriageFormProps {
  onTriage: (text: string) => void;
  isLoading: boolean;
}

export function TriageForm({ onTriage, isLoading }: TriageFormProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onTriage(text.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-8">
      <div className="space-y-2">
        <Label htmlFor="symptoms" className="text-lg font-semibold">
          Tell us how you dey feel (Pidgin)
        </Label>
        <Textarea
          id="symptoms"
          placeholder="e.g. My belle dey pain me since morning..."
          className="min-h-[120px] text-lg"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
      </div>
      <Button 
        type="submit" 
        className="w-full h-12 text-lg" 
        disabled={isLoading || !text.trim()}
      >
        {isLoading ? (
          <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Training Models...</>
        ) : (
          <><Send className="mr-2 h-5 w-5" /> Check Symptoms</>
        )}
      </Button>
    </form>
  );
}
