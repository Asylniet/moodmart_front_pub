import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Favorite } from '@/core/type/favorite.type'
import { favoriteAPI } from '@/services/favorite'
import { QueryClient } from '@tanstack/react-query'

type FavoriteStore = {
  favorites: Favorite[]
  setFavorites: (favorites: Favorite[]) => void
  addFavorite: (product: Favorite) => void
  removeFavorite: (productId: Favorite['id']) => void
  clearFavorites: () => void
  syncFavorites: (
    serverFavorites: Favorite[],
    status: string,
    queryClient: QueryClient,
  ) => Promise<void>
  unsyncedDeletions: Favorite['id'][]
  addUnsyncedDeletion: (productId: Favorite['id']) => void
  clearUnsyncedDeletions: () => void
}

const generateUniqueId = (existingIds: number[]): number => {
  let id: number
  do {
    id = Math.floor(Math.random() * 1000000)
  } while (existingIds.includes(id))
  return id
}

const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      unsyncedDeletions: [],
      setFavorites: (favorites: Favorite[]) => {
        set((state) => {
          if (JSON.stringify(state.favorites) !== JSON.stringify(favorites)) {
            return { favorites }
          }
          return state
        })
      },
      addFavorite: (product: Favorite) => {
        set((state) => {
          const existingIds = state.favorites.map((fav) => fav.id)
          const newFavorite: Favorite = {
            ...product,
            id: generateUniqueId(existingIds),
          }
          return {
            favorites: state.favorites.some(
              (fav) => fav.item.id === product.item.id,
            )
              ? state.favorites
              : [...state.favorites, newFavorite],
          }
        })
      },
      removeFavorite: (productId: Favorite['id']) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (product) => product.id !== productId,
          ),
          unsyncedDeletions: [...state.unsyncedDeletions, productId],
        })),
      addUnsyncedDeletion: (productId: Favorite['id']) =>
        set((state) => ({
          unsyncedDeletions: [...state.unsyncedDeletions, productId],
        })),
      clearUnsyncedDeletions: () => set({ unsyncedDeletions: [] }),
      clearFavorites: () => set({ favorites: [] }),
      syncFavorites: async (
        serverFavorites: Favorite[],
        status: string,
        queryClient: QueryClient,
      ) => {
        const {
          favorites: localFavorites,
          setFavorites,
          unsyncedDeletions,
          clearUnsyncedDeletions,
        } = get()

        if (status === 'authenticated' && serverFavorites) {
          if (unsyncedDeletions.length > 0) {
            await Promise.all(
              unsyncedDeletions.map(async (favId) => {
                await favoriteAPI.removeFavorite(favId)
              }),
            )
            clearUnsyncedDeletions()
            queryClient.invalidateQueries({ queryKey: ['favorite_items'] })
          }

          const filteredLocalFavorites = localFavorites.filter(
            (localFav) => !unsyncedDeletions.includes(localFav.item.id),
          )

          const mergedFavorites = [
            ...serverFavorites,
            ...filteredLocalFavorites.filter(
              (localFav) =>
                !serverFavorites.some(
                  (serverFav) => serverFav.item.id === localFav.item.id,
                ),
            ),
          ]

          setFavorites(mergedFavorites)

          const newLocalFavorites = filteredLocalFavorites.filter(
            (localFav) =>
              !serverFavorites.some(
                (serverFav) => serverFav.item.id === localFav.item.id,
              ),
          )

          if (newLocalFavorites.length > 0) {
            await Promise.all(
              newLocalFavorites.map(async (fav) => {
                await favoriteAPI.addFavorite({ item: fav.item.id })
              }),
            )
            queryClient.invalidateQueries({ queryKey: ['favorite_items'] })
          }
        }
      },
    }),
    {
      name: 'favorite-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

export default useFavoriteStore
