<script setup>
defineProps({
  columns: {
    type: Array,
    default: () => []
  },
  data: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <div class="overflow-x-auto rounded-xl border border-border">
    <table class="w-full border-collapse">
      <thead>
        <slot name="header">
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              class="bg-bg-card px-3 py-4 text-left text-xs uppercase tracking-wide text-text-muted sticky top-0"
              :class="col.class"
            >
              {{ col.label }}
            </th>
          </tr>
        </slot>
      </thead>
      <tbody>
        <slot name="body" :data="data">
          <tr
            v-for="(row, index) in data"
            :key="index"
            class="hover:bg-accent/5 transition-colors"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              class="px-3 py-4 border-t border-border text-sm"
              :class="col.cellClass"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>
        </slot>
      </tbody>
    </table>
  </div>
</template>
