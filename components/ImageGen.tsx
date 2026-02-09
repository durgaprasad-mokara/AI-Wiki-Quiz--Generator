
import React, { useState } from 'react';
import { generateTopicImage } from '../services/gemini';
import { ImageSize } from '../types';

const ImageGen: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    // Check if user has selected key for Pro model
    if (window.aistudio) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
        // Prompt says proceed after trigger
      }
    }

    setIsGenerating(true);
    setGeneratedImageUrl(null);
    try {
      const url = await generateTopicImage(prompt, size);
      if (url) setGeneratedImageUrl(url);
    } catch (error: any) {
      console.error(error);
      if (error.message?.includes("Requested entity was not found")) {
        // Reset key logic from prompt
        if (window.aistudio) await window.aistudio.openSelectKey();
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-rose-500 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold">Concept Visualizer</h3>
          <p className="text-sm text-slate-500">Generate learning illustrations with AI</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Illustration Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the historical scene or scientific concept..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none transition-all h-24 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Image Quality</label>
          <div className="grid grid-cols-3 gap-3">
            {(['1K', '2K', '4K'] as ImageSize[]).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`py-2 rounded-lg text-sm font-bold border-2 transition-all ${
                  size === s 
                    ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-sm' 
                    : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="w-full py-4 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition shadow-lg hover:shadow-xl active:scale-95 disabled:bg-slate-300 disabled:shadow-none"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating Artwork...
            </div>
          ) : 'Generate Illustration'}
        </button>
      </div>

      <div className="mt-8 border-2 border-dashed border-slate-100 rounded-2xl min-h-[300px] flex items-center justify-center bg-slate-50 overflow-hidden relative group">
        {generatedImageUrl ? (
          <img src={generatedImageUrl} alt="Generated illustration" className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-700" />
        ) : (
          <div className="text-center p-8 text-slate-300">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm font-medium">Your generated illustration will appear here</p>
          </div>
        )}
      </div>
      <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-bold">
        Requires API Key with Billing enabled for Pro Image generation
      </p>
    </div>
  );
};

export default ImageGen;
