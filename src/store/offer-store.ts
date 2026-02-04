import { create } from "zustand";
import type { Offer } from "@/lib/types";

interface OfferStore {
  offers: Offer[];
  addOffer: (offer: Omit<Offer, "id">) => void;
  updateOffer: (id: string, updates: Partial<Offer>) => void;
  deleteOffer: (id: string) => void;
  toggleOfferStatus: (id: string) => void;
  getActiveOffers: () => Offer[];
}

export const useOfferStore = create<OfferStore>((set, get) => ({
  offers: [],

  addOffer: (offer) => {
    const newOffer: Offer = {
      ...offer,
    };
    set((state) => ({ offers: [...state.offers, newOffer] }));
  },

  updateOffer: (id, updates) => {
    set((state) => ({
      offers: state.offers.map((offer) =>
        offer._id === id ? { ...offer, ...updates } : offer
      ),
    }));
  },

  deleteOffer: (id) => {
    set((state) => ({
      offers: state.offers.filter((offer) => offer._id !== id),
    }));
  },

  toggleOfferStatus: (id) => {
    set((state) => ({
      offers: state.offers.map((offer) =>
        offer._id === id ? { ...offer, active: !offer.active } : offer
      ),
    }));
  },

  getActiveOffers: () => {
    const now = new Date();
    return get().offers.filter(
      (offer) => offer.active && offer.expiryDate > now
    );
  },
}));
