"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Upload,
  Wand2,
  Download,
  X,
  Image as ImageIcon,
  Loader2,
  Sparkles,
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";

export const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;

    setLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = "gemini-2.5-flash-image";

      const base64Data = image.split(",")[1];
      const mimeType = image.split(";")[0].split(":")[1];

      const response = await ai.models.generateContent({
        model,
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setResult(
            `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
          );
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        setError(
          "The model did not return an edited image. Try a different prompt.",
        );
      }
    } catch (err: any) {
      console.error("Image editing error:", err);
      setError(err.message || "Failed to edit image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!result) return;
    const link = document.createElement("a");
    link.href = result;
    link.download = "edited-image.png";
    link.click();
  };

  return (
    <div className="glass rounded-[2rem] p-8 md:p-12 border-brand-500/20 shadow-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-brand-600/20 rounded-2xl">
          <Sparkles className="text-brand-400 w-8 h-8" />
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold text-white">
            AI SEO Image Optimizer
          </h3>
          <p className="text-slate-400 text-sm">
            Enhance your website images with AI-powered editing.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div
            onClick={() => !loading && fileInputRef.current?.click()}
            className={`relative aspect-video rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${
              image
                ? "border-brand-500/50"
                : "border-slate-700 hover:border-brand-500/50 bg-slate-900/50"
            }`}
          >
            {image ? (
              <>
                <img
                  src={image}
                  alt="Original"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-bold flex items-center gap-2">
                    <Upload size={20} /> Change Image
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="text-slate-400" />
                </div>
                <p className="text-slate-300 font-bold mb-1">Upload Image</p>
                <p className="text-slate-500 text-xs">
                  PNG, JPG or WEBP (Max 5MB)
                </p>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-300 uppercase tracking-wider">
              What would you like to do?
            </label>
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Add a retro filter', 'Make the colors more vibrant', 'Remove the background'"
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl p-4 text-white placeholder:text-slate-600 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all outline-none min-h-[120px] resize-none"
              />
              <button
                onClick={handleEdit}
                disabled={loading || !image || !prompt}
                className="absolute bottom-4 right-4 bg-brand-600 hover:bg-brand-700 disabled:bg-slate-800 disabled:text-slate-500 text-white px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-brand-600/20"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Wand2 className="w-5 h-5" />
                )}
                {loading ? "Processing..." : "Generate"}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm flex items-start gap-3">
              <X className="shrink-0 w-5 h-5" />
              {error}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="aspect-video rounded-2xl bg-slate-900/50 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full"
                >
                  <img
                    src={result}
                    alt="Result"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button
                      onClick={downloadImage}
                      className="p-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl shadow-lg transition-all"
                      title="Download"
                    >
                      <Download size={20} />
                    </button>
                    <button
                      onClick={() => setResult(null)}
                      className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl shadow-lg transition-all"
                      title="Clear"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center p-8"
                >
                  {loading ? (
                    <div className="space-y-4">
                      <div className="w-16 h-16 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin mx-auto" />
                      <p className="text-slate-400 font-medium">
                        AI is working its magic...
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ImageIcon className="text-slate-600" />
                      </div>
                      <p className="text-slate-500 font-medium">
                        Your edited image will appear here
                      </p>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-6 glass rounded-2xl border-emerald-500/10">
            <h4 className="text-emerald-400 font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
              <Sparkles size={16} /> Pro Tip
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Optimized images improve page speed and user engagement, which are
              key ranking factors for Google. Use this tool to create
              high-quality, relevant visuals for your content.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
