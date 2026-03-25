<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  NAlert,
  NButton,
  NCard,
  NCheckbox,
  NForm,
  NFormItem,
  NInput,
  useMessage,
} from 'naive-ui';
import { useAuthStore } from '../../stores/auth';

const REMEMBER_KEY = 'admin_remember_account';

const router = useRouter();
const route = useRoute();
const { t } = useI18n();
const authStore = useAuthStore();
const message = useMessage();

const formData = ref({
  email: '',
  password: '',
});
const rememberAccount = ref(false);
const loading = ref(false);
const errorMsg = ref('');

onMounted(() => {
  const saved = localStorage.getItem(REMEMBER_KEY);

  if (!saved) {
    return;
  }

  try {
    const { email, password } = JSON.parse(saved);
    formData.value.email = email || '';
    formData.value.password = password || '';
    rememberAccount.value = true;
  } catch {
    localStorage.removeItem(REMEMBER_KEY);
  }
});

async function handleLogin() {
  if (!formData.value.email || !formData.value.password) {
    errorMsg.value = t('login.enterEmailAndPassword');
    return;
  }

  loading.value = true;
  errorMsg.value = '';

  try {
    await authStore.login(formData.value.email, formData.value.password);

    if (rememberAccount.value) {
      localStorage.setItem(
        REMEMBER_KEY,
        JSON.stringify({
          email: formData.value.email,
          password: formData.value.password,
        }),
      );
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }

    message.success(t('login.signInSuccess'));
    const redirect = (route.query.redirect as string) || '/dashboard';
    router.push(redirect);
  } catch (error: any) {
    errorMsg.value = error?.message || t('login.signInFailed');
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login-container">
    <div class="login-wrapper">
      <NCard class="login-card" :bordered="false">
        <div class="login-header">
          <h1 class="login-title">{{ t('login.title') }}</h1>
          <p class="login-subtitle">{{ t('login.subtitle') }}</p>
        </div>

        <NAlert
          v-if="errorMsg"
          closable
          style="margin-bottom: 20px;"
          type="error"
          @close="errorMsg = ''"
        >
          {{ errorMsg }}
        </NAlert>

        <NForm @submit.prevent="handleLogin">
          <NFormItem :label="t('login.email')" :show-feedback="false" style="margin-bottom: 20px;">
            <NInput
              v-model:value="formData.email"
              :disabled="loading"
              :placeholder="t('login.emailPlaceholder')"
              size="large"
              @keydown.enter="handleLogin"
            />
          </NFormItem>

          <NFormItem :label="t('login.password')" :show-feedback="false" style="margin-bottom: 16px;">
            <NInput
              v-model:value="formData.password"
              :disabled="loading"
              :placeholder="t('login.passwordPlaceholder')"
              show-password-on="click"
              size="large"
              type="password"
              @keydown.enter="handleLogin"
            />
          </NFormItem>

          <div style="margin-bottom: 24px;">
            <NCheckbox v-model:checked="rememberAccount">
              {{ t('login.rememberAccount') }}
            </NCheckbox>
          </div>

          <NButton
            block
            :loading="loading"
            size="large"
            style="height: 44px; font-size: 16px;"
            type="primary"
            @click="handleLogin"
          >
            {{ t('login.signIn') }}
          </NButton>
        </NForm>
      </NCard>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #10233d 0%, #1d3d62 45%, #1f7a8c 100%);
  position: relative;
  overflow: hidden;
}

.login-container::before {
  content: '';
  position: absolute;
  top: -180px;
  right: -100px;
  width: 560px;
  height: 560px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(143, 227, 197, 0.18) 0%, transparent 70%);
}

.login-container::after {
  content: '';
  position: absolute;
  bottom: -140px;
  left: -40px;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(88, 166, 255, 0.16) 0%, transparent 70%);
}

.login-wrapper {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 420px;
  padding: 20px;
}

.login-card {
  border-radius: 16px;
  padding: 20px 12px;
  box-shadow: 0 16px 50px rgba(15, 23, 42, 0.28);
}

.login-header {
  margin-bottom: 28px;
  text-align: center;
}

.login-title {
  margin: 0 0 8px;
  color: #0f172a;
  font-size: 28px;
  font-weight: 700;
}

.login-subtitle {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}
</style>
