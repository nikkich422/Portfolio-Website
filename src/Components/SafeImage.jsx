import { useState } from "react";
import PropTypes from "prop-types";
import { FiImage } from "react-icons/fi";

const SafeImage = ({
  src,
  alt,
  width,
  height,
  className = "",
  fallbackLabel,
  loading = "lazy",
  decoding = "async",
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-1.5 bg-slate-100 text-slate-400 ${className}`}
      >
        <FiImage className="h-6 w-6 shrink-0 text-slate-400" aria-hidden="true" />
        {fallbackLabel && (
          <span className="px-2 text-center font-mono text-[11px] font-medium text-slate-500">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

SafeImage.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string.isRequired,
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  className: PropTypes.string,
  fallbackLabel: PropTypes.string,
  loading: PropTypes.oneOf(["eager", "lazy"]),
  decoding: PropTypes.oneOf(["async", "sync", "auto"]),
};

export default SafeImage;
