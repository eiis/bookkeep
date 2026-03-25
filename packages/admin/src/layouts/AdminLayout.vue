<script setup lang="ts">
import { computed, h, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  GridOutline,
  LanguageOutline,
  ListOutline,
  LogOutOutline,
  PeopleOutline,
  ReceiptOutline,
} from '@vicons/ionicons5';
import {
  NAvatar,
  NButton,
  NIcon,
  NLayout,
  NLayoutContent,
  NLayoutHeader,
  NLayoutSider,
  NMenu,
  NSpace,
  NText,
} from 'naive-ui';
import type { MenuOption } from 'naive-ui';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const route = useRoute();
const { t, locale } = useI18n();
const authStore = useAuthStore();
const collapsed = ref(false);

const activeKey = computed(() => {
  const path = route.path;

  if (path.startsWith('/users')) {
    return '/users';
  }

  if (path.startsWith('/transactions')) {
    return '/transactions';
  }

  if (path.startsWith('/categories')) {
    return '/categories';
  }

  return '/dashboard';
});

const pageTitle = computed(() => {
  const titleKey = route.meta.titleKey as string | undefined;
  return titleKey ? t(titleKey) : String(route.meta.title || 'Admin');
});

function renderIcon(icon: any) {
  return () => h(NIcon, null, { default: () => h(icon) });
}

const menuOptions = computed<MenuOption[]>(() => [
  {
    label: t('menu.dashboard'),
    key: '/dashboard',
    icon: renderIcon(GridOutline),
  },
  {
    label: t('menu.users'),
    key: '/users',
    icon: renderIcon(PeopleOutline),
  },
  {
    label: t('menu.transactions'),
    key: '/transactions',
    icon: renderIcon(ReceiptOutline),
  },
  {
    label: t('menu.categories'),
    key: '/categories',
    icon: renderIcon(ListOutline),
  },
]);

function handleMenuUpdate(key: string) {
  router.push(key);
}

function toggleLocale() {
  const next = locale.value === 'zh-CN' ? 'en' : 'zh-CN';
  locale.value = next;
  localStorage.setItem('locale', next);
}

function handleLogout() {
  authStore.logout();
}

onMounted(() => {
  if (!authStore.user && authStore.token) {
    authStore.fetchProfile();
  }
});
</script>

<template>
  <NLayout has-sider style="height: 100vh;">
    <NLayoutSider
      :collapsed="collapsed"
      :collapsed-icon-size="22"
      :collapsed-width="64"
      :native-scrollbar="false"
      :width="220"
      bordered
      collapse-mode="width"
      show-trigger
      style="background: linear-gradient(180deg, #132238 0%, #1b3553 100%);"
      @collapse="collapsed = true"
      @expand="collapsed = false"
    >
      <div class="sider-logo">
        <div class="logo-mark">$</div>
        <span v-if="!collapsed" class="sider-title">Bookkeeping Admin</span>
      </div>

      <NMenu
        :collapsed="collapsed"
        :collapsed-icon-size="22"
        :collapsed-width="64"
        :indent="24"
        :options="menuOptions"
        :value="activeKey"
        style="--n-item-text-color: rgba(255,255,255,0.72); --n-item-text-color-active: #8fe3c5; --n-item-text-color-hover: #fff; --n-item-icon-color: rgba(255,255,255,0.56); --n-item-icon-color-active: #8fe3c5; --n-item-icon-color-hover: #fff; --n-item-color-active: rgba(143,227,197,0.12); --n-item-color-hover: rgba(255,255,255,0.06);"
        @update:value="handleMenuUpdate"
      />
    </NLayoutSider>

    <NLayout>
      <NLayoutHeader class="header" bordered>
        <NText strong class="header-title">
          {{ pageTitle }}
        </NText>

        <NSpace :size="16" align="center">
          <NSpace :size="8" align="center">
            <NAvatar round size="small" style="background-color: #2080f0;">
              {{ authStore.user?.nickname?.charAt(0) || 'A' }}
            </NAvatar>
            <NText depth="3">
              {{ authStore.user?.nickname || authStore.user?.email || 'Admin' }}
            </NText>
          </NSpace>

          <NButton text style="color: #64748b;" @click="toggleLocale">
            <template #icon>
              <NIcon :component="LanguageOutline" />
            </template>
            {{ locale === 'zh-CN' ? 'EN' : '中文' }}
          </NButton>

          <NButton text style="color: #64748b;" @click="handleLogout">
            <template #icon>
              <NIcon :component="LogOutOutline" />
            </template>
            {{ t('common.signOut') }}
          </NButton>
        </NSpace>
      </NLayoutHeader>

      <NLayoutContent
        :native-scrollbar="false"
        style="padding: 24px; background: #f4f7fb;"
      >
        <router-view />
      </NLayoutContent>
    </NLayout>
  </NLayout>
</template>

<style scoped>
.sider-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 64px;
  padding: 0 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.logo-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, #8fe3c5 0%, #58a6ff 100%);
  color: #0f172a;
  font-weight: 700;
}

.sider-title {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 24px;
  background: #fff;
}

.header-title {
  font-size: 18px;
  color: #0f172a;
}
</style>
