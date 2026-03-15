import { useState, useRef } from 'react';
import { Upload, X, FileText, Image as ImageIcon } from 'lucide-react';

interface FileUploadProps {
  label: string;
  accept?: string;
  value: File | null;
  onChange: (file: File | null) => void;
  preview?: string;
}

export function FileUpload({ label, accept = 'image/*,.pdf', value, onChange, preview }: FileUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(preview || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange(file);

      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPreviewUrl(null);
      }
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isPdf = value?.type === 'application/pdf';
  const hasFile = value !== null || previewUrl !== null;

  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <div
        onClick={handleClick}
        className="border-2 border-dashed border-primary rounded-lg p-4 text-center hover:bg-primary-light/20 transition-colors cursor-pointer relative"
      >
        {hasFile ? (
          <div className="relative">
            <button
              onClick={handleRemove}
              className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 z-10"
              type="button"
            >
              <X className="w-4 h-4" />
            </button>

            {previewUrl && !isPdf ? (
              <img
                src={previewUrl}
                alt="Preview"
                className="max-h-48 mx-auto rounded-lg object-cover"
              />
            ) : isPdf ? (
              <div className="flex flex-col items-center gap-2 py-8">
                <FileText className="w-12 h-12 text-primary" />
                <p className="text-sm font-medium text-gray-700">{value?.name}</p>
                <p className="text-xs text-gray-500">PDF - {(value!.size / 1024).toFixed(1)} KB</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 py-8">
                <ImageIcon className="w-12 h-12 text-primary" />
                <p className="text-sm font-medium text-gray-700">{value?.name}</p>
                <p className="text-xs text-gray-500">{(value!.size / 1024).toFixed(1)} KB</p>
              </div>
            )}
          </div>
        ) : (
          <div className="py-8">
            <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-sm text-gray-600">Cliquez pour télécharger</p>
            <p className="text-xs text-gray-400 mt-1">JPG, PNG ou PDF</p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
}
