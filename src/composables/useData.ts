import { ref } from 'vue'

export const useData = async () => {
  const business = ref(null)
  const locations = ref(null)
  const menu = ref(null)
  const salesMonthly = ref(null)
  const socialPosts = ref(null)
  const costs = ref(null)
  const cohorts = ref(null)
  const loyaltyByArea = ref(null)
  const candidates = ref(null)
  const pairings = ref(null)

  const loadData = async () => {
    try {
      const [
        businessData,
        locationsData,
        menuData,
        salesMonthlyData,
        socialPostsData,
        costsData,
        cohortsData,
        loyaltyData,
        candidatesData,
        pairingsData,
      ] = await Promise.all([
        import('../data/business.json'),
        import('../data/locations.json'),
        import('../data/menu.json'),
        import('../data/sales-monthly.json'),
        import('../data/social-posts.json'),
        import('../data/costs.json'),
        import('../data/cohorts.json'),
        import('../data/loyalty-by-area.json'),
        import('../data/candidates.json'),
        import('../data/pairings.json'),
      ])

      business.value = businessData.default.business
      locations.value = locationsData.default.locations
      menu.value = menuData.default.menu
      salesMonthly.value = salesMonthlyData.default.salesMonthly
      socialPosts.value = socialPostsData.default.socialPosts
      costs.value = costsData.default.costs
      cohorts.value = cohortsData.default
      loyaltyByArea.value = loyaltyData.default.loyaltyByArea
      candidates.value = candidatesData.default.candidates
      pairings.value = pairingsData.default.pairings
    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  return {
    business,
    locations,
    menu,
    salesMonthly,
    socialPosts,
    costs,
    cohorts,
    loyaltyByArea,
    candidates,
    pairings,
    loadData,
  }
}
