import { defineStore } from 'pinia'
import { submit as apiSubmit } from '@/api/party'
import type { PartyBookingForm } from '@/api/party'

export const usePartyStore = defineStore('party', {
  state: () => ({
    lastSubmit: null as PartyBookingForm | null,
  }),
  actions: {
    async submitBooking(form: PartyBookingForm): Promise<{ success: boolean; message?: string }> {
      const result = await apiSubmit(form)
      if (result.success) {
        this.lastSubmit = form
      }
      return result
    },
  },
})
