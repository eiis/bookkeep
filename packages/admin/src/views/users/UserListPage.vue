<script setup lang="ts">
import { computed, h, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  NButton,
  NDataTable,
  NInput,
  NPageHeader,
  NSpace,
  NTag,
} from 'naive-ui';
import type { DataTableColumns, PaginationProps } from 'naive-ui';
import { usersApi, type User } from '../../api/users';

const router = useRouter();
const { t } = useI18n();
const loading = ref(false);
const keyword = ref('');
const data = ref<User[]>([]);

const pagination = reactive<PaginationProps>({
  page: 1,
  pageSize: 15,
  itemCount: 0,
  showSizePicker: true,
  pageSizes: [10, 15, 20, 50],
  prefix: ({ itemCount }: { itemCount?: number }) => t('common.total', { count: itemCount ?? 0 }),
});

const columns = computed<DataTableColumns<User>>(() => [
  { title: t('common.id'), key: 'id', width: 70 },
  { title: t('users.email'), key: 'email', minWidth: 220, ellipsis: { tooltip: true } },
  { title: t('users.nickname'), key: 'nickname', width: 140 },
  {
    title: t('users.role'),
    key: 'role',
    width: 100,
    render(row) {
      return h(
        NTag,
        {
          type: row.role === 'admin' ? 'error' : 'info',
          size: 'small',
          round: true,
        },
        {
          default: () => (row.role === 'admin' ? t('common.admin') : t('common.user')),
        },
      );
    },
  },
  { title: t('users.transactions'), key: 'transactionCount', width: 120 },
  {
    title: t('users.createdAt'),
    key: 'createdAt',
    width: 180,
    render(row) {
      if (!row.createdAt) {
        return '-';
      }

      const date = new Date(row.createdAt);
      const pad = (value: number) => String(value).padStart(2, '0');

      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
    },
  },
  {
    title: t('common.actions'),
    key: 'actions',
    width: 90,
    render(row) {
      return h(
        NButton,
        {
          text: true,
          type: 'primary',
          size: 'small',
          onClick: () => router.push(`/users/${row.id}`),
        },
        {
          default: () => t('common.view'),
        },
      );
    },
  },
]);

async function fetchData() {
  loading.value = true;

  try {
    const response = await usersApi.getUsers({
      page: pagination.page!,
      limit: pagination.pageSize!,
      search: keyword.value || undefined,
    });

    data.value = response.items;
    pagination.itemCount = response.total;
  } finally {
    loading.value = false;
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

function handleSearch() {
  pagination.page = 1;
  fetchData();
}

onMounted(fetchData);
</script>


<template>
  <div>
    <NPageHeader
      :subtitle="t('users.subtitle')"
      :title="t('users.title')"
      style="margin-bottom: 20px;"
    />

    <NSpace style="margin-bottom: 16px;">
      <NInput
        v-model:value="keyword"
        clearable
        :placeholder="t('users.searchPlaceholder')"
        style="width: 320px;"
        @clear="handleSearch"
        @keydown.enter="handleSearch"
      />
      <NButton type="primary" @click="handleSearch">{{ t('common.search') }}</NButton>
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
