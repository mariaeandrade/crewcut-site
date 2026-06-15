import React from 'react'
import { useNavigation } from './navigation-context'

export default function Link({
  href,
  children,
  className,
  ...props
}: {
  href: string
  children: React.ReactNode
  className?: string
  [key: string]: any
}) {
  const { navigate } = useNavigation()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    navigate(href)
  }

  // Permite que o link aponte para o hash para comportamento nativo de a href caso queira abrir em nova aba
  const hashHref = href.startsWith('/') ? `#${href}` : href

  return (
    <a href={hashHref} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  )
}
