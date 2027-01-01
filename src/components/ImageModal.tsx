import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface ModalImage {
  src: string;
  alt: string;
  caption: string;
  title: string;
}

interface ImageModalProps {
  images: ModalImage[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function ImageModal({
  images,
  activeIndex,
  onChangeIndex,
  onClose,
}: ImageModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeIndex, images.length, onChangeIndex, onClose]);

  if (activeIndex === null || !images[activeIndex]) return null;

  const image = images[activeIndex];
  const goPrev = () =>
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % images.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      className="fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#231B15]/75 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1040px] overflow-hidden rounded-[12px] border border-[#E5DDD2] bg-[#FFFFFF]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E5DDD2] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#231B15]">
              {image.title}
            </p>
            <p className="truncate text-[12.5px] text-[#625348]">
              {image.caption}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden font-mono text-[12px] text-[#625348] sm:inline">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close enlarged screenshot"
              className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-[#FBF9F5] p-2 sm:p-4">
          <img
            src={image.src}
            alt={image.alt}
            className="mx-auto max-h-[70vh] w-auto rounded-[8px] border border-[#E5DDD2] object-contain"
          />
        </div>

        {images.length > 1 && (
          <div className="flex items-center justify-between border-t border-[#E5DDD2] px-4 py-2.5 sm:px-5">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] px-3 text-sm font-medium text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <span className="font-mono text-[12px] text-[#625348] sm:hidden">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] px-3 text-sm font-medium text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
