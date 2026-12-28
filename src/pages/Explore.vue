<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useMatchitaData } from '../composables/useMatchitaData'

const router = useRouter()
const { salesMonthly, locations, menu } = useMatchitaData()

// Filters
const selectedShop = ref<string>('all')
const startDate = ref<string>('')
const endDate = ref<string>('')
const selectedCategory = ref<string>('all')

// Sorting
const sortField = ref<string>('month')
const sortDirection = ref<'asc' | 'desc'>('asc')

// Get categories from menu items
const categories = computed(() => {
  const cats = new Set<string>()
  menu.menu.forEach(item => {
    if (item.category) cats.add(item.category)
  })
  return Array.from(cats).sort()
})

// Map items to categories
const getItemCategory = (itemId: string) => {
  return menu.menu.find(m => m.id === itemId)?.category || 'other'
}

// Filter data
const filteredData = computed(() => {
  let data = salesMonthly.salesMonthly || []

  if (selectedShop.value !== 'all') {
    data = data.filter(item => item.locationId.toString() === selectedShop.value)
  }

  if (startDate.value) {
    data = data.filter(item => item.month >= startDate.value)
  }

  if (endDate.value) {
    data = data.filter(item => item.month <= endDate.value)
  }

  if (selectedCategory.value !== 'all') {
    data = data.filter(item => getItemCategory(item.itemId) === selectedCategory.value)
  }

  return data
})

// Sort data
const sortedData = computed(() => {
  const sorted = [...filteredData.value]

  sorted.sort((a, b) => {
    let aVal: any = a[sortField.value as keyof typeof a]
    let bVal: any = b[sortField.value as keyof typeof b]

    if (sortField.value === 'revenue' || sortField.value === 'units') {
      aVal = Number(aVal)
      bVal = Number(bVal)
    }

    if (aVal < bVal) return sortDirection.value === 'asc' ? -1 : 1
    if (aVal > bVal) return sortDirection.value === 'asc' ? 1 : -1
    return 0
  })

  return sorted
})

const hasFilters = computed(() => selectedShop.value !== 'all' || startDate.value || endDate.value || selectedCategory.value !== 'all')

const clearFilters = () => {
  selectedShop.value = 'all'
  startDate.value = ''
  endDate.value = ''
  selectedCategory.value = 'all'
}

const toggleSort = (field: string) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortDirection.value = 'asc'
  }
}

const getSortIndicator = (field: string) => {
  if (sortField.value !== field) return ''
  return sortDirection.value === 'asc' ? ' ↑' : ' ↓'
}

const getLocationName = (id: number) => {
  return locations.locations.find(l => l.id === id)?.name || `Location ${id}`
}

const goHome = () => router.push('/')
const goAbout = () => router.push('/about')
</script>

<template>
  <div class="explore-page">
    <!-- Header -->
    <header class="explore-header">
      <div class="header-content">
        <div class="nav-top">
          <button class="nav-link" @click="goHome">← Back to story</button>
          <button class="nav-link" @click="goAbout">About this data</button>
        </div>
        <h1>Explore the Data</h1>
        <p class="subtitle">Filter by shop, date range, or category to discover patterns in Matchita's sales</p>
      </div>
    </header>

    <!-- Filters -->
    <div class="filters-section">
      <div class="filters-container">
        <div class="filter-group">
          <label for="shop">Shop</label>
          <select v-model="selectedShop" id="shop" class="filter-select">
            <option value="all">All shops</option>
            <option v-for="location in locations.locations" :key="location.id" :value="location.id.toString()">
              {{ location.name }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label for="start-date">Start date</label>
          <input v-model="startDate" type="month" id="start-date" class="filter-input" />
        </div>

        <div class="filter-group">
          <label for="end-date">End date</label>
          <input v-model="endDate" type="month" id="end-date" class="filter-input" />
        </div>

        <div class="filter-group">
          <label for="category">Category</label>
          <select v-model="selectedCategory" id="category" class="filter-select">
            <option value="all">All categories</option>
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <button v-if="hasFilters" class="clear-btn" @click="clearFilters">
          Clear filters
        </button>
      </div>
    </div>

    <!-- Results -->
    <div class="results-section">
      <div class="results-container">
        <div v-if="filteredData.length === 0" class="no-results">
          <div class="no-results-icon">📊</div>
          <h2>No data matches your filters</h2>
          <p v-if="hasFilters">Try adjusting your filters or <button class="link-btn" @click="clearFilters">clear all filters</button> to see more data.</p>
          <p v-else>No data available for the selected criteria.</p>
        </div>

        <div v-else class="results-grid">
          <div class="results-info">
            <p>Showing <strong>{{ filteredData.length }}</strong> results <span v-if="filteredData.length > 50"> (displaying first 50)</span></p>
            <button v-if="hasFilters" class="text-link" @click="clearFilters">Clear filters</button>
          </div>

          <table class="results-table">
            <thead>
              <tr>
                <th class="sortable" @click="toggleSort('month')">Month{{ getSortIndicator('month') }}</th>
                <th class="sortable" @click="toggleSort('locationId')">Shop{{ getSortIndicator('locationId') }}</th>
                <th class="sortable" @click="toggleSort('itemId')">Item{{ getSortIndicator('itemId') }}</th>
                <th class="sortable" @click="toggleSort('units')">Units{{ getSortIndicator('units') }}</th>
                <th class="sortable" @click="toggleSort('revenue')">Revenue{{ getSortIndicator('revenue') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, idx) in sortedData.slice(0, 50)" :key="idx">
                <td>{{ row.month }}</td>
                <td>{{ getLocationName(row.locationId) }}</td>
                <td class="item-cell">{{ row.itemId }}</td>
                <td class="number-cell">{{ row.units }}</td>
                <td class="number-cell">${{ (row.revenue / 1000).toFixed(1) }}k</td>
              </tr>
            </tbody>
          </table>

          <div v-if="filteredData.length > 50" class="pagination-note">
            Showing first 50 of {{ filteredData.length }} results. <router-link to="/about">Learn more about this data.</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.explore-page {
  background-color: var(--color-neutral-0);
  color: var(--color-neutral-900);
  min-height: 100vh;
}

.explore-header {
  background: linear-gradient(135deg, var(--matcha-600), var(--matcha-900));
  color: white;
  padding: var(--space-24) var(--space-6);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
}

.nav-top {
  display: flex;
  gap: var(--space-4);
  margin-bottom: var(--space-12);
  font-size: var(--font-size-sm);
}

.nav-link {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-size: var(--font-size-sm);
  transition: background 0.2s;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.3);
}

.explore-header h1 {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-5xl);
  font-family: var(--font-family-serif);
}

