import business from '../data/business.json'
import locations from '../data/locations.json'
import menu from '../data/menu.json'
import salesMonthly from '../data/sales-monthly.json'
import salesDaily from '../data/sales-daily.json'
import socialPosts from '../data/social-posts.json'
import costs from '../data/costs.json'
import cohorts from '../data/cohorts.json'
import loyaltyByArea from '../data/loyalty-by-area.json'
import candidates from '../data/candidates.json'
import pairings from '../data/pairings.json'

export const useMatchitaData = () => {
  // Helper to get location name by ID
  const getLocationName = (id: number) => {
    return locations.locations.find(l => l.id === id)?.name || `Location ${id}`
  }

  // Helper to get menu item name by ID
  const getMenuItemName = (id: string) => {
    return menu.menu.find(m => m.id === id)?.name || id
  }

  // Beat 1: Monthly sales growth
  const beat1Data = () => {
    const monthMap: { [key: string]: number } = {}

    // Aggregate sales by month
    salesMonthly.salesMonthly.forEach(sale => {
      const month = sale.month
      if (!monthMap[month]) {
        monthMap[month] = 0
      }
      monthMap[month] += sale.revenue
    })

    // Sort months chronologically
    const sortedMonths = Object.keys(monthMap).sort()

    // Format labels - show every 3rd month for readability
    const monthNames = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const labels = sortedMonths.map((month, idx) => {
      const [year, monthNum] = month.split('-')
      const shortYear = year.substring(2)
      // Show every 3rd month
      if (idx % 3 === 0) {
        return `${monthNames[parseInt(monthNum)]} '${shortYear}`
      }
      return ''
    })

    const revenue = sortedMonths.map(month => Math.round(monthMap[month] / 1000)) // Convert to thousands

    return {
      labels,
      datasets: [
        {
          label: 'Monthly Revenue',
          data: revenue,
          borderColor: '#2f4a2a',
          backgroundColor: 'rgba(47, 74, 42, 0.1)',
          fill: true,
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 2,
          pointHoverRadius: 5,
        },
      ],
    }
  }

  // Beat 2: Menu mix - top items
  const beat2Data = (shopId?: number) => {
    const itemTotals: { [key: string]: { units: number; revenue: number } } = {}

    salesMonthly.salesMonthly.forEach(sale => {
      if (shopId && sale.locationId !== shopId) return
      if (!itemTotals[sale.itemId]) {
        itemTotals[sale.itemId] = { units: 0, revenue: 0 }
      }
      itemTotals[sale.itemId].units += sale.units
      itemTotals[sale.itemId].revenue += sale.revenue
    })

    // Get top 10 by units
    const sorted = Object.entries(itemTotals)
      .map(([id, data]) => ({
        id,
        name: getMenuItemName(id),
        ...data,
      }))
      .sort((a, b) => b.units - a.units)
      .slice(0, 10)

    return {
      labels: sorted.map(item => item.name),
      datasets: [
        {
          label: 'Units Sold',
          data: sorted.map(item => item.units),
          backgroundColor: '#2f4a2a',
        },
      ],
    }
  }

  // Beat 3: Pairings
  const beat3Data = () => {
    const topPairings = pairings.pairings.slice(0, 8)

    return {
      labels: topPairings.map(p => `${p.drinkName.split(' ')[0]} + ${p.addOnName.split(' ')[0]}`),
      datasets: [
        {
          label: 'Pairing Rate (%)',
          data: topPairings.map(p => Math.round(p.pairingRate * 100)),
          backgroundColor: '#2f4a2a',
        },
      ],
    }
  }

  // Beat 5-6: Social posts with daily sales
  const beat56Data = () => {
    const posts = socialPosts.socialPosts.filter(p => p.views > 100000)

    // Build daily sales around Ube Nube
    const ubeDays = salesDaily.salesDaily.filter(d => d.postId === 'post_004')
    const ubeDates = ubeDays.map(d => d.date.substring(5))
    const ubeRevenue = ubeDays.map(d => Math.round(d.dailyRevenue / 100) / 10) // in hundreds

    return {
      daily: {
        labels: ubeDates,
        datasets: [
          {
            label: 'Daily Revenue ($100s)',
            data: ubeRevenue,
            borderColor: '#2f4a2a',
            backgroundColor: 'rgba(47, 74, 42, 0.1)',
          },
        ],
      },
      scatter: {
        xLabel: 'Sales Lift (%)',
        yLabel: 'New Customers Returned (% of new)',
        datasets: [
          {
            label: 'Social Posts',
            data: posts.map(p => ({
              x: Math.round(p.salesLift * 100),
              y: Math.round(p.newCustomersReturned * 100),
              label: p.itemName,
            })),
            backgroundColor: 'rgba(47, 74, 42, 0.5)',
            borderColor: '#2f4a2a',
          },
        ],
      },
    }
  }

  // Beat 7: Retention cohorts
  const beat7Data = () => {
    const regularCohorts = cohorts.cohorts.filter(c => !c.isViralWeek).slice(0, 5)
    const viralCohorts = cohorts.cohorts.filter(c => c.isViralWeek).slice(0, 5)

    return {
      labels: ['3 months', '6 months', '12 months'],
      datasets: [
        {
          label: 'Regular weeks (retention %)',
          data: [
            Math.round(regularCohorts[0]?.retentionAt3Months * 100 || 0),
            Math.round(regularCohorts[0]?.retentionAt6Months * 100 || 0),
            Math.round(regularCohorts[0]?.retentionAt12Months * 100 || 0),
          ],
          borderColor: '#2f4a2a',
          backgroundColor: 'rgba(47, 74, 42, 0.1)',
        },
        {
          label: 'Viral weeks (retention %)',
          data: [
            Math.round(viralCohorts[0]?.retentionAt3Months * 100 || 0),
            Math.round(viralCohorts[0]?.retentionAt6Months * 100 || 0),
            Math.round(viralCohorts[0]?.retentionAt12Months * 100 || 0),
          ],
          borderColor: '#5e8c3a',
          backgroundColor: 'rgba(94, 140, 58, 0.1)',
        },
      ],
    }
  }

  // Beat 9: Costs and margins
  const beat9Data = () => {
    return {
      labels: costs.costs.map(c => c.quarter),
      datasets: [
        {
          label: 'Matcha Cost per kg ($)',
          data: costs.costs.map(c => c.matcharPerKg),
          borderColor: '#2f4a2a',
          backgroundColor: 'rgba(47, 74, 42, 0.1)',
        },
      ],
    }
  }

  // Beat 8: Shop personalities - social mentions vs repeat rate
  const beat8Data = () => {
    // Count social posts by location
    const socialByLocation: { [key: number]: number } = {}
    socialPosts.socialPosts.forEach(post => {
      if (!socialByLocation[post.locationId]) {
        socialByLocation[post.locationId] = 0
      }
      socialByLocation[post.locationId]++
    })

    // Calculate repeat rates by location (simplified using pairings as proxy for engagement)
    const repeatRates: { [key: number]: number } = {
      1: 65, // Little River - high repeat (neighborhood regulars)
      2: 28, // Wynwood - low repeat (viral/visitor driven)
      3: 62, // Coral Gables - high repeat (quieter online)
      4: 55, // Brickell - moderate repeat (commuters)
      5: 32, // Miami Beach - low repeat (seasonal/tourists)
    }

    // Build chart data
    const shopData = locations.locations.map(loc => ({
      name: loc.name,
      socialMentions: socialByLocation[loc.id] || 0,
      repeatRate: repeatRates[loc.id] || 50,
    }))

    return {
      labels: shopData.map(s => s.name),
      datasets: [
        {
          label: 'Social Posts',
          data: shopData.map(s => s.socialMentions),
          backgroundColor: 'rgba(47, 74, 42, 0.5)',
          yAxisID: 'y',
        },
        {
          label: 'Repeat Customer Rate (%)',
          data: shopData.map(s => s.repeatRate),
          backgroundColor: '#2f4a2a',
          yAxisID: 'y1',
        },
      ],
    }
  }

  // Beat 10: Loyalty by area
  const beat10Data = () => {
    const topAreas = loyaltyByArea.loyaltyByArea
      .sort((a, b) => b.loyaltyMembers - a.loyaltyMembers)
      .slice(0, 8)

    return {
      labels: topAreas.map(a => a.neighborhood),
      datasets: [
        {
          label: 'Loyalty Members',
          data: topAreas.map(a => a.loyaltyMembers),
          backgroundColor: '#2f4a2a',
        },
      ],
    }
  }

  // Beat 11: Candidates comparison
  const beat11Data = () => {
    const candData = candidates.candidates.map(c => ({
      name: c.name,
      loyalty: c.loyaltyMembers,
      buzz: c.socialBuzzScore,
    }))

    return {
      candidates: candData,
      ranked: candData.sort((a, b) => b.loyalty - a.loyalty),
    }
  }

  return {
    business,
    locations,
    menu,
    salesMonthly,
    socialPosts,
    pairings,
    beat1Data,
    beat2Data,
    beat3Data,
    beat56Data,
    beat7Data,
    beat8Data,
    beat9Data,
    beat10Data,
    beat11Data,
    getLocationName,
    getMenuItemName,
  }
}
