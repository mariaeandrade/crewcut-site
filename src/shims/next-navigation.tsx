import { useNavigation } from './navigation-context'

export function usePathname() {
  const { pathname } = useNavigation()
  return pathname
}

export function useRouter() {
  const { navigate } = useNavigation()
  return {
    push: (href: string) => navigate(href),
    replace: (href: string) => navigate(href),
    back: () => {
      window.history.back()
    },
    forward: () => {
      window.history.forward()
    },
    refresh: () => {
      window.location.reload()
    },
    prefetch: () => {},
  }
}
