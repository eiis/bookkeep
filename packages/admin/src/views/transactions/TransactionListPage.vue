<script setup lang="ts">
import { computed, h, onMounted, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  NButton,
  NDataTable,
  NInputNumber,
  NPageHeader,
  NPopconfirm,
  NSelect,
  NSpace,
  NTag,
  useMessage,
} from 'naive-ui';
import type { DataTableColumns, PaginationProps } from 'naive-ui';
import {
  transactionsApi,
  type PaginatedResponse,
  type TransactionItem,
} from '../../api/transactions';

const { t } = useI18n();
const message = useMessage();
const loading = ref(false);
const data = ref<TransactionItem[]>([]);

const filters = reactive({
  userId: undefined as number | undefined,
  type: 'all' as 'all' | 'income' | 'expense',
  year: new Date().getFullYear() as number | undefined,
  month: new Date().getMonth() + 1,
});

const pagination = reactive<PaginationProps>({
  page: 1,
  pageSize: 15,
  itemCount: 0,
  showSizePicker: true,
  pageSizes: [10, 15, 20, 50],
  prefix: ({ itemCount }: { itemCount?: number }) => t('common.total', { count: itemCount ?? 0 }),
});

const typeOptions = computed(() => [
  { label: t('common.all'), value: 'all' },
  { label: t('common.income'), value: 'income' },
  { label: t('common.expense'), value: 'expense' },
]);

const yearOptions = Array.from({ length: 5 }, (_, index) => {
  const year = new Date().getFullYear() - index;
  return { label: String(year), value: year };
});

const monthOptions = Array.from({ length: 12 }, (_, index) => ({
  label: String(index + 1),
  value: index + 1,
}));

const columns = computed<DataTableColumns<TransactionItem>>(() => [
  { title: t('common.id'), key: 'id', width: 70 },
  {
    title: t('transactions.user'),
    key: 'user',
    width: 160,
    render(row) {
      return row.user?.nickname || row.user?.email || '-';
    },
  },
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
        `${positive ? '+' : '-'} CNY ${Number(row.amount).toFixed(2)}`,
      );
    },
  },
  { title: t('transactions.date'), key: 'date', width: 120 },
  {
    title: t('transactions.note'),
    key: 'note',
    minWidth: 140,
    ellipsis: { tooltip: true },
  },
  {
    title: t('common.actions'),
    key: 'actions',
    width: 100,
    render(row) {
      return h(
        NPopconfirm,
        {
          onPositiveClick: () => handleDelete(row.id),
        },
        {
          trigger: () =>
            h(
              NButton,
              {
                text: true,
                type: 'error',
                size: 'small',
              },
              {
                default: () => t('common.delete'),
              },
            ),
          default: () => t('transactions.deleteConfirm'),
        },
      );
    },
  },
]);

async function fetchData() {
  loading.value = true;

  try {
    const response = (await transactionsApi.getTransactions({
      page: pagination.page!,
      limit: pagination.pageSize!,
      userId: filters.userId,
      type: filters.type === 'all' ? undefined : filters.type,
      year: filters.year,
      month: filters.month,
    })) as PaginatedResponse<TransactionItem>;

    data.value = response.items;
    pagination.itemCount = response.total;
  } finally {
    loading.value = false;
  }
}

async function handleDelete(id: number) {
  try {
    await transactionsApi.deleteTransaction(id);
    message.success(t('transactions.deleteSuccess'));
    fetchData();
  } catch (error: any) {
    message.error(error?.message || t('transactions.deleteFailed'));
  }
}

function handlePageChange(page: number) {
  pagination.page = page;
  fetchData();
}

function handlePageSizeChange(pageSize: number) {
  pagination.pageSize = pageSize;
  pagination.page = 1;
  fetchData();
}

function handleFilter() {
  pagination.page = 1;
  fetchData();
}

onMounted(fetchData);
</script>

<template>
  <div>
    <NPageHeader
      :subtitle="t('transactions.subtitle')"
      :title="t('transactions.title')"
      style="margin-bottom: 20px;"
    />

    <NSpace :wrap="true" style="margin-bottom: 16px;">
      <NInputNumber
        v-model:value="filters.userId"
        :show-button="false"
        clearable
        :placeholder="t('transactions.userId')"
        style="width: 140px;"
      />
      <NSelect
        v-model:value="filters.type"
        :options="typeOptions"
        style="width: 140px;"
      />
      <NSelect
        v-model:value="filters.year"
        :options="yearOptions"
        clearable
        :placeholder="t('common.year')"
        style="width: 120px;"
      />
      <NSelect
        v-model:value="filters.month"
        :options="monthOptions"
        clearable
        :placeholder="t('common.month')"
        style="width: 120px;"
      />
      <NButton type="primary" @click="handleFilter">{{ t('common.applyFilters') }}</NButton>
    </NSpace>

    <NDataTable
      :bordered="false"
      :columns="columns"
      :data="data"
      :loading="loading"
      :pagination="pagination"
      :remote="true"
      :single-line="false"
      striped
      @update:page="handlePageChange"
      @update:page-size="handlePageSizeChange"
    />
  </div>
</template>
