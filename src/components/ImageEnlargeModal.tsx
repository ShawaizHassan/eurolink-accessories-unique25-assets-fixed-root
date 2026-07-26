import React from "react";
import { X, Package } from "lucide-react";

interface ImageEnlargeModalProps {
  src: string;
  title: string;
  onClose: () => void;
}

export const ImageEnlargeModal: React.FC<ImageEnlargeModalProps> = ({
  src,
  title,
  onClose,
}) => {
  const [hasError, setHasError] = React.useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
      <div className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden p-6 sm:p-8 shadow-2xl flex flex-col items-center">
        {/* Header bar */}
        <div className="w-full flex justify-between items-center mb-4 pb-3 border-b border-slate-200">
          <h3 className="text-lg font-black text-slate-900">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Large Image container */}
        <div className="w-full h-[60vh] flex items-center justify-center bg-slate-50 rounded-xl p-4 overflow-hidden border border-slate-100">
          {!hasError ? (
            <img
              src={src}
              alt={title}
              onError={() => setHasError(true)}
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-6 bg-slate-100 rounded-xl">
              <Package className="w-16 h-16 text-slate-400 mb-3" />
              <p className="text-sm font-bold text-slate-600">Product image being updated</p>
            </div>
          )}
        </div>

        <p className="mt-4 text-xs font-semibold text-slate-500 text-center">
          Original product asset — preserved in aspect ratio without distortion.
        </p>
      </div>
    </div>
  );
};
