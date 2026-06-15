import React from 'react'

export default function Image({
  src,
  alt,
  width,
  height,
  fill,
  sizes,
  className,
  priority,
  ...props
}: {
  src: string
  alt: string
  width?: number | string
  height?: number | string
  fill?: boolean
  sizes?: string
  className?: string
  priority?: boolean
  [key: string]: any
}) {
  const style: React.CSSProperties = fill
    ? {
        position: 'absolute',
        height: '100%',
        width: '100%',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        objectFit: 'cover',
      }
    : {}

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{ ...style, ...props.style }}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      {...props}
    />
  )
}
// For default import compat
