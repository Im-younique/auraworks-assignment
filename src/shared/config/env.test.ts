import { describe, expect, it } from 'vitest'

import { normalizeSupabaseUrl } from './env'

describe('normalizeSupabaseUrl', () => {
  it.each([
    { url: 'https://abc.supabase.co', expected: 'https://abc.supabase.co' },
    { url: 'https://abc.supabase.co/', expected: 'https://abc.supabase.co' },
    { url: 'https://abc.supabase.co/rest/v1/', expected: 'https://abc.supabase.co' },
    { url: 'https://abc.supabase.co/rest/v1', expected: 'https://abc.supabase.co' },
    { url: '  https://abc.supabase.co  ', expected: 'https://abc.supabase.co' },
  ])('$url → $expected', ({ url, expected }) => {
    expect(normalizeSupabaseUrl(url)).toBe(expected)
  })
})
