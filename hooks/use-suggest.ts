'use client'

import { useEffect, useState } from 'react'
import type { SuggestResponse } from '@/lib/types'
import { fetchSuggestions } from '@/lib/suggest-client'

type SuggestState = { data: SuggestResponse | null; isLoading: boolean; error: string | null }

const IDLE: SuggestState = { data: null, isLoading: false, error: null }

export function useSuggest(query: string, enabled: boolean): SuggestState {
  const [state, setState] = useState<SuggestState>(IDLE)

  useEffect(() => {
    const controller = new AbortController()

    const run = async () => {
      if (!enabled || !query.trim()) {
        setState(IDLE)
        return
      }

      setState({ data: null, isLoading: true, error: null })

      try {
        const data = await fetchSuggestions(query, [], controller.signal)
        if (!controller.signal.aborted) {
          setState({ data, isLoading: false, error: null })
        }
      } catch (error) {
        if (controller.signal.aborted) return
        setState({
          data: null,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Failed to generate suggestions',
        })
      }
    }

    run()
    return () => controller.abort()
  }, [query, enabled])

  return state
}
