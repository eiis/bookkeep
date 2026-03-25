<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  NCard,
  NGrid,
  NGridItem,
  NIcon,
  NPageHeader,
  NSpin,
  NStatistic,
} from 'naive-ui';
import {
  PeopleOutline,
  ReceiptOutline,
  TodayOutline,
  TrendingDownOutline,
  TrendingUpOutline,
} from '@vicons/ionicons5';
import { dashboardApi, type DashboardData } from '../../api/dashboard';

const { t } = useI18n();
const loading = ref(true);
const data = ref<DashboardData>({
  totalUsers: 0,
  totalTransactions: 0,
  todayTransactions: 0,
  monthlyIncome: 0,
  monthlyExpense: 0,
});

function formatMoney(value: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

onMounted(async () => {
  try {
    data.value = await dashboardApi.getDashboard();
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <NPageHeader
      :subtitle="t('dashboard.subtitle')"
      :title="t('dashboard.title')"
      style="margin-bottom: 24px;"
    />

    <NSpin :show="loading">
      <NGrid :cols="5" :x-gap="16" :y-gap="16" item-responsive responsive="screen">
        <NGridItem span="5 m:1">
          <NCard :bordered="false" class="stat-card">
            <div class="stat-card-inner">
              <div class="stat-icon" style="background: rgba(32,128,240,0.12); color: #2080f0;">
                <NIcon :component="PeopleOutline" :size="28" />
              </div>
              <NStatistic :label="t('dashboard.users')" :value="data.totalUsers" />
            </div>
          </NCard>
        </NGridItem>

        <NGridItem span="5 m:1">
          <NCard :bordered="false" class="stat-card">
            <div class="stat-card-inner">
              <div class="stat-icon" style="background: rgba(99,226,183,0.12); color: #18a058;">
                <NIcon :component="ReceiptOutline" :size="28" />
              </div>
              <NStatistic :label="t('dashboard.transactions')" :value="data.totalTransactions" />
            </div>
          </NCard>
        </NGridItem>

        <NGridItem span="5 m:1">
          <NCard :bordered="false" class="stat-card">
            <div class="stat-card-inner">
              <div class="stat-icon" style="background: rgba(240,160,32,0.12); color: #f0a020;">
                <NIcon :component="TodayOutline" :size="28" />
              </div>
              <NStatistic :label="t('dashboard.today')" :value="data.todayTransactions" />
            </div>
          </NCard>
        </NGridItem>

        <NGridItem span="5 m:1">
          <NCard :bordered="false" class="stat-card">
            <div class="stat-card-inner">
              <div class="stat-icon" style="background: rgba(24,160,88,0.12); color: #18a058;">
                <NIcon :component="TrendingUpOutline" :size="28" />
              </div>
              <NStatistic :label="t('dashboard.monthlyIncome')">
                <template #default>
                  <span style="color: #18a058;">$ {{ formatMoney(data.monthlyIncome) }}</span>
                </template>
              </NStatistic>
            </div>
          </NCard>
        </NGridItem>

        <NGridItem span="5 m:1">
          <NCard :bordered="false" class="stat-card">
            <div class="stat-card-inner">
              <div class="stat-icon" style="background: rgba(208,48,80,0.12); color: #d03050;">
                <NIcon :component="TrendingDownOutline" :size="28" />
              </div>
              <NStatistic :label="t('dashboard.monthlyExpense')">
                <template #default>
                  <span style="color: #d03050;">$ {{ formatMoney(data.monthlyExpense) }}</span>
                </template>
              </NStatistic>
            </div>
          </NCard>
        </NGridItem>
      </NGrid>
    </NSpin>
  </div>
</template>

<style scoped>
.stat-card {
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);
}

.stat-card-inner {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  flex-shrink: 0;
}
</style>
