<script setup lang="ts">
import { computed, h, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  NCard,
  NDataTable,
  NDescriptions,
  NDescriptionsItem,
  NGrid,
  NGridItem,
  NPageHeader,
  NSpin,
  NStatistic,
  NTag,
} from 'naive-ui';
import type { DataTableColumns } from 'naive-ui';
import { usersApi, type UserDetail, type UserTransaction } from '../../api/users';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const loading = ref(true);
const detail = ref<UserDetail | null>(null);

const userId = Number(route.params.id);

const recentTransactions = computed(() => detail.value?.recentTransactions ?? []);

function formatMoney(value: number | string | undefined): string {
  if (value == null) {
    return '0.00';
  }

  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatTime(value: string | undefined): string {
  if (!value) {
    return '-';
  }

  const date = new Date(value);
  const pad = (part: number) => String(part).padStart(2, '0');

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const transactionColumns = computed<DataTableColumns<UserTransaction>>(() => [
  { title: t('common.id'), key: 'id', width: 70 },
  {
    title: t('transactions.type'),
    key: 'type',
    width: 90,
    render(row) {
      return h(
        NTag,
        {
          type: row.type === 'income' ? 'success' : 'error',
          size: 'small',
          round: true,
        },
        {
          default: () => (row.type === 'income' ? t('common.income') : t('common.expense')),
        },
      );
    },
  },
  {
    title: t('transactions.category'),
    key: 'category',
    width: 140,
    render(row) {
      return row.category?.name || '-';
    },
  },
  {
    title: t('transactions.amount'),
    key: 'amount',
    width: 140,
    render(row) {
      const positive = row.type === 'income';
      return h(
        'span',
        {
          style: {
            color: positive ? '#18a058' : '#d03050',
            fontWeight: 600,
          },
        },
        `${positive ? '+' : '-'} CNY ${formatMoney(row.amount)}`,
      );
    },
  },
  { title: t('transactions.date'), key: 'date', width: 120 },
  {
    title: t('transactions.note'),
    key: 'note',
    ellipsis: { tooltip: true },
  },
]);

onMounted(async () => {
  try {
    detail.value = await usersApi.getUserDetail(userId);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <NPageHeader
      :subtitle="detail?.email || ''"
      :title="t('userDetail.title')"
      style="margin-bottom: 24px;"
      @back="router.push('/users')"
    />

    <NSpin :show="loading">
      <template v-if="detail">
        <NCard :bordered="false" style="margin-bottom: 16px; border-radius: 12px;">
          <NDescriptions :column="3" bordered label-placement="left">
            <NDescriptionsItem :label="t('common.id')">{{ detail.id }}</NDescriptionsItem>
            <NDescriptionsItem :label="t('users.email')">{{ detail.email }}</NDescriptionsItem>
            <NDescriptionsItem :label="t('users.nickname')">{{ detail.nickname }}</NDescriptionsItem>
            <NDescriptionsItem :label="t('users.role')">
              <NTag :type="detail.role === 'admin' ? 'error' : 'info'" round size="small">
                {{ detail.role === 'admin' ? t('common.admin') : t('common.user') }}
              </NTag>
            </NDescriptionsItem>
            <NDescriptionsItem :label="t('users.transactions')">
              {{ detail.stats.transactionCount }}
            </NDescriptionsItem>
            <NDescriptionsItem :label="t('users.createdAt')">
              {{ formatTime(detail.createdAt) }}
            </NDescriptionsItem>
          </NDescriptions>
        </NCard>

        <NGrid :cols="3" :x-gap="16" :y-gap="16" style="margin-bottom: 16px;">
          <NGridItem>
            <NCard :bordered="false" style="border-radius: 12px;">
              <NStatistic :label="t('userDetail.totalIncome')">
                <template #default>
                  <span style="color: #18a058;">
                    CNY {{ formatMoney(detail.stats.totalIncome) }}
                  </span>
                </template>
              </NStatistic>
            </NCard>
          </NGridItem>

          <NGridItem>
            <NCard :bordered="false" style="border-radius: 12px;">
              <NStatistic :label="t('userDetail.totalExpense')">
                <template #default>
                  <span style="color: #d03050;">
                    CNY {{ formatMoney(detail.stats.totalExpense) }}
                  </span>
                </template>
              </NStatistic>
            </NCard>
          </NGridItem>

          <NGridItem>
            <NCard :bordered="false" style="border-radius: 12px;">
              <NStatistic
                :value="detail.stats.transactionCount"
                :label="t('userDetail.transactionCount')"
              />
            </NCard>
          </NGridItem>
        </NGrid>

        <NCard
          :bordered="false"
          :title="t('userDetail.recentTransactions')"
          style="border-radius: 12px;"
        >
          <NDataTable
            :bordered="false"
            :columns="transactionColumns"
            :data="recentTransactions"
            :single-line="false"
            striped
          />
        </NCard>
      </template>
    </NSpin>
  </div>
</template>
