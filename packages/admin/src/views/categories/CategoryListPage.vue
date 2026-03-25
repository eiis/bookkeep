<script setup lang="ts">
import { computed, h, onMounted, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  NButton,
  NDataTable,
  NForm,
  NFormItem,
  NInput,
  NInputNumber,
  NModal,
  NPageHeader,
  NPopconfirm,
  NSpace,
  NTag,
  useMessage,
} from 'naive-ui';
import type { DataTableColumns } from 'naive-ui';
import { categoriesApi, type Category } from '../../api/categories';

const { t } = useI18n();
const message = useMessage();
const loading = ref(false);
const data = ref<Category[]>([]);

const showEditModal = ref(false);
const editLoading = ref(false);
const editForm = reactive({
  id: 0,
  name: '',
  icon: '',
  sortOrder: 0 as number | null,
});

const columns = computed<DataTableColumns<Category>>(() => [
  { title: t('common.id'), key: 'id', width: 70 },
  { title: t('categories.name'), key: 'name', minWidth: 160 },
  { title: t('categories.icon'), key: 'icon', width: 120 },
  {
    title: t('categories.type'),
    key: 'type',
    width: 110,
    render(row) {
      return h(
        NTag,
        {
          type: row.type === 'income' ? 'success' : 'warning',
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
    title: t('categories.scope'),
    key: 'scope',
    width: 140,
    render(row) {
      const systemCategory = row.userId == null;
      return h(
        NTag,
        {
          type: systemCategory ? 'info' : 'default',
          size: 'small',
          round: true,
        },
        {
          default: () =>
            systemCategory ? t('categories.systemDefault') : `User #${row.userId}`,
        },
      );
    },
  },
  { title: t('categories.sort'), key: 'sortOrder', width: 90 },
  {
    title: t('common.actions'),
    key: 'actions',
    width: 150,
    render(row) {
      return h(NSpace, { size: 8 }, () => [
        h(
          NButton,
          {
            text: true,
            type: 'primary',
            size: 'small',
            onClick: () => openEdit(row),
          },
          {
            default: () => t('common.edit'),
          },
        ),
        h(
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
            default: () => t('categories.deleteConfirm'),
          },
        ),
      ]);
    },
  },
]);

async function fetchData() {
  loading.value = true;

  try {
    data.value = await categoriesApi.getCategories();
  } catch (error: any) {
    message.error(error?.message || t('categories.loadFailed'));
  } finally {
    loading.value = false;
  }
}

function openEdit(row: Category) {
  editForm.id = row.id;
  editForm.name = row.name;
  editForm.icon = row.icon;
  editForm.sortOrder = row.sortOrder;
  showEditModal.value = true;
}

async function handleEditSubmit() {
  if (!editForm.name.trim()) {
    message.warning(t('categories.enterName'));
    return;
  }

  editLoading.value = true;

  try {
    await categoriesApi.updateCategory(editForm.id, {
      name: editForm.name.trim(),
      icon: editForm.icon.trim(),
      sortOrder: editForm.sortOrder ?? 0,
    });
    message.success(t('categories.updateSuccess'));
    showEditModal.value = false;
    fetchData();
  } catch (error: any) {
    message.error(error?.message || t('categories.updateFailed'));
  } finally {
    editLoading.value = false;
  }
}

async function handleDelete(id: number) {
  try {
    await categoriesApi.deleteCategory(id);
    message.success(t('categories.deleteSuccess'));
    fetchData();
  } catch (error: any) {
    message.error(error?.message || t('categories.deleteFailed'));
  }
}

onMounted(fetchData);
</script>

<template>
  <div>
    <NPageHeader
      :subtitle="t('categories.subtitle')"
      :title="t('categories.title')"
      style="margin-bottom: 20px;"
    />

    <NDataTable
      :bordered="false"
      :columns="columns"
      :data="data"
      :loading="loading"
      :single-line="false"
      striped
    />

    <NModal
      v-model:show="showEditModal"
      :mask-closable="false"
      preset="card"
      style="width: 460px; border-radius: 12px;"
      :title="t('categories.editTitle')"
    >
      <NForm :model="editForm" label-placement="left" label-width="90">
        <NFormItem :label="t('categories.name')">
          <NInput
            v-model:value="editForm.name"
            :placeholder="t('categories.namePlaceholder')"
          />
        </NFormItem>

        <NFormItem :label="t('categories.icon')">
          <NInput
            v-model:value="editForm.icon"
            :placeholder="t('categories.iconPlaceholder')"
          />
        </NFormItem>

        <NFormItem :label="t('categories.sortOrder')">
          <NInputNumber
            v-model:value="editForm.sortOrder"
            :min="0"
            style="width: 100%;"
          />
        </NFormItem>
      </NForm>

      <template #footer>
        <NSpace justify="end">
          <NButton @click="showEditModal = false">{{ t('common.cancel') }}</NButton>
          <NButton
            :loading="editLoading"
            type="primary"
            @click="handleEditSubmit"
          >
            {{ t('common.save') }}
          </NButton>
        </NSpace>
      </template>
    </NModal>
  </div>
</template>