.subtitle {
  margin: 0;
  font-size: var(--font-size-lg);
  opacity: 0.95;
}

.filters-section {
  background-color: var(--color-neutral-50);
  padding: var(--space-12) var(--space-6);
  border-bottom: 1px solid var(--color-neutral-200);
}

.filters-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-6);
  align-items: flex-end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.filter-group label {
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-sm);
  color: var(--color-neutral-700);
}

.filter-select,
.filter-input {
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-neutral-300);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-family: inherit;
  color: var(--color-neutral-900);
}

.filter-select:focus,
.filter-input:focus {
  outline: none;
  border-color: var(--matcha-600);
  box-shadow: 0 0 0 2px rgba(94, 140, 58, 0.1);
}

.clear-btn {
  background-color: white;
  color: var(--matcha-600);
  border: 1px solid var(--matcha-600);
  padding: var(--space-2) var(--space-6);
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all 0.2s;
}

.clear-btn:hover {
  background-color: var(--matcha-100);
}

.results-section {
  padding: var(--space-12) var(--space-6);
}

.results-container {
  max-width: 1200px;
  margin: 0 auto;
}

.no-results {
  text-align: center;
  padding: var(--space-24) var(--space-6);
  background-color: var(--color-neutral-50);
  border-radius: var(--radius-lg);
}

.no-results-icon {
  font-size: 64px;
  margin-bottom: var(--space-6);
}

.no-results h2 {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-2xl);
  color: var(--color-neutral-700);
}

.no-results p {
  margin: var(--space-2) 0;
  color: var(--color-neutral-600);
  font-size: var(--font-size-base);
}

.link-btn {
  background: none;
  border: none;
  color: var(--matcha-600);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  text-decoration: underline;
  padding: 0;
  font-size: inherit;
}

.link-btn:hover {
  color: var(--matcha-900);
}

.results-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-neutral-200);
}

.results-info p {
  margin: 0;
  color: var(--color-neutral-600);
  font-size: var(--font-size-sm);
}

.text-link {
  background: none;
  border: none;
  color: var(--matcha-600);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  font-size: var(--font-size-sm);
  text-decoration: underline;
}

.text-link:hover {
  color: var(--matcha-900);
}

.results-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: var(--space-12);
}

.results-table thead {
  background-color: var(--color-neutral-100);
  border-bottom: 2px solid var(--matcha-300);
}

.results-table th {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-sm);
  color: var(--matcha-900);
}

.results-table th.sortable {
  cursor: pointer;
  user-select: none;
  transition: background-color 0.2s;
}

.results-table th.sortable:hover {
  background-color: rgba(94, 140, 58, 0.1);
}

.results-table td {
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-neutral-200);
  font-size: var(--font-size-sm);
}

.results-table td.number-cell {
  text-align: right;
  font-family: 'Monaco', 'Courier New', monospace;
}

.results-table td.item-cell {
  font-size: var(--font-size-xs);
  color: var(--color-neutral-600);
  font-weight: var(--font-weight-medium);
}

.results-table tbody tr:hover {
  background-color: var(--color-neutral-50);
}

.pagination-note {
  text-align: center;
  color: var(--color-neutral-600);
  font-size: var(--font-size-sm);
  padding: var(--space-6);
  background-color: var(--color-neutral-50);
  border-radius: var(--radius-md);
}

.pagination-note a {
  color: var(--matcha-600);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
}

.pagination-note a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .explore-header h1 {
    font-size: var(--font-size-3xl);
  }

  .filters-container {
    grid-template-columns: 1fr;
  }

  .results-table {
    font-size: var(--font-size-xs);
  }

  .results-table th,
  .results-table td {
    padding: var(--space-2);
  }
}
</style>
