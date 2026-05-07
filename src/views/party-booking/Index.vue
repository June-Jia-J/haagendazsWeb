<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import { usePartyStore } from '@/stores/party'
import { useStoresStore } from '@/stores/stores'
import { validatePhone } from '@/utils/validate'
import type { PartyBookingForm } from '@/api/party'
import { PARTY_PAGE_IMAGE } from '@/constants/productImages'

function onImgError(e: Event) {
  const el = e.target as HTMLImageElement
  if (el) el.style.display = 'none'
}

const formRef = ref<FormInstance>()
const submitLoading = ref(false)
const partyStore = usePartyStore()
const storesStore = useStoresStore()

const form = reactive<PartyBookingForm>({
  contactName: '',
  phone: '',
  partyDate: '',
  partySize: 10,
  storeId: '',
  remark: '',
})

const storeOptions = ref<{ id: string; name: string }[]>([])

const rules: FormRules = {
  contactName: [
    { required: true, message: '请输入联系人姓名', trigger: 'blur' },
    { min: 1, max: 50, message: '姓名长度 1-50 个字符', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        const ret = validatePhone(value)
        if (ret === true) callback()
        else callback(new Error(ret))
      },
      trigger: 'blur',
    },
  ],
  partyDate: [
    { required: true, message: '请选择派对日期', trigger: 'change' },
  ],
  partySize: [
    { required: true, message: '请选择派对人数', trigger: 'change' },
    { type: 'number', min: 1, max: 30, message: '人数范围为 1-30', trigger: 'blur' },
  ],
  storeId: [
    { required: true, message: '请选择门店', trigger: 'change' },
  ],
}

function disabledDate(date: Date) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date.getTime() < today.getTime()
}

async function onSubmit() {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
    doSubmit()
  })
}

async function doSubmit() {
  submitLoading.value = true
  try {
    const result = await partyStore.submitBooking(form)
    if (result.success) {
      ElMessage.success(result.message || '预订提交成功')
      formRef.value?.resetFields()
    } else {
      ElMessage.error(result.message || '提交失败，请稍后重试')
    }
  } catch (e) {
    ElMessage.error('提交失败，请稍后重试')
  } finally {
    submitLoading.value = false
  }
}

onMounted(() => {
  storesStore.fetchStores()
  storeOptions.value = storesStore.list.map((s) => ({ id: s.id, name: s.name }))
})
</script>

<template>
  <section class="page-party-booking">
    <div class="page-container page-container--booking">
      <div class="page-banner">
        <img
          :src="PARTY_PAGE_IMAGE.path"
          :alt="PARTY_PAGE_IMAGE.name"
          @error="onImgError"
        >
      </div>
      <h1 class="page-title">生日派对预订</h1>
      <el-card class="form-card" shadow="hover">
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="120px"
          size="large"
          class="booking-form"
        >
          <el-form-item label="联系人姓名" prop="contactName">
            <el-input v-model="form.contactName" placeholder="请输入联系人姓名" clearable />
          </el-form-item>
          <el-form-item label="联系电话" prop="phone">
            <el-input v-model="form.phone" placeholder="请输入手机或固话" clearable />
          </el-form-item>
          <el-form-item label="派对日期" prop="partyDate">
            <el-date-picker
              v-model="form.partyDate"
              type="date"
              placeholder="请选择派对日期"
              value-format="YYYY-MM-DD"
              :disabled-date="disabledDate"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="派对人数" prop="partySize">
            <el-input-number
              v-model="form.partySize"
              :min="1"
              :max="30"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="选择门店" prop="storeId">
            <el-select
              v-model="form.storeId"
              placeholder="请选择门店"
              clearable
              style="width: 100%"
            >
              <el-option
                v-for="s in storeOptions"
                :key="s.id"
                :label="s.name"
                :value="s.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="form.remark"
              type="textarea"
              :rows="3"
              placeholder="选填，如特殊需求"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="submitLoading"
              class="submit-btn"
              @click="onSubmit"
            >
              提交预订
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.page-party-booking {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.page-container--booking {
  max-width: $content-narrow;
  padding-left: $spacing-lg;
  padding-right: $spacing-lg;
  @media (max-width: 768px) {
    padding-left: $spacing-md;
    padding-right: $spacing-md;
  }
  @media (max-width: 480px) {
    padding-left: 16px;
    padding-right: 16px;
  }
}

.page-banner {
  width: 100%;
  max-width: 640px;
  margin: 0 auto $spacing-lg;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  background: $color-border-light;
  aspect-ratio: 16 / 6;
  height: 200px;
  box-sizing: border-box;
  @media (max-width: 480px) {
    height: 160px;
    margin-bottom: $spacing-md;
    max-width: 100%;
  }
  img {
    width: 100%;
    height: 100%;
    max-width: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    vertical-align: middle;
  }
}

.form-card {
  padding: $spacing-xl;
  box-sizing: border-box;
  overflow: visible;
  @media (max-width: 768px) {
    padding: $spacing-lg;
  }
  @media (max-width: 480px) {
    padding: 16px;
  }
}

.booking-form {
  padding: $spacing-sm 0 0;
}
.booking-form :deep(.el-form-item) {
  @media (max-width: 480px) {
    margin-bottom: $spacing-md;
  }
}
@media (max-width: 480px) {
  .booking-form :deep(.el-form-item) {
    flex-direction: column;
    align-items: stretch;
  }
  .booking-form :deep(.el-form-item__label) {
    min-height: auto;
    padding-bottom: 4px;
    text-align: left;
    color: $color-text-secondary;
    font-size: 0.875rem;
    width: 100% !important;
    max-width: 100% !important;
    padding-right: 0 !important;
    justify-content: flex-start;
  }
  /* 关键：让控件真正占满卡片宽度，避免“窄控件居中”的观感 */
  .booking-form :deep(.el-form-item__content) {
    width: 100%;
    margin-left: 0 !important;
  }
  .booking-form :deep(.el-input),
  .booking-form :deep(.el-select),
  .booking-form :deep(.el-date-editor),
  .booking-form :deep(.el-input-number) {
    width: 100%;
  }
  .booking-form :deep(.el-input-number .el-input) {
    width: 100%;
  }

  /* 统一移动端触控高度/圆角，减少“细小控件”感觉 */
  .booking-form :deep(.el-input__wrapper),
  .booking-form :deep(.el-select__wrapper),
  .booking-form :deep(.el-date-editor) {
    min-height: 44px;
    border-radius: $radius-md;
  }
  .booking-form :deep(.el-input-number) {
    min-height: 44px;
  }
  .booking-form :deep(.el-textarea__inner) {
    border-radius: $radius-md;
  }
}

.submit-btn {
  min-width: 140px;
  @media (max-width: 480px) {
    width: 100%;
  }
}
</style>
