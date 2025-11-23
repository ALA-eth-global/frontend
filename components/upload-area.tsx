"use client";

import { useCallback, useState } from "react";
import { Upload, File, X, Coins } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadAreaProps {
  onFileSelect: (file: File | null) => void;
  onTokenChange: (tokenAddress: string) => void;
  tokenAddress: string;
  selectedFile: File | null;
}

export function UploadArea({ onFileSelect, onTokenChange, tokenAddress, selectedFile }: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleRemoveFile = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
  }, [onFileSelect]);

  return (
    <div className="space-y-6">
      {/* Token Address Input */}
      <div className="space-y-2">
        <label htmlFor="token-address" className="flex items-center gap-2 font-mono text-sm text-foreground/80 uppercase">
          <Coins className="w-4 h-4" />
          Token Address
        </label>
        <input
          type="text"
          id="token-address"
          value={tokenAddress}
          onChange={(e) => onTokenChange(e.target.value)}
          placeholder="0x..."
          className="w-full font-mono text-sm px-4 py-3 bg-background/50 border border-border/40 rounded-lg focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-colors"
        />
        <p className="font-mono text-xs text-foreground/40">
          Enter the token address to test your model against
        </p>
      </div>

      {/* File Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-12 transition-all duration-300 min-h-[300px] flex items-center justify-center",
          isDragging
            ? "border-primary bg-primary/10 scale-[1.02]"
            : "border-border/40 hover:border-border/60",
          selectedFile && "border-primary/50"
        )}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          onChange={handleFileInputChange}
          accept=".zip,.tar,.gz,.rar,.7z,.csv"
        />

        {selectedFile ? (
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <File className="w-16 h-16 text-primary" />
              <button
                onClick={handleRemoveFile}
                className="absolute -top-2 -right-2 p-1 rounded-full bg-background border border-border hover:bg-destructive/10 hover:border-destructive transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center">
              <p className="font-mono text-sm text-foreground/80 mb-1">
                {selectedFile.name}
              </p>
              <p className="font-mono text-xs text-foreground/60">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        ) : (
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center gap-4 cursor-pointer"
          >
            <div className="p-6 rounded-full bg-background/50 border border-border/40">
              <Upload className="w-12 h-12 text-foreground/60" />
            </div>
            <div className="text-center">
              <p className="font-mono text-base text-foreground/80 mb-2">
                Drag and drop your file here
              </p>
              <p className="font-mono text-sm text-foreground/60">
                or <span className="text-primary underline">browse</span> to upload
              </p>
              <p className="font-mono text-xs text-foreground/40 mt-2">
                Supported formats: ZIP, TAR, GZ, RAR, 7Z, CSV
              </p>
            </div>
          </label>
        )}
      </div>
    </div>
  );
}

