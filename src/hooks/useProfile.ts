import { useCallback, useState } from 'react'
import type { ProfileMode } from '../types/project'

const PROFILE_PARAM = 'perfil'

function getInitialProfile(): ProfileMode {
  const param = new URLSearchParams(window.location.search).get(PROFILE_PARAM)

  if (param === 'fullstack' || param === 'servicedesk') {
    return param
  }

  return 'all'
}

export function useProfile() {
  const [profile, setProfileState] = useState<ProfileMode>(getInitialProfile)

  const setProfile = useCallback((newProfile: ProfileMode) => {
    setProfileState(newProfile)

    const params = new URLSearchParams(window.location.search)

    if (newProfile === 'all') {
      params.delete(PROFILE_PARAM)
    } else {
      params.set(PROFILE_PARAM, newProfile)
    }

    const queryString = params.toString()
    const nextUrl = `${window.location.pathname}${queryString ? `?${queryString}` : ''}${window.location.hash}`

    window.history.replaceState(null, '', nextUrl)
  }, [])

  return { profile, setProfile }
}
