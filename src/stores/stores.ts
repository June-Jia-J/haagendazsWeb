import { defineStore } from 'pinia'
import { getStoreList } from '@/api/stores'
import type { Store, StoreQuery } from '@/api/stores'

export const useStoresStore = defineStore('stores', {
  state: () => ({
    list: [] as Store[],
    query: {} as StoreQuery,
    loading: false,
  }),
  getters: {
    filteredList(state): Store[] {
      const { list, query } = state
      let result = [...list]
      if (query.city) {
        result = result.filter((s) => s.city === query.city)
      }
      if (query.district) {
        result = result.filter((s) => s.district === query.district)
      }
      if (query.keyword && query.keyword.trim()) {
        const kw = query.keyword.trim().toLowerCase()
        result = result.filter(
          (s) =>
            s.name.toLowerCase().includes(kw) ||
            s.address.toLowerCase().includes(kw) ||
            s.district.toLowerCase().includes(kw)
        )
      }
      return result
    },
    cityOptions(state): string[] {
      const set = new Set(state.list.map((s) => s.city))
      return Array.from(set).sort()
    },
    districtOptions(): (city: string) => string[] {
      return (city: string) => {
        if (!city) return []
        const set = new Set(
          this.list.filter((s) => s.city === city).map((s) => s.district)
        )
        return Array.from(set).sort()
      }
    },
  },
  actions: {
    setQuery(query: Partial<StoreQuery>) {
      this.query = { ...this.query, ...query }
    },
    fetchStores() {
      this.loading = true
      try {
        this.list = getStoreList()
      } catch (e) {
        this.list = []
      } finally {
        this.loading = false
      }
    },
  },
})
