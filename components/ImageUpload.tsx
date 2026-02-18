
import React, { useState, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
    value?: string;
    onChange: (url: string) => void;
    label?: string;
    bucket?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ value, onChange, label = "Upload Image", bucket = 'images' }) => {
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleUpload = async (file: File) => {
        if (!file) return;

        // Validation
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            alert('File size must be less than 5MB');
            return;
        }

        try {
            setUploading(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from(bucket)
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
            onChange(data.publicUrl);

        } catch (error: any) {
            alert('Error uploading image: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleUpload(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleUpload(e.target.files[0]);
        }
    };

    return (
        <div className="space-y-2">
            {label && <label className="text-xs uppercase font-bold text-slate-500">{label}</label>}

            <div className="flex gap-4 items-start">
                {/* Preview Area */}
                <div className={`
                    w-24 h-24 rounded-xl bg-white/5 border border-white/10 overflow-hidden 
                    flex-shrink-0 flex items-center justify-center relative group
                    ${value ? 'border-brand-teal/50' : ''}
                `}>
                    {uploading ? (
                        <Loader2 className="animate-spin text-brand-teal" size={24} />
                    ) : value ? (
                        <>
                            <img src={value} alt="Preview" className="w-full h-full object-cover" />
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    onChange('');
                                }}
                                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white"
                            >
                                <X size={20} />
                            </button>
                        </>
                    ) : (
                        <ImageIcon className="text-slate-600" size={24} />
                    )}
                </div>

                {/* Dropzone */}
                <div
                    className={`
                        flex-1 h-24 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all
                        ${dragActive ? 'border-brand-teal bg-brand-teal/10' : 'border-white/10 hover:border-white/20 hover:bg-white/5'}
                    `}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => inputRef.current?.click()}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleChange}
                        className="hidden"
                    />
                    <div className="flex flex-col items-center gap-1 text-slate-500">
                        <Upload size={20} />
                        <span className="text-xs font-semibold">Click to Upload or Drag</span>
                        <span className="text-[10px] opacity-70">MAX 5MB</span>
                    </div>
                </div>
            </div>

            {/* Fallback Text Input (Optional, for external URLs) */}
            {value && (
                <div className="relative">
                    <input
                        type="text"
                        value={value}
                        readOnly
                        className="w-full bg-black/20 border border-white/5 rounded-lg px-3 py-1.5 text-xs text-slate-500 focus:outline-none"
                    />
                </div>
            )}
        </div>
    );
};
